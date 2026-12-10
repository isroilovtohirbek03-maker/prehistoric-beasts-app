import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { BEASTS, BIOMES } from '../data/gameData';
import { BeastDefinition, BiomeId } from '../types/game';

interface Sanctuary3DSceneProps {
  unlockedBiomes: BiomeId[];
  cardLevels: Record<string, number>;
  selectedBiome: BiomeId | null;
  ecoHarmonyActive: boolean;
  onSelectBiome: (biomeId: BiomeId) => void;
  onSelectBeast: (beast: BeastDefinition) => void;
}

// Deterministic pseudo-noise height helper for sculpted archipelago peaks
function islandHeight(x: number, z: number, seed: number, maxH: number): number {
  const r = Math.sqrt(x * x + z * z);
  const falloff = Math.max(0, 1 - Math.pow(r / 4.4, 2.2));
  const ridge =
    Math.sin(x * 0.9 + seed) * Math.cos(z * 0.9 - seed) * 0.55 +
    Math.sin((x + z) * 1.6 + seed * 2) * 0.25 +
    0.45;
  return Math.max(-0.2, falloff * (0.35 + ridge * maxH));
}

function buildTerrainGeometry(
  seed: number,
  maxH: number,
  lowColorHex: string,
  midColorHex: string,
  peakColorHex: string
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(9.2, 9.2, 36, 36);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const cLow = new THREE.Color(lowColorHex);
  const cMid = new THREE.Color(midColorHex);
  const cPeak = new THREE.Color(peakColorHex);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = islandHeight(x, z, seed, maxH);
    pos.setY(i, h);

    const t = THREE.MathUtils.clamp((h + 0.1) / (maxH + 0.5), 0, 1);
    if (t < 0.55) {
      tmp.copy(cLow).lerp(cMid, t / 0.55);
    } else {
      tmp.copy(cMid).lerp(cPeak, (t - 0.55) / 0.45);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

const BiomeTrees: React.FC<{
  center: [number, number, number];
  seed: number;
  maxH: number;
  foliageColor: string;
  count?: number;
}> = ({ center, seed, maxH, foliageColor, count = 14 }) => {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownLowRef = useRef<THREE.InstancedMesh>(null);
  const crownHighRef = useRef<THREE.InstancedMesh>(null);

  const placements = useMemo(() => {
    const list: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + seed * 0.7;
      const dist = 1.4 + ((i * 1.7) % 2.1);
      const lx = Math.cos(ang) * dist;
      const lz = Math.sin(ang) * dist;
      const ly = islandHeight(lx, lz, seed, maxH);
      if (ly > 0.15) {
        list.push({
          x: center[0] + lx,
          y: center[1] + ly,
          z: center[2] + lz,
          s: 0.8 + ((i * 31) % 10) * 0.04,
        });
      }
    }
    return list;
  }, [center, seed, maxH, count]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    placements.forEach((p, idx) => {
      // Trunk
      dummy.position.set(p.x, p.y + 0.28 * p.s, p.z);
      dummy.scale.set(p.s, p.s, p.s);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(idx, dummy.matrix);

      // Lower canopy
      dummy.position.set(p.x, p.y + 0.68 * p.s, p.z);
      dummy.scale.set(p.s, p.s, p.s);
      dummy.updateMatrix();
      crownLowRef.current?.setMatrixAt(idx, dummy.matrix);

      // Upper canopy
      dummy.position.set(p.x, p.y + 0.98 * p.s, p.z);
      dummy.scale.set(p.s * 0.72, p.s * 0.72, p.s * 0.72);
      dummy.updateMatrix();
      crownHighRef.current?.setMatrixAt(idx, dummy.matrix);
    });
    if (trunkRef.current) {
      trunkRef.current.instanceMatrix.needsUpdate = true;
      trunkRef.current.computeBoundingSphere();
    }
    if (crownLowRef.current) {
      crownLowRef.current.instanceMatrix.needsUpdate = true;
      crownLowRef.current.computeBoundingSphere();
    }
    if (crownHighRef.current) {
      crownHighRef.current.instanceMatrix.needsUpdate = true;
      crownHighRef.current.computeBoundingSphere();
    }
  }, [placements]);

  if (placements.length === 0) return null;

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, placements.length]}>
        <cylinderGeometry args={[0.05, 0.08, 0.56, 6]} />
        <meshStandardMaterial color="#3B2818" roughness={0.9} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={crownLowRef} args={[undefined, undefined, placements.length]}>
        <coneGeometry args={[0.36, 0.58, 7]} />
        <meshStandardMaterial color={foliageColor} roughness={0.78} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={crownHighRef} args={[undefined, undefined, placements.length]}>
        <coneGeometry args={[0.28, 0.5, 7]} />
        <meshStandardMaterial color={foliageColor} roughness={0.7} metalness={0.08} />
      </instancedMesh>
    </group>
  );
};

