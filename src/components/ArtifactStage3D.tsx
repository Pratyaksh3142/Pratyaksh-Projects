import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, Sparkles, useGLTF, useProgress } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';
import { Layers, RotateCcw, Box, Cpu, Flame, Grid3X3 } from 'lucide-react';

type ModelKey = 'pradyut_v3' | 'soc_floorplan' | 'rocket_nozzle' | 'bridge_shell';

const MODEL_META: Record<
  ModelKey,
  { label: string; badge: string; spec: string; note: string }
> = {
  pradyut_v3: {
    label: 'PRADYUT 3×3 V3',
    badge: 'REAL CAD · GLB',
    spec: '180×180×54 mm · Superellipse n=8.5 · 9 PMMA fibers',
    note: 'Toggle Assembled / Exploded to inspect internal slide mask, brass seam ring & RX blocks.',
  },
  soc_floorplan: {
    label: 'PRADYUT-SoC Die',
    badge: 'CONCEPT · NOT GDSII',
    spec: 'Full: 17,474 cells · Tiny: 13,957 cells (−20.1%)',
    note: 'Yosys 0.72 proportional conceptual floorplan (cloud SKY130 GDSII CI pending).',
  },
  rocket_nozzle: {
    label: 'Buddha Nozzle',
    badge: 'M2 METAL · OBJ',
    spec: '2,880 verts · 5,664 faces · Defect −97.5%',
    note: 'Zero-bias supersonic nozzle mesh exported directly by buddha_metal_discovery.py.',
  },
  bridge_shell: {
    label: 'Floor-557 Bridge',
    badge: 'BUDDHA · OBJ',
    spec: '6,400 verts · 12,482 faces · Continuum Shell',
    note: 'Structural topology optimization output from Project Buddha Floor-557 bridge series.',
  },
};

const CAMERA_TARGETS: Record<ModelKey, [number, number, number]> = {
  pradyut_v3: [3.2, 2.35, 3.6],
  soc_floorplan: [2.2, 3.6, 2.75],
  rocket_nozzle: [3.4, 1.4, 3.2],
  bridge_shell: [3.8, 2.0, 3.9],
};

function StageLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="rounded-lg border border-[#38BDF8]/35 bg-[#060B18]/90 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#7DD3FC] backdrop-blur-md">
        LOADING {progress.toFixed(0)}%
      </div>
    </Html>
  );
}

function CalibrationRig({ activeModel, exploded }: { activeModel: ModelKey; exploded: boolean }) {
  const outerRing = useRef<THREE.Group>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const pulseRing = useRef<THREE.Mesh>(null);
  const pulseMat = useRef<THREE.MeshBasicMaterial>(null);

  const ticks = useMemo(() => {
    const pts: number[] = [];
    const n = 48;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const major = i % 6 === 0;
      const r1 = 2.05;
      const r2 = major ? 2.24 : 2.13;
      pts.push(Math.cos(a) * r1, 0, Math.sin(a) * r1, Math.cos(a) * r2, 0, Math.sin(a) * r2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, []);

  useEffect(() => () => ticks.dispose(), [ticks]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRing.current) outerRing.current.rotation.y += delta * 0.14;
    if (innerRing.current) innerRing.current.rotation.z -= delta * 0.18;
    if (pulseRing.current && pulseMat.current) {
      const sweep = (Math.sin(t * 1.15) + 1) * 0.5;
      const yMin = activeModel === 'pradyut_v3' && exploded ? -0.9 : -0.65;
      const yMax = activeModel === 'pradyut_v3' && exploded ? 1.1 : 0.72;
      pulseRing.current.position.y = yMin + sweep * (yMax - yMin);
      pulseMat.current.opacity = 0.08 + Math.sin(sweep * Math.PI) * 0.22;
    }
  });

  const accent = activeModel === 'soc_floorplan' || activeModel === 'bridge_shell' ? '#818CF8' : '#38BDF8';

  return (
    <group>
      {/* Floating datum base reticle */}
      <group ref={outerRing} position={[0, -1.16, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.98, 2.01, 96]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.44} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments geometry={ticks}>
          <lineBasicMaterial color="#7DD3FC" transparent opacity={0.42} />
        </lineSegments>
      </group>

      {/* Tilted counter-rotating harmonic orbit ring */}
      <mesh ref={innerRing} rotation={[Math.PI * 0.36, 0.28, 0]}>
        <torusGeometry args={[2.28, 0.009, 8, 96]} />
        <meshBasicMaterial color={accent} transparent opacity={0.36} />
      </mesh>

      {/* Subtle volumetric optical scan ring */}
      <mesh ref={pulseRing} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.48, 1.54, 72]} />
        <meshBasicMaterial ref={pulseMat} color={accent} transparent opacity={0.18} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Subtle volumetric studio dust motes */}
      <Sparkles count={40} scale={[5.6, 3.8, 5.6]} size={2.0} speed={0.28} opacity={0.5} color={accent} />
    </group>
  );
}

