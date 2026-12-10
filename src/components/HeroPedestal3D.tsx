import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

export interface TapPulseEvent {
  id: number;
  timestamp: number;
}

interface PedestalSceneProps {
  ringColor: string;
  glowColor: string;
  heroLevel: number;
  tapPulseRef: React.MutableRefObject<TapPulseEvent | null>;
}

interface BurstCoin {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotSpeed: THREE.Vector3;
  life: number;
  maxLife: number;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255, 240, 180, 1)');
    g.addColorStop(0.35, 'rgba(212, 175, 55, 0.7)');
    g.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const MAX_BURST_COINS = 36;
const DUST_COUNT = 120;

const PedestalCore: React.FC<PedestalSceneProps> = ({
  ringColor,
  glowColor,
  heroLevel,
  tapPulseRef,
}) => {
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const shockwaveMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);
  const burstMeshRef = useRef<THREE.InstancedMesh>(null);

  const lastHandledPulseId = useRef<number>(0);
  const shockwaveProgress = useRef<number>(1);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleTex = useMemo(() => createSoftParticleTexture(), []);

  const burstCoins = useMemo<BurstCoin[]>(() => {
    return Array.from({ length: MAX_BURST_COINS }, () => ({
      active: false,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      rotSpeed: new THREE.Vector3(),
      life: 0,
      maxLife: 0.9,
    }));
  }, []);

  const dustData = useMemo(() => {
    const positions = new Float32Array(DUST_COUNT * 3);
    const speeds = new Float32Array(DUST_COUNT);
    for (let i = 0; i < DUST_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.7 + Math.random() * 2.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -2.2 + Math.random() * 5.0;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 0.5;
      speeds[i] = 0.18 + Math.random() * 0.36;
    }
    return { positions, speeds };
  }, []);

  useEffect(() => {
    return () => {
      particleTex.dispose();
    };
  }, [particleTex]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // Rotate runic rings
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.25;
      outerRingRef.current.rotation.x = Math.PI / 2 - 0.28 + Math.sin(t * 0.7) * 0.04;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z = -t * 0.42;
      midRingRef.current.rotation.y = Math.sin(t * 0.5) * 0.12;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = t * 0.65;
    }

    // Subtle volumetric spotlight pulse
    if (beamRef.current) {
      beamRef.current.rotation.y = t * 0.15;
    }

    // Drift golden dust upward
    if (dustRef.current) {
      const posAttr = dustRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < DUST_COUNT; i++) {
        let y = posAttr.getY(i) + delta * dustData.speeds[i];
        if (y > 2.8) y = -2.2;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }

    // Trigger burst when user taps
    const pulse = tapPulseRef.current;
    if (pulse && pulse.id !== lastHandledPulseId.current) {
      lastHandledPulseId.current = pulse.id;
      shockwaveProgress.current = 0;

      // Spawn 10 golden coin discs per tap
      let spawned = 0;
      for (let i = 0; i < MAX_BURST_COINS && spawned < 10; i++) {
        if (!burstCoins[i].active) {
          const c = burstCoins[i];
          c.active = true;
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.6 + Math.random() * 2.2;
          c.pos.set((Math.random() - 0.5) * 0.4, -0.1 + Math.random() * 0.5, 0.4);
          c.vel.set(Math.cos(angle) * speed, 2.8 + Math.random() * 2.4, Math.sin(angle) * speed * 0.6);
          c.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
          c.rotSpeed.set(6 + Math.random() * 8, 8 + Math.random() * 8, 4);
          c.life = 0;
          c.maxLife = 0.75 + Math.random() * 0.35;
          spawned++;
        }
      }
    }

    // Animate shockwave ripple
    if (shockwaveRef.current && shockwaveMatRef.current) {
      if (shockwaveProgress.current < 1) {
        shockwaveProgress.current = Math.min(1, shockwaveProgress.current + delta * 2.3);
        const p = shockwaveProgress.current;
        const s = 0.8 + p * 2.8;
        shockwaveRef.current.scale.set(s, s, 1);
        shockwaveMatRef.current.opacity = (1 - p) * 0.75;
        shockwaveRef.current.visible = true;
      } else {
        shockwaveRef.current.visible = false;
      }
    }

    // Animate coin burst particles
    if (burstMeshRef.current) {
      for (let i = 0; i < MAX_BURST_COINS; i++) {
        const c = burstCoins[i];
        if (!c.active) {
          dummy.position.set(0, -100, 0);
          dummy.scale.setScalar(0.001);
          dummy.updateMatrix();
          burstMeshRef.current.setMatrixAt(i, dummy.matrix);
          continue;
        }
        c.life += delta;
        if (c.life >= c.maxLife) {
          c.active = false;
          dummy.position.set(0, -100, 0);
          dummy.scale.setScalar(0.001);
          dummy.updateMatrix();
          burstMeshRef.current.setMatrixAt(i, dummy.matrix);
          continue;
        }
        c.vel.y -= 7.2 * delta;
        c.pos.addScaledVector(c.vel, delta);
        c.rot.x += c.rotSpeed.x * delta;
        c.rot.y += c.rotSpeed.y * delta;

        const fade = 1 - c.life / c.maxLife;
        dummy.position.copy(c.pos);
        dummy.rotation.copy(c.rot);
        dummy.scale.setScalar(0.14 * (0.4 + fade * 0.6));
        dummy.updateMatrix();
        burstMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      burstMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const runicTicks = useMemo(() => {
    return Array.from({ length: 16 }, (_, idx) => (idx / 16) * Math.PI * 2);
  }, []);

  return (
    <>
      <fogExp2 attach="fog" args={['#06070a', 0.085]} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.2} position={[0, 6, 3]} scale={[6, 2, 1]} color="#FFE7A3" />
        <Lightformer intensity={1.2} position={[-5, 2, 2]} scale={[4, 4, 1]} color="#D4AF37" />
        <Lightformer intensity={1.1} position={[5, 2, -3]} scale={[4, 4, 1]} color="#4B6B94" />
      </Environment>

      <ambientLight intensity={0.28} />
      <directionalLight position={[3, 6, 4]} intensity={1.8} color="#FFE29A" />
      <directionalLight position={[-4, 3, -3]} intensity={0.9} color="#60A5FA" />
      <pointLight position={[0, -1.2, 1.4]} intensity={2.2} distance={6} color={glowColor} />

      {/* Volumetric Spotlight Cone */}
      <mesh ref={beamRef} position={[0, 1.35, -0.4]}>
        <cylinderGeometry args={[0.75, 2.35, 5.8, 32, 1, true]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0.075 + heroLevel * 0.01}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Multi-tiered Obsidian & Metallic Gold Pedestal */}
      <group position={[0, -1.78, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[2.05, 2.35, 0.24, 8]} />
          <meshStandardMaterial color="#0E1016" roughness={0.65} metalness={0.35} />
        </mesh>
        <mesh position={[0, -0.04, 0]}>
          <cylinderGeometry args={[1.68, 1.9, 0.14, 8]} />
          <meshStandardMaterial color="#171923" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.45, 1.6, 32]} />
          <meshStandardMaterial
            color={ringColor}
            emissive={ringColor}
            emissiveIntensity={0.65}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Outer Tilted Holographic Runic Ring */}
        <group ref={outerRingRef} position={[0, 0.18, 0]} rotation={[Math.PI / 2 - 0.28, 0, 0]}>
          <mesh>
            <torusGeometry args={[2.05, 0.025, 12, 64]} />
            <meshStandardMaterial
              color={ringColor}
              emissive={ringColor}
              emissiveIntensity={0.85}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
          {runicTicks.map((ang, i) => (
            <mesh key={i} position={[Math.cos(ang) * 2.05, Math.sin(ang) * 2.05, 0]} rotation={[0, 0, ang]}>
              <boxGeometry args={[0.12, 0.035, 0.035]} />
              <meshStandardMaterial color="#FCE38A" emissive={glowColor} emissiveIntensity={1.1} />
            </mesh>
          ))}
        </group>

        {/* Middle Counter-Rotating Ring */}
        <group ref={midRingRef} position={[0, 0.34, 0]} rotation={[Math.PI / 2 - 0.15, 0, 0]}>
          <mesh>
            <torusGeometry args={[1.64, 0.018, 10, 56]} />
            <meshStandardMaterial
              color={glowColor}
              emissive={glowColor}
              emissiveIntensity={0.95}
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* Inner Core Ring */}
        <group ref={innerRingRef} position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <torusGeometry args={[1.22, 0.016, 10, 48]} />
            <meshBasicMaterial color="#FCE38A" transparent opacity={0.75} />
          </mesh>
        </group>

        {/* Tap Shockwave Ripple */}
        <mesh ref={shockwaveRef} position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
          <ringGeometry args={[0.85, 1.05, 48]} />
          <meshBasicMaterial
            ref={shockwaveMatRef}
            color="#FCE38A"
            transparent
            opacity={0.75}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Floating Golden Dust Motes */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={particleTex}
          size={0.13}
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          color="#FDE68A"
        />
      </points>

      {/* 3D Golden Coin Burst Particles */}
      <instancedMesh ref={burstMeshRef} args={[undefined, undefined, MAX_BURST_COINS]} frustumCulled={false}>
        <cylinderGeometry args={[0.8, 0.8, 0.16, 16]} />
        <meshStandardMaterial
          color="#F5D061"
          emissive="#D4AF37"
          emissiveIntensity={0.55}
          metalness={0.95}
          roughness={0.18}
        />
      </instancedMesh>
    </>
  );
};

interface HeroPedestal3DProps {
  ringColor: string;
  glowColor: string;
  heroLevel: number;
  tapPulseRef: React.MutableRefObject<TapPulseEvent | null>;
}

export const HeroPedestal3D: React.FC<HeroPedestal3DProps> = ({
  ringColor,
  glowColor,
  heroLevel,
  tapPulseRef,
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0.35, 5.1], fov: 42 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
        }}
      >
        <PedestalCore
          ringColor={ringColor}
          glowColor={glowColor}
          heroLevel={heroLevel}
          tapPulseRef={tapPulseRef}
        />
      </Canvas>
    </div>
  );
};
