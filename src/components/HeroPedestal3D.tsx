import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createAlpProceduralMaps } from '../utils/alpTextures';

export interface TapPulseEvent {
  id: number;
  timestamp: number;
  nx: number;
  ny: number;
}

interface HeroPedestal3DProps {
  portraitUrl: string;
  ringColor: string;
  glowColor: string;
  heroLevel: number;
  tapPulseRef: React.MutableRefObject<TapPulseEvent | null>;
  pointerNormRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface BurstCoin {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotSpeed: THREE.Vector3;
  life: number;
  maxLife: number;
  baseScale: number;
}

const MAX_BURST_COINS = 72;
const EMBER_COUNT = 130;

const isSoftwareGlEnv = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
})();

const PedestalCore: React.FC<HeroPedestal3DProps> = ({
  portraitUrl,
  glowColor,
  heroLevel,
  tapPulseRef,
  pointerNormRef,
}) => {
  const { gl, scene, camera, size } = useThree();
  const heroGroupRef = useRef<THREE.Group>(null);
  const heroMeshRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const shockwaveMeshRef = useRef<THREE.Mesh>(null);
  const embersRef = useRef<THREE.Points>(null);
  const burstMeshRef = useRef<THREE.InstancedMesh>(null);

  const [heroTexture, setHeroTexture] = useState<THREE.Texture | null>(null);
  const lastHandledPulseId = useRef<number>(0);
  const tapFlashRef = useRef<number>(0);
  const shockwaveProgressRef = useRef<number>(1.0);
  const recoilRef = useRef({ rx: 0, ry: 0, z: 0, vRx: 0, vRy: 0, vZ: 0 });
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const maps = useMemo(
    () => createAlpProceduralMaps(gl.capabilities.getMaxAnisotropy()),
    [gl]
  );

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();
    return () => {
      scene.environment = null;
      envTarget.dispose();
      maps.dispose();
    };
  }, [gl, scene, maps]);

  // Load current hero stage texture directly into WebGL 3D space
  useEffect(() => {
    let active = true;
    let loadedTex: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();
    loader.load(portraitUrl, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;
      loadedTex = tex;
      setHeroTexture(tex);
    });
    return () => {
      active = false;
      if (loadedTex) loadedTex.dispose();
    };
  }, [portraitUrl, gl]);

  // Responsive camera framing for narrow mobile vs desktop
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const targetZ = aspect < 0.72 ? 5.85 : aspect < 1.0 ? 5.25 : 4.75;
    camera.position.set(0, 0.14, targetZ);
    camera.lookAt(0, -0.06, 0);
  }, [camera, size.width, size.height]);

  // 3D Volumetric Relief Shader (no floating card border, seamless depth integration)
  const heroShaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uMap: { value: null },
        uTime: { value: 0 },
        uTapFlash: { value: 0 },
        uParallax: { value: new THREE.Vector2(0, 0) },
        uGlowColor: { value: new THREE.Color('#F5B041') },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vDepth;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float dx = (uv.x - 0.5) * 2.0;
          float dy = (uv.y - 0.48) * 2.0;
          float bulge = max(0.0, 1.0 - (dx * dx * 0.68 + dy * dy * 0.40));
          pos.z += bulge * 0.34;
          float chestZone = exp(-pow((uv.y - 0.52) * 3.5, 2.0)) * exp(-pow((uv.x - 0.5) * 3.0, 2.0));
          pos.z += sin(uTime * 2.2) * 0.032 * chestZone;
          vDepth = bulge;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uTime;
        uniform float uTapFlash;
        uniform vec2 uParallax;
        uniform vec3 uGlowColor;
        varying vec2 vUv;
        varying float vDepth;

        void main() {
          vec2 pUv = clamp(vUv + uParallax * (0.5 - vDepth) * 0.018, 0.002, 0.998);
          vec4 tex = texture2D(uMap, pUv);

          float bottomMask = smoothstep(0.066, 0.105, vUv.y);
          float topMask = 1.0 - smoothstep(0.87, 0.96, vUv.y);
          float sideDist = abs(vUv.x - 0.5) * 2.0;
          float sideMask = 1.0 - smoothstep(0.62, 0.92, sideDist);

          float ovalDist = length((vUv - vec2(0.505, 0.485)) * vec2(1.28, 1.02));
          float portalMask = 1.0 - smoothstep(0.64, 0.98, ovalDist);

          float radialMask = bottomMask * topMask * sideMask * portalMask;

          float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
          float centerFocus = 1.0 - smoothstep(0.30, 0.78, ovalDist);
          float alpha = radialMask * mix(smoothstep(0.04, 0.24, luma + 0.14), 1.0, centerFocus);

          if (alpha < 0.08) discard;

          float rimEdge = smoothstep(0.08, 0.48, alpha) * (1.0 - smoothstep(0.48, 0.95, alpha));
          float scan = exp(-pow((vUv.y - fract(uTime * 0.22)) * 12.0, 2.0)) * 0.14;

          vec3 col = tex.rgb;
          col += uGlowColor * (rimEdge * 0.36 + uTapFlash * 0.24 * (0.4 + vDepth * 0.6));
          col += vec3(0.0, 0.9, 1.0) * scan * (0.35 + uTapFlash);

          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, []);

  useEffect(() => {
    heroShaderMat.uniforms.uMap.value = heroTexture;
    heroShaderMat.needsUpdate = true;
  }, [heroTexture, heroShaderMat]);

  useEffect(() => {
    heroShaderMat.uniforms.uGlowColor.value.set(glowColor);
  }, [glowColor, heroShaderMat]);

  useEffect(() => {
    return () => {
      heroShaderMat.dispose();
    };
  }, [heroShaderMat]);

  const burstCoins = useMemo<BurstCoin[]>(() => {
    return Array.from({ length: MAX_BURST_COINS }, () => ({
      active: false,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      rotSpeed: new THREE.Vector3(),
      life: 0,
      maxLife: 0.95,
      baseScale: 0.24,
    }));
  }, []);

  const emberData = useMemo(() => {
    const positions = new Float32Array(EMBER_COUNT * 3);
    const speeds = new Float32Array(EMBER_COUNT);
    for (let i = 0; i < EMBER_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.75 + Math.random() * 2.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -2.2 + Math.random() * 5.2;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 0.15;
      speeds[i] = 0.24 + Math.random() * 0.44;
    }
    return { positions, speeds };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    heroShaderMat.uniforms.uTime.value = t;
    if (tapFlashRef.current > 0) {
      tapFlashRef.current = Math.max(0, tapFlashRef.current - delta * 2.8);
    }
    heroShaderMat.uniforms.uTapFlash.value = tapFlashRef.current;

    // Spawn large gleaming 3D Gold ALP Coins right from the tapped screen point
    const pulse = tapPulseRef.current;
    if (pulse && pulse.id !== lastHandledPulseId.current) {
      lastHandledPulseId.current = pulse.id;
      tapFlashRef.current = 1.0;
      shockwaveProgressRef.current = 0;

      recoilRef.current.vRx += -pulse.ny * 1.15 - 0.32;
      recoilRef.current.vRy += pulse.nx * 1.4;
      recoilRef.current.vZ += -1.0;

      const aspect = size.width / Math.max(1, size.height);
      const spawnX = pulse.nx * (aspect < 0.8 ? 1.55 : 2.15);
      const spawnY = -pulse.ny * 1.55;

      let spawned = 0;
      for (let i = 0; i < MAX_BURST_COINS && spawned < 14; i++) {
        if (!burstCoins[i].active) {
          const c = burstCoins[i];
          c.active = true;
          const angle = (spawned / 14) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
          const speed = 1.55 + Math.random() * 2.4;
          c.pos.set(
            spawnX + (Math.random() - 0.5) * 0.24,
            spawnY + (Math.random() - 0.5) * 0.24,
            0.95 + Math.random() * 0.35
          );
          c.vel.set(
            Math.cos(angle) * speed,
            2.4 + Math.random() * 2.6,
            0.7 + Math.random() * 1.15
          );
          c.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
          c.rotSpeed.set(7 + Math.random() * 9, 9 + Math.random() * 9, 4 + Math.random() * 5);
          c.life = 0;
          c.maxLife = 0.85 + Math.random() * 0.35;
          c.baseScale = 0.21 + Math.random() * 0.08;
          spawned++;
        }
      }
    }

    // Spring-damped 3D tap recoil + pointer tracking tilt + smooth breathing levitation
    const rec = recoilRef.current;
    const stiffness = 92;
    const damping = 13;
    rec.vRx += (-stiffness * rec.rx - damping * rec.vRx) * delta;
    rec.vRy += (-stiffness * rec.ry - damping * rec.vRy) * delta;
    rec.vZ += (-stiffness * rec.z - damping * rec.vZ) * delta;
    rec.rx += rec.vRx * delta;
    rec.ry += rec.vRy * delta;
    rec.z += rec.vZ * delta;

    if (heroGroupRef.current) {
      const floatY = Math.sin(t * 1.75) * 0.055;
      heroGroupRef.current.position.y = 0.06 + floatY;
      heroGroupRef.current.position.z = rec.z * 0.18;

      const targetRy = pointerNormRef.current.x * 0.22 + rec.ry * 0.18;
      const targetRx = -pointerNormRef.current.y * 0.12 + rec.rx * 0.14;
      heroGroupRef.current.rotation.y = THREE.MathUtils.damp(
        heroGroupRef.current.rotation.y,
        targetRy,
        8,
        delta
      );
      heroGroupRef.current.rotation.x = THREE.MathUtils.damp(
        heroGroupRef.current.rotation.x,
        targetRx,
        8,
        delta
      );
      heroShaderMat.uniforms.uParallax.value.set(
        heroGroupRef.current.rotation.y,
        -heroGroupRef.current.rotation.x
      );
    }

    if (beamRef.current) {
      beamRef.current.rotation.y = t * 0.14;
    }

    if (shockwaveMeshRef.current) {
      if (shockwaveProgressRef.current < 1.0) {
        shockwaveProgressRef.current = Math.min(1.0, shockwaveProgressRef.current + delta * 2.4);
        const p = shockwaveProgressRef.current;
        const ease = 1 - Math.pow(1 - p, 3);
        const s = 0.9 + ease * 2.6;
        shockwaveMeshRef.current.visible = true;
        shockwaveMeshRef.current.scale.set(s, s, 1);
        const mat = shockwaveMeshRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - p) * 0.9;
      } else {
        shockwaveMeshRef.current.visible = false;
      }
    }

    // Floating golden embers
    if (embersRef.current) {
      const posAttr = embersRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < EMBER_COUNT; i++) {
        let y = posAttr.getY(i) + delta * emberData.speeds[i];
        let x = posAttr.getX(i) + Math.sin(t * 1.4 + i) * delta * 0.07;
        if (y > 2.95) {
          y = -2.2;
          const ang = Math.random() * Math.PI * 2;
          const r = 0.7 + Math.random() * 2.7;
          x = Math.cos(ang) * r;
          posAttr.setZ(i, Math.sin(ang) * r - 0.15);
        }
        posAttr.setX(i, x);
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }

    // 3D ALP Coin bursts in foreground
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
        c.vel.y -= 7.6 * delta;
        c.pos.addScaledVector(c.vel, delta);
        c.rot.x += c.rotSpeed.x * delta;
        c.rot.y += c.rotSpeed.y * delta;
        c.rot.z += c.rotSpeed.z * delta;

        const fade = 1 - c.life / c.maxLife;
        dummy.position.copy(c.pos);
        dummy.rotation.copy(c.rot);
        dummy.scale.setScalar(c.baseScale * (0.45 + fade * 0.65));
        dummy.updateMatrix();
        burstMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      burstMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <color attach="background" args={['#050609']} />
      <fogExp2 attach="fog" args={['#050609', 0.072]} />

      <hemisphereLight args={['#1F4E78', '#261A0C', 0.65]} />
      <directionalLight position={[3, 6, 4]} intensity={2.15} color="#FFE5A3" />
      <directionalLight position={[-4, 3, -3]} intensity={1.25} color="#00E5FF" />
      <pointLight position={[0, -1.1, 2.2]} intensity={2.6} distance={7.5} color={glowColor} />

      {/* Volumetric Spotlight Shaft from Above */}
      <mesh ref={beamRef} position={[0, 1.35, -0.45]}>
        <cylinderGeometry args={[0.72, 2.38, 5.9, 32, 1, true]} />
        <meshBasicMaterial
          map={maps.beamGradient}
          color={glowColor}
          transparent
          opacity={0.14 + heroLevel * 0.015}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Cardless 3D Integrated Hero */}
      <group ref={heroGroupRef} position={[0, 0.06, 0]}>
        {heroTexture && (
          <mesh ref={heroMeshRef} material={heroShaderMat} renderOrder={1}>
            <planeGeometry args={[2.72, 3.62, 28, 28]} />
          </mesh>
        )}
      </group>

      {/* Grounded Octagonal Obsidian & Basalt Plinth (No rotating circular rings) */}
      <group position={[0, -1.46, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[2.05, 2.35, 0.24, 8]} />
          <meshStandardMaterial
            color="#0B0D13"
            roughness={0.55}
            metalness={0.45}
            roughnessMap={maps.titaniumRoughness}
          />
        </mesh>
        <mesh position={[0, -0.04, 0]}>
          <cylinderGeometry args={[1.68, 1.9, 0.14, 8]} />
          <meshStandardMaterial
            color="#151822"
            roughness={0.42}
            metalness={0.65}
            roughnessMap={maps.titaniumRoughness}
          />
        </mesh>
        {/* Cyan-Gold Tap Shockwave Ripple */}
        <mesh
          ref={shockwaveMeshRef}
          position={[0, 0.045, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
          renderOrder={3}
        >
          <ringGeometry args={[0.88, 1.08, 48]} />
          <meshBasicMaterial
            color="#00E5FF"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Floating Golden Embers */}
      <points ref={embersRef} renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[emberData.positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={maps.softGlowSprite}
          size={0.15}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          color="#FCE38A"
        />
      </points>

      {/* 3D Metallic ALP Coin Burst Particles */}
      <instancedMesh
        ref={burstMeshRef}
        args={[undefined, undefined, MAX_BURST_COINS]}
        frustumCulled={false}
        renderOrder={4}
      >
        <cylinderGeometry args={[0.85, 0.85, 0.2, 24]} />
        <meshStandardMaterial
          map={maps.coinFaceColor}
          color="#FCE38A"
          emissive="#D4AF37"
          emissiveIntensity={0.62}
          metalness={0.94}
          roughness={0.16}
        />
      </instancedMesh>
    </>
  );
};

export const HeroPedestal3D: React.FC<HeroPedestal3DProps> = (props) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0.14, 5.2], fov: 42 }}
        dpr={isSoftwareGlEnv ? 1 : [1, 2]}
        gl={{
          antialias: !isSoftwareGlEnv,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
        }}
      >
        <PedestalCore {...props} />
      </Canvas>
    </div>
  );
};