function CameraTransition({ model, controlsRef }: { model: ModelKey; controlsRef: React.RefObject<any> }) {
  const { camera } = useThree();
  const goalRef = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    const [x, y, z] = CAMERA_TARGETS[model];
    goalRef.current = new THREE.Vector3(x, y, z);
  }, [model]);

  useFrame(() => {
    if (!goalRef.current) return;
    camera.position.lerp(goalRef.current, 0.075);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0, 0), 0.1);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(goalRef.current) < 0.04) {
      goalRef.current = null;
    }
  });

  return null;
}

function NormalizedGLB({ url, wireframe, autoRotate }: { url: string; wireframe: boolean; autoRotate: boolean }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  const cloned = useMemo(() => {
    const c = scene.clone(true);
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.6 / maxDim;
    c.scale.setScalar(scale);
    c.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          mat.wireframe = wireframe;
          mesh.material = mat;
        }
      }
    });
    return c;
  }, [scene, wireframe]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.24;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

function NormalizedOBJ({
  url,
  color,
  metalness,
  roughness,
  wireframe,
  autoRotate,
  tiltX = 0,
}: {
  url: string;
  color: string;
  metalness: number;
  roughness: number;
  wireframe: boolean;
  autoRotate: boolean;
  tiltX?: number;
}) {
  const obj = useLoader(OBJLoader, url);
  const groupRef = useRef<THREE.Group>(null);

  const cloned = useMemo(() => {
    const c = obj.clone(true);
    const mat = new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      wireframe,
      side: THREE.DoubleSide,
    });
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (!mesh.geometry.attributes.normal) {
          mesh.geometry.computeVertexNormals();
        }
        mesh.material = mat;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.65 / maxDim;
    c.scale.setScalar(scale);
    c.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    return c;
  }, [obj, color, metalness, roughness, wireframe]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <group ref={groupRef} rotation={[tiltX, 0, 0]}>
      <primitive object={cloned} />
    </group>
  );
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#060B18] p-6 text-center">
          <img
            src="./assets/pradyut_hero.jpg"
            alt="PRADYUT 3x3 V3 Hardware Render"
            className="mb-4 max-h-64 rounded-lg border border-[#94B8FF]/20 object-contain"
          />
          <p className="font-mono-tech text-xs text-[#94A3B8]">
            WebGL context unavailable — showing verified Blender Cycles GPU render.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

useGLTF.preload('./models/pradyut_v3_assembled.glb');