const CreatureTotemMarker: React.FC<{
  beast: BeastDefinition;
  level: number;
  biomeCenter: [number, number, number];
  seed: number;
  maxH: number;
  index: number;
  onSelect: (b: BeastDefinition) => void;
}> = ({ beast, level, biomeCenter, seed, maxH, index, onSelect }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const accentColor = beast.palette[2] || '#F5D061';
  const orbitRadius = 1.15 + (index % 4) * 0.65;
  const speed = 0.24 + (index % 3) * 0.08;
  const phase = index * 1.45;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const angle = t * speed + phase;
    const lx = Math.cos(angle) * orbitRadius;
    const lz = Math.sin(angle * 0.85) * orbitRadius;
    const terrainY = islandHeight(lx, lz, seed, maxH);

    if (groupRef.current) {
      groupRef.current.position.set(
        biomeCenter[0] + lx,
        biomeCenter[1] + Math.max(0.25, terrainY) + 0.42 + Math.sin(t * 2.2 + phase) * 0.08,
        biomeCenter[2] + lz
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 1.6;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 1.9;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t) * 0.2;
    }
  });

  const markerScale = Math.min(1.4, 0.9 + level * 0.05);

  return (
    <group
      ref={groupRef}
      scale={markerScale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(beast);
      }}
    >
      {/* Multi-part Crystalline Totem Core */}
      <mesh ref={coreRef} position={[0, 0.22, 0]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.25}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      {/* Orbiting Runic Crest Ring */}
      <mesh ref={ringRef} position={[0, 0.22, 0]}>
        <torusGeometry args={[0.3, 0.022, 8, 28]} />
        <meshStandardMaterial
          color="#FCE38A"
          emissive="#D4AF37"
          emissiveIntensity={0.95}
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>
      {/* Ground Halo Ring */}
      <mesh position={[0, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.34, 24]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.65}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};

const CameraRig: React.FC<{
  selectedBiome: BiomeId | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}> = ({ selectedBiome, controlsRef }) => {
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const targetLook = useRef(new THREE.Vector3(0, 0.5, -1));
  const targetCam = useRef(new THREE.Vector3(0, 14, 20));

  useEffect(() => {
    if (!selectedBiome) {
      targetLook.current.set(0, 0.4, -1);
      targetCam.current.set(0, 14.5, 20.5);
    } else {
      const b = BIOMES.find((item) => item.id === selectedBiome);
      if (b) {
        targetLook.current.set(b.center[0], b.center[1] + 0.8, b.center[2]);
        targetCam.current.set(b.center[0] + 4.8, b.center[1] + 6.4, b.center[2] + 8.6);
      }
    }
    isTransitioning.current = true;
  }, [selectedBiome]);

  useFrame((_, rawDelta) => {
    if (!isTransitioning.current || !controlsRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const alpha = 1 - Math.exp(-5.2 * delta);

    camera.position.lerp(targetCam.current, alpha);
    controlsRef.current.target.lerp(targetLook.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetCam.current) < 0.08 &&
      controlsRef.current.target.distanceTo(targetLook.current) < 0.08
    ) {
      isTransitioning.current = false;
    }
  });

  useEffect(() => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    const cancel = () => {
      isTransitioning.current = false;
    };
    ctrl.addEventListener('start', cancel);
    return () => ctrl.removeEventListener('start', cancel);
  }, [controlsRef]);

  return null;
};

