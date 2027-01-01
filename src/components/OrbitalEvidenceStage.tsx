import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Stippled 3D orbital optical-sensor bus + translucent blue aperture cone +
 * hairline SVG telemetry tethers descending to tilted "Evidence" letterforms.
 * Pure Points + Lines (no heavy shaders), DPR capped 1.25, pauses off-screen.
 */
export const OrbitalEvidenceStage: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const w = host.clientWidth || 1000;
    const h = host.clientHeight || 360;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 40);
    camera.position.set(0, 0.35, 7.6);

    const rig = new THREE.Group();
    scene.add(rig);

    const pts: number[] = [];
    const cols: number[] = [];
    const amberPts: number[] = [];

    const addBoxStipple = (
      cx: number, cy: number, cz: number,
      sx: number, sy: number, sz: number,
      count: number, amberChance = 0
    ) => {
      for (let i = 0; i < count; i++) {
        const face = Math.floor(Math.random() * 6);
        let x = (Math.random() - 0.5) * sx;
        let y = (Math.random() - 0.5) * sy;
        let z = (Math.random() - 0.5) * sz;
        if (face === 0) x = sx / 2;
        else if (face === 1) x = -sx / 2;
        else if (face === 2) y = sy / 2;
        else if (face === 3) y = -sy / 2;
        else if (face === 4) z = sz / 2;
        else z = -sz / 2;
        if (Math.random() < amberChance) {
          amberPts.push(cx + x, cy + y, cz + z);
        } else {
          pts.push(cx + x, cy + y, cz + z);
          const shade = 0.65 + Math.random() * 0.35;
          // Cool ice-blue silver tint
          cols.push(shade * 0.85, shade * 0.93, shade);
        }
      }
    };

    // Central bus + lower optical barrel + dish
    addBoxStipple(0, 0.18, 0, 1.38, 1.56, 1.18, 1650, 0.06);
    for (const side of [-1, 1]) {
      for (let p = 0; p < 3; p++) {
        addBoxStipple(side * (1.42 + p * 1.16), 0.22, 0, 1.02, 1.68, 0.07, 480, p === 1 ? 0.08 : 0.02);
      }
    }
    // High-gain parabolic dish on top-right
    for (let i = 0; i < 240; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.44;
      pts.push(0.55 + Math.cos(a) * r, 1.18 + r * r * 0.45, Math.sin(a) * r);
      cols.push(0.9, 0.95, 1.0);
    }
    // Aperture cylinder ring
    for (let i = 0; i < 520; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.42 + (Math.random() - 0.5) * 0.04;
      const y = -0.6 - Math.random() * 0.62;
      pts.push(Math.cos(a) * r, y, Math.sin(a) * r);
      cols.push(0.88, 0.94, 1.0);
    }

    const whiteGeo = new THREE.BufferGeometry();
    whiteGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    whiteGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    rig.add(new THREE.Points(whiteGeo, new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.92 })));

    const amberGeo = new THREE.BufferGeometry();
    amberGeo.setAttribute('position', new THREE.Float32BufferAttribute(amberPts, 3));
    rig.add(new THREE.Points(amberGeo, new THREE.PointsMaterial({ size: 0.052, color: 0xe8b996, transparent: true, opacity: 0.9 })));

    // Faint structural wireframe ribs
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.4, 1.58, 1.2));
    rig.add(new THREE.LineSegments(frameGeo, new THREE.LineBasicMaterial({ color: 0x91c4ff, transparent: true, opacity: 0.2 })));

    // Radial ice-blue sensor cone lines
    const conePts = [
      0, -1.22, 0, -1.55, -2.85, 0,
      0, -1.22, 0, 1.55, -2.85, 0,
      0, -1.22, 0, 0, -2.85, 1.05,
      0, -1.22, 0, 0, -2.85, -1.05,
    ];
    const coneGeo = new THREE.BufferGeometry();
    coneGeo.setAttribute('position', new THREE.Float32BufferAttribute(conePts, 3));
    rig.add(new THREE.LineSegments(coneGeo, new THREE.LineBasicMaterial({ color: 0x91c4ff, transparent: true, opacity: 0.3 })));

    let targetX = 0;
    let targetY = 0;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
      targetY = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
    };
    host.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      const nw = host.clientWidth || 1000;
      const nh = host.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize, { passive: true });

    rig.rotation.set(0.24, -0.18, -0.04);
    renderer.render(scene, camera);

    if (reduced) {
      return () => {
        host.removeEventListener('pointermove', onMove);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
        if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
      };
    }

    let inView = false;
    let raf = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      raf = 0;
      if (!inView || document.hidden) return;
      const t = clock.getElapsedTime();
      rig.rotation.y += (Math.sin(t * 0.32) * 0.24 + targetX * 0.3 - rig.rotation.y) * 0.05;
      rig.rotation.x += (0.24 + Math.cos(t * 0.26) * 0.05 + targetY * 0.1 - rig.rotation.x) * 0.05;
      rig.position.y = Math.sin(t * 0.65) * 0.07;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    const obs = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView && !raf) { clock.getDelta(); raf = requestAnimationFrame(loop); }
    }, { rootMargin: '100px 0px' });
    obs.observe(host);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      host.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      whiteGeo.dispose();
      amberGeo.dispose();
      frameGeo.dispose();
      coneGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  const letters = [
    { ch: 'E', rot: '-rotate-12', y: 'translate-y-0' },
    { ch: 'v', rot: 'rotate-6', y: 'translate-y-4' },
    { ch: 'i', rot: '-rotate-6', y: '-translate-y-1' },
    { ch: 'd', rot: 'rotate-3', y: 'translate-y-5' },
    { ch: 'e', rot: '-rotate-3', y: 'translate-y-3' },
    { ch: 'n', rot: 'rotate-6', y: 'translate-y-0' },
    { ch: 'c', rot: '-rotate-8', y: 'translate-y-5' },
    { ch: 'e', rot: 'rotate-6', y: 'translate-y-1' },
  ];

  return (
    <section
      id="evidence"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 md:py-32"
      style={{
        background: 'linear-gradient(180deg, #050608 0%, #060b18 52%, #000000 100%)',
      }}
    >
      {/* Subtle radial cobalt light pool behind aperture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[34%] mx-auto h-[420px] max-w-[900px] rounded-full opacity-55"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(56,132,255,0.22) 0%, rgba(16,32,72,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 text-center md:px-10">
        <h2 className="text-3xl font-normal tracking-[-0.04em] text-[#f5f4f0] sm:text-5xl md:text-[3.4rem]">
          You don’t need claims.{' '}
          <span className="font-serif-accent text-ice text-[1.12em]">
            You need what the hardware proved.
          </span>
        </h2>

        <div
          ref={hostRef}
          className="relative mx-auto mt-6 h-[270px] w-full max-w-[1020px] sm:h-[330px] md:h-[380px]"
          style={{ filter: 'drop-shadow(0 0 18px rgba(145,196,255,0.22))' }}
        />

        {/* Hairline SVG telemetry tether lines descending to tilted Evidence letters */}
        <svg
          viewBox="0 0 1000 84"
          aria-hidden="true"
          className="pointer-events-none mx-auto -mt-12 hidden w-full max-w-[960px] sm:block"
        >
          <g stroke="rgba(145,196,255,0.34)" strokeWidth="1" fill="none">
            <line x1="150" y1="0" x2="110" y2="74" />
            <line x1="255" y1="0" x2="215" y2="74" />
            <line x1="365" y1="0" x2="325" y2="74" />
            <line x1="455" y1="0" x2="435" y2="74" />
            <line x1="545" y1="0" x2="555" y2="74" />
            <line x1="635" y1="0" x2="670" y2="74" />
            <line x1="745" y1="0" x2="785" y2="74" />
            <line x1="850" y1="0" x2="890" y2="74" />
          </g>
          <g fill="#eef6ff">
            {[110, 215, 325, 435, 555, 670, 785, 890].map((cx) => (
              <circle key={cx} cx={cx} cy="74" r="2.2" />
            ))}
          </g>
        </svg>

        <div className="mx-auto flex max-w-[920px] items-center justify-around px-2 pt-2 text-4xl font-light text-ice-soft sm:text-6xl md:text-7xl">
          {letters.map((l, idx) => (
            <span key={idx} className={`inline-block ${l.rot} ${l.y}`}>
              {l.ch}
            </span>
          ))}
        </div>

        <p className="mt-10 font-mono-tech text-xs tracking-wide text-white/45">
          not inferred.{' '}
          <span className="font-serif-accent text-base text-[#e8b996]">measured.</span>
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
          {[
            ['9.77M', '0-error optical bits'],
            ['121 / 121', 'Verilator RTL pass'],
            ['103', 'CHAKRA leaks purged'],
            ['5', 'Lean 4.34.1 theorems'],
          ].map(([v, k]) => (
            <div key={k}>
              <div className="font-mono-tech text-lg font-medium text-[#f5f4f0]">{v}</div>
              <div className="mt-1 font-mono-tech text-[10px] text-white/45">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