export const ArtifactStage3D: React.FC = () => {
  const [model, setModel] = useState<ModelKey>('pradyut_v3');
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglOk, setWebglOk] = useState(true);
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  const meta = MODEL_META[model];
  const pradyutUrl = exploded
    ? './models/pradyut_v3_exploded.glb'
    : './models/pradyut_v3_assembled.glb';

  return (
    <div className="glass-rim relative flex h-[500px] w-full flex-col overflow-hidden rounded-2xl border border-[#94B8FF]/20 bg-[#070E1E]/88 backdrop-blur-md lg:h-[590px]">
      {/* Crisp sapphire top hairline accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-transparent" />
      {/* Top HUD */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between border-b border-[#94B8FF]/14 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#2DD4BF] shadow-[0_0_10px_#2DD4BF]" />
          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#F1F5F9]">
            LIVE 3D ARTIFACT STAGE
          </span>
        </div>
        <span className="rounded-md border border-[#38BDF8]/45 bg-[#38BDF8]/12 px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-[0.1em] text-[#7DD3FC]">
          {meta.badge}
        </span>
      </div>

      {/* Canvas Viewport */}
      <div className="relative flex-1">
        {webglOk ? (
          <CanvasErrorBoundary>
            <Canvas
              shadows
              dpr={[1, 1.75]}
              camera={{ position: [3.2, 2.35, 3.6], fov: 36 }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
            >
              <color attach="background" args={['#060D1C']} />
              <fog attach="fog" args={['#060D1C', 7.5, 17]} />
              <ambientLight intensity={0.48} color="#dcebff" />
              <directionalLight position={[5, 7, 4]} intensity={2.15} color="#eff6ff" castShadow />
              <directionalLight position={[-5, 3, -4]} intensity={1.35} color="#38bdf8" />
              <pointLight position={[0, -2, 3]} intensity={0.75} color="#818cf8" />

              {/* Offline Procedural Cleanroom Studio Environment (Zero CDN!) */}
              <Environment resolution={256} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={2.8}
                  position={[0, 6, 2]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[10, 4, 1]}
                  color="#eff6ff"
                />
                <Lightformer
                  form="ring"
                  intensity={2.0}
                  position={[-6, 3, 2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={6}
                  color="#38bdf8"
                />
                <Lightformer
                  form="rect"
                  intensity={1.5}
                  position={[6, 2, -2]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[6, 4, 1]}
                  color="#818cf8"
                />
              </Environment>

              <Suspense fallback={<StageLoader />}>
                {model === 'pradyut_v3' && (
                  <NormalizedGLB key={pradyutUrl + wireframe} url={pradyutUrl} wireframe={wireframe} autoRotate={autoRotate} />
                )}
                {model === 'soc_floorplan' && (
                  <NormalizedGLB key={'soc' + wireframe} url="./models/pradyut_soc_floorplan.glb" wireframe={wireframe} autoRotate={autoRotate} />
                )}
                {model === 'rocket_nozzle' && (
                  <NormalizedOBJ
                    url="./models/buddha_rocket_nozzle.obj"
                    color="#cbd5e1"
                    metalness={0.88}
                    roughness={0.22}
                    wireframe={wireframe}
                    autoRotate={autoRotate}
                    tiltX={0.25}
                  />
                )}
                {model === 'bridge_shell' && (
                  <NormalizedOBJ
                    url="./models/buddha_bridge_shell.obj"
                    color="#7dd3fc"
                    metalness={0.68}
                    roughness={0.28}
                    wireframe={wireframe}
                    autoRotate={autoRotate}
                  />
                )}
                <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={7} blur={2.4} far={4} color="#020617" />
                <CalibrationRig activeModel={model} exploded={exploded} />
              </Suspense>

              <CameraTransition model={model} controlsRef={controlsRef} />
              <OrbitControls
                ref={controlsRef}
                enablePan={false}
                minDistance={2.1}
                maxDistance={6.8}
                onStart={() => setAutoRotate(false)}
              />
            </Canvas>
          </CanvasErrorBoundary>
        ) : (
          <img
            src="./assets/pradyut_hero.jpg"
            alt="PRADYUT 3x3 V3 Hardware Render"
            className="h-full w-full object-cover"
          />
        )}

        {/* Quick Toggles Overlay */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          {model === 'pradyut_v3' && (
            <button
              onClick={() => setExploded((v) => !v)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider backdrop-blur-md transition ${
                exploded
                  ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-[#7DD3FC]'
                  : 'border-[#94B8FF]/20 bg-[#040711]/70 text-[#F1F5F9] hover:border-[#38BDF8]/50'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {exploded ? 'Assembled' : 'Explode'}
            </button>
          )}
          <button
            onClick={() => setWireframe((v) => !v)}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider backdrop-blur-md transition ${
              wireframe
                ? 'border-[#818CF8] bg-[#818CF8]/22 text-[#C7D2FE]'
                : 'border-[#94B8FF]/20 bg-[#040711]/70 text-[#F1F5F9] hover:border-[#38BDF8]/50'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            Wire
          </button>
          <button
            onClick={() => setAutoRotate((v) => !v)}
            className="flex items-center gap-1.5 rounded-lg border border-[#94B8FF]/20 bg-[#040711]/70 px-2.5 py-1.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#F1F5F9] backdrop-blur-md transition hover:border-[#38BDF8]/50"
          >
            <RotateCcw className={`h-3.5 w-3.5 ${autoRotate ? 'text-[#2DD4BF]' : 'text-[#94A3B8]'}`} />
            Spin
          </button>
        </div>

        {/* Bottom info hint */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="rounded-lg border border-[#94B8FF]/18 bg-[#040711]/78 px-3 py-2 backdrop-blur-md">
            <div className="font-mono-tech text-[10px] text-[#7DD3FC]">{meta.spec}</div>
            <div className="mt-0.5 text-[11px] text-[#CBD5E1]">{meta.note}</div>
          </div>
          <span className="hidden rounded border border-[#94B8FF]/16 bg-[#040711]/72 px-2 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-[#94A3B8] backdrop-blur-md sm:inline">
            Drag to orbit · Scroll to zoom
          </span>
        </div>
      </div>

      {/* Model Switcher Tabs */}
      <div className="grid grid-cols-2 border-t border-[#94B8FF]/14 bg-[#050B18] sm:grid-cols-4">
        {(
          [
            ['pradyut_v3', 'PRADYUT V3', Box],
            ['soc_floorplan', 'PRADYUT-SoC', Cpu],
            ['rocket_nozzle', 'Other · Nozzle', Flame],
            ['bridge_shell', 'Other · Bridge', Layers],
          ] as const
        ).map(([key, label, Icon]) => {
          const active = model === key;
          return (
            <button
              key={key}
              onClick={() => {
                setModel(key);
                setAutoRotate(true);
              }}
              className={`flex items-center justify-center gap-1.5 border-r border-[#94B8FF]/10 px-2 py-3 font-mono-tech text-[10px] uppercase tracking-wider transition last:border-r-0 ${
                active
                  ? 'bg-[#38BDF8]/12 text-[#7DD3FC] shadow-[inset_0_2px_0_#38BDF8]'
                  : 'text-[#94A3B8] hover:bg-white/[0.03] hover:text-[#F1F5F9]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