const SanctuaryWorld: React.FC<Sanctuary3DSceneProps> = ({
  unlockedBiomes,
  cardLevels,
  selectedBiome,
  ecoHarmonyActive,
  onSelectBiome,
  onSelectBeast,
}) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const waterfallRef = useRef<THREE.Mesh>(null);
  const lavaRef = useRef<THREE.Mesh>(null);
  const auroraRef = useRef<THREE.Mesh>(null);
  const harmonyDomeRef = useRef<THREE.Mesh>(null);

  const valleyGeo = useMemo(() => buildTerrainGeometry(1.1, 2.2, '#0B3B2B', '#15803D', '#86EFAC'), []);
  const canyonGeo = useMemo(() => buildTerrainGeometry(2.7, 2.9, '#1C1917', '#57534E', '#D97706'), []);
  const volcanoGeo = useMemo(() => buildTerrainGeometry(4.3, 3.4, '#18181B', '#44403C', '#991B1B'), []);
  const skyGeo = useMemo(() => buildTerrainGeometry(5.9, 2.5, '#0F172A', '#1E3A8A', '#7DD3FC'), []);

  useEffect(() => {
    return () => {
      valleyGeo.dispose();
      canyonGeo.dispose();
      volcanoGeo.dispose();
      skyGeo.dispose();
    };
  }, [valleyGeo, canyonGeo, volcanoGeo, skyGeo]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (waterfallRef.current) {
      const mat = waterfallRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.7 + Math.sin(t * 4.5) * 0.25;
    }
    if (lavaRef.current) {
      const mat = lavaRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.4 + Math.sin(t * 2.8) * 0.45;
    }
    if (auroraRef.current) {
      auroraRef.current.rotation.y = t * 0.18;
    }
    if (harmonyDomeRef.current) {
      harmonyDomeRef.current.rotation.y = -t * 0.09;
    }
  });

  const ownedBeasts = useMemo(() => {
    return BEASTS.filter((b) => (cardLevels[b.id] || 0) > 0);
  }, [cardLevels]);

  const valleyUnlocked = unlockedBiomes.includes('valley');
  const canyonUnlocked = unlockedBiomes.includes('canyon');
  const volcanoUnlocked = unlockedBiomes.includes('volcano');
  const skyUnlocked = unlockedBiomes.includes('sky');

  return (
    <>
      <color attach="background" args={['#05070C']} />
      <fogExp2 attach="fog" args={['#05070C', 0.021]} />

      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.0} position={[10, 12, 8]} scale={[10, 4, 1]} color="#FFE29A" />
        <Lightformer intensity={1.1} position={[-10, 6, -6]} scale={[8, 6, 1]} color="#38BDF8" />
      </Environment>

      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#7DD3FC', '#1E1914', 0.55]} />
      <directionalLight position={[14, 22, 12]} intensity={1.75} color="#FFE0A3" />

      {/* Deep Obsidian Sea / Mist Plane */}
      <mesh position={[0, -0.35, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[36, 48]} />
        <meshStandardMaterial color="#070B12" roughness={0.22} metalness={0.78} />
      </mesh>

      {/* Subtle Golden Grid Meridian */}
      <mesh position={[0, -0.32, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[14.5, 14.65, 64]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* ==================================================
          1. O'TXO'RLAR VODIYSI (Herbivore Emerald Valley)
         ================================================== */}
      <group
        position={BIOMES[0].center}
        onClick={(e) => {
          e.stopPropagation();
          onSelectBiome('valley');
        }}
      >
        <mesh geometry={valleyGeo}>
          <meshStandardMaterial
            vertexColors
            roughness={0.85}
            metalness={0.08}
            color={valleyUnlocked ? '#ffffff' : '#475569'}
          />
        </mesh>
        {/* Glowing Emerald River & Waterfall */}
        <mesh ref={waterfallRef} position={[0.4, 1.05, 1.4]} rotation={[0.42, 0, 0]}>
          <boxGeometry args={[0.7, 2.3, 0.14]} />
          <meshStandardMaterial
            color="#34D399"
            emissive="#10B981"
            emissiveIntensity={0.85}
            roughness={0.18}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0.4, 0.12, 2.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.1, 2.4]} />
          <meshStandardMaterial
            color="#34D399"
            emissive="#059669"
            emissiveIntensity={0.7}
            roughness={0.15}
            metalness={0.3}
          />
        </mesh>
        <BiomeTrees center={[0, 0, 0]} seed={1.1} maxH={2.2} foliageColor="#10B981" count={16} />
      </group>

      {/* ==================================================
          2. YIRTQICHLAR DARASI (Predator Misty Canyon)
         ================================================== */}
      <group
        position={BIOMES[1].center}
        onClick={(e) => {
          e.stopPropagation();
          onSelectBiome('canyon');
        }}
      >
        <mesh geometry={canyonGeo}>
          <meshStandardMaterial
            vertexColors
            roughness={0.9}
            metalness={0.12}
            color={canyonUnlocked ? '#ffffff' : '#334155'}
          />
        </mesh>
        {/* Ancient Canyon Monolith Pillars */}
        {[
          [-1.3, 1.2, -0.8, 1.6],
          [1.5, 1.4, 0.6, 1.9],
          [-0.4, 1.5, 1.2, 1.4],
        ].map(([px, py, pz, ph], idx) => (
          <mesh key={idx} position={[px, py, pz]}>
            <cylinderGeometry args={[0.26, 0.52, ph, 6]} />
            <meshStandardMaterial
              color={canyonUnlocked ? '#44403C' : '#1E293B'}
              roughness={0.85}
              metalness={0.2}
            />
          </mesh>
        ))}
        {!canyonUnlocked && (
          <mesh position={[0, 3.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.6, 0.05, 8, 36]} />
            <meshBasicMaterial color="#F59E0B" transparent opacity={0.65} />
          </mesh>
        )}
      </group>

      {/* ==================================================
          3. DINOZAVRLAR OROLI (Volcanic Jungle Island)
         ================================================== */}
      <group
        position={BIOMES[2].center}
        onClick={(e) => {
          e.stopPropagation();
          onSelectBiome('volcano');
        }}
      >
        <mesh geometry={volcanoGeo}>
          <meshStandardMaterial
            vertexColors
            roughness={0.82}
            metalness={0.14}
            color={volcanoUnlocked ? '#ffffff' : '#334155'}
          />
        </mesh>
        {/* Molten Lava Core & Flow */}
        <mesh ref={lavaRef} position={[0, 2.3, 0]}>
          <coneGeometry args={[0.95, 1.4, 7]} />
          <meshStandardMaterial
            color="#EA580C"
            emissive={volcanoUnlocked ? '#EF4444' : '#451A03'}
            emissiveIntensity={volcanoUnlocked ? 1.6 : 0.3}
            roughness={0.4}
          />
        </mesh>
        <BiomeTrees center={[0, 0, 0]} seed={4.3} maxH={3.4} foliageColor="#15803D" count={12} />
        {!volcanoUnlocked && (
          <mesh position={[0, 3.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.8, 0.05, 8, 36]} />
            <meshBasicMaterial color="#EF4444" transparent opacity={0.65} />
          </mesh>
        )}
      </group>

      {/* ==================================================
          4. SAMOVIY CHO'QQILAR (Floating Sky Islands)
         ================================================== */}
      <group
        position={BIOMES[3].center}
        onClick={(e) => {
          e.stopPropagation();
          onSelectBiome('sky');
        }}
      >
        <mesh geometry={skyGeo}>
          <meshStandardMaterial
            vertexColors
            roughness={0.35}
            metalness={0.45}
            color={skyUnlocked ? '#ffffff' : '#334155'}
          />
        </mesh>
        {/* Floating Underside Crystalline Base */}
        <mesh position={[0, -1.1, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[3.2, 2.4, 7]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} metalness={0.55} />
        </mesh>
        {/* Aurora Crystalline Spires */}
        {[
          [-1.1, 1.8, -0.5, 1.4],
          [1.2, 2.0, 0.7, 1.7],
          [0.1, 2.3, -1.2, 1.9],
        ].map(([cx, cy, cz, ch], idx) => (
          <mesh key={idx} position={[cx, cy, cz]}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive={skyUnlocked ? '#38BDF8' : '#1E293B'}
              emissiveIntensity={skyUnlocked ? 1.1 : 0.2}
              metalness={0.85}
              roughness={0.12}
            />
          </mesh>
        ))}
        {/* Aurora Halo Overhead */}
        <mesh ref={auroraRef} position={[0, 3.6, 0]} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.5, 0.06, 10, 48]} />
          <meshBasicMaterial
            color={skyUnlocked ? '#7DD3FC' : '#64748B'}
            transparent
            opacity={skyUnlocked ? 0.65 : 0.3}
          />
        </mesh>
      </group>

      {/* ==================================================
          ROAMING 3D CREATURE MARKERS IN THEIR BIOMES
         ================================================== */}
      {ownedBeasts.map((beast, idx) => {
        const biome = BIOMES.find((b) => b.id === beast.biome);
        if (!biome) return null;
        const seedMap: Record<BiomeId, number> = {
          valley: 1.1,
          canyon: 2.7,
          volcano: 4.3,
          sky: 5.9,
        };
        const maxHMap: Record<BiomeId, number> = {
          valley: 2.2,
          canyon: 2.9,
          volcano: 3.4,
          sky: 2.5,
        };
        return (
          <CreatureTotemMarker
            key={beast.id}
            beast={beast}
            level={cardLevels[beast.id] || 1}
            biomeCenter={biome.center}
            seed={seedMap[beast.biome]}
            maxH={maxHMap[beast.biome]}
            index={idx}
            onSelect={onSelectBeast}
          />
        );
      })}

      {/* Eco-Harmony Golden Aura Dome */}
      {ecoHarmonyActive && (
        <mesh ref={harmonyDomeRef} position={[0, 1.2, -1]}>
          <sphereGeometry args={[15.2, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial
            color="#F5D061"
            wireframe
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>
      )}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.06}
        minDistance={6}
        maxDistance={32}
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={0.25}
      />
      <CameraRig selectedBiome={selectedBiome} controlsRef={controlsRef} />
    </>
  );
};

export const Sanctuary3DScene: React.FC<Sanctuary3DSceneProps> = (props) => {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 14.5, 20.5], fov: 44 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
        }}
      >
        <SanctuaryWorld {...props} />
      </Canvas>
    </div>
  );
};
