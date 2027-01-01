import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Original 3D point-cloud orbital sensor & photonic-array sculpture inspired by
 * stippled reconnaissance telemetry. Zero external assets, pure Points + Lines,
 * DPR capped at 1.25, pauses immediately off-screen via IntersectionObserver.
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
    const w = host.clientWidth || 960;
    const h = host.clientHeight || 360;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 40);
    camera.position.set(0, 0.4, 7.6);

    const rig = new THREE.Group();
    scene.add(rig);

    // Helper: sample points on surface of a 3D box (clean architectural stipple!)
    const pts: number[] = [];
    const cols: number[] = [];
    const redPts: number[] = [];

    const addBoxStipple = (cx: number, cy: number, cz: number, sx: number, sy: number, sz: number, count: number, redChance = 0) => {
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
        if (Math.random() < redChance) {
          redPts.push(cx + x, cy + y, cz + z);
        } else {
          pts.push(cx + x, cy + y, cz + z);
          const shade = 0.65 + Math.random() * 0.35;
          cols.push(shade, shade, shade);
        }
      }
    };

    // Central optical sensor bus + lower optics barrel
    addBoxStipple(0, 0.15, 0, 1.35, 1.55, 1.2, 1300, 0.08);
    // Solar / photonic wing arrays (left + right, subdivided panels)
    for (const side of [-1, 1]) {
      for (let p = 0; p < 3; p++) {
        addBoxStipple(side * (1.4 + p * 1.15), 0.18, 0, 1.0, 1.65, 0.08, 420, p === 1 ? 0.12 : 0.03);
      }
    }
    // Lower aperture cylinder ring
    for (let i = 0; i < 480; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.42 + (Math.random() - 0.5) * 0.04;
      const y = -0.62 - Math.random() * 0.58;
      pts.push(Math.cos(a) * r, y, Math.sin(a) * r);
      cols.push(0.9, 0.9, 0.9);
    }

    const whiteGeo = new THREE.BufferGeometry();
    whiteGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    whiteGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const whiteMat = new THREE.PointsMaterial({ size: 0.042, vertexColors: true, transparent: true, opacity: 0.9 });
    rig.add(new THREE.Points(whiteGeo, whiteMat));

    const redGeo = new THREE.BufferGeometry();
    redGeo.setAttribute('position', new THREE.Float32BufferAttribute(redPts, 3));
    const redMat = new THREE.PointsMaterial({ size: 0.055, color: 0xd92b21, transparent: true, opacity: 0.95 });
    rig.add(new THREE.Points(redGeo, redMat));

    // Faint structural wireframe ribs for solar panels & central bus
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.36, 1.56, 1.21));
    const frameMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 });
    rig.add(new THREE.LineSegments(frameGeo, frameMat));

    // Sensor cone downward from aperture
    const conePts = [
      0, -1.2, 0, -1.35, -2.55, 0,
      0, -1.2, 0, 1.35, -2.55, 0,
      0, -1.2, 0, 0, -2.55, 0.95,
      0, -1.2, 0, 0, -2.55, -0.95,
    ];
    const coneGeo = new THREE.BufferGeometry();
    coneGeo.setAttribute('position', new THREE.Float32BufferAttribute(conePts, 3));
    rig.add(new THREE.LineSegments(coneGeo, new THREE.LineBasicMaterial({ color: 0xd92b21, transparent: true, opacity: 0.35 })));

    // Faint curved orbital track arc
    const arcPts: number[] = [];
    for (let i = 0; i <= 80; i++) {
      const a = Math.PI * 0.12 + (i / 80) * Math.PI * 0.76;
      arcPts.push(Math.cos(a) * 6.8, Math.sin(a) * 4.5 - 3.0, -2.5);
    }
    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(arcPts, 3));
    scene.add(new THREE.Line(arcGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14 })));

    let targetX = 0;
    let targetY = 0;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
      targetY = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
    };
    host.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      const nw = host.clientWidth || 960;
      const nh = host.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize, { passive: true });

    rig.rotation.set(0.24, -0.22, -0.06);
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
    let hidden = document.hidden;
    let raf = 0;
    const clock = new THREE.Clock();

    const loop = () => {
      raf = 0;
      if (!inView || hidden) return;
      const t = clock.getElapsedTime();
      rig.rotation.y += (Math.sin(t * 0.35) * 0.28 + targetX * 0.32 - rig.rotation.y) * 0.05;
      rig.rotation.x += (0.24 + Math.cos(t * 0.28) * 0.06 + targetY * 0.12 - rig.rotation.x) * 0.05;
      rig.position.y = Math.sin(t * 0.7) * 0.08;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && inView && !hidden) {
        clock.getDelta();
        raf = requestAnimationFrame(loop);
      }
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
      },
      { rootMargin: '100px 0px' }
    );
    obs.observe(host);

    const onVis = () => {
      hidden = document.hidden;
      if (!hidden) start();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      whiteGeo.dispose();
      redGeo.dispose();
      frameGeo.dispose();
      coneGeo.dispose();
      arcGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[1100px]">
      <div ref={hostRef} className="h-[250px] w-full sm:h-[310px] md:h-[340px]" />
      {/* Clean hairline telemetry tethers connecting stippled sensor bus to proof words */}
      <svg
        viewBox="0 0 1000 72"
        aria-hidden="true"
        className="pointer-events-none mx-auto -mt-8 hidden w-full max-w-[920px] sm:block"
      >
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" fill="none">
          <line x1="165" y1="0" x2="125" y2="62" />
          <line x1="395" y1="0" x2="375" y2="62" />
          <line x1="605" y1="0" x2="625" y2="62" />
          <line x1="835" y1="0" x2="875" y2="62" />
        </g>
        <g fill="#d92b21">
          <circle cx="125" cy="62" r="2.5" />
          <circle cx="375" cy="62" r="2.5" />
          <circle cx="625" cy="62" r="2.5" />
          <circle cx="875" cy="62" r="2.5" />
        </g>
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
        {[
          ['Measured.', '9.77M optical bits'],
          ['Verified.', '121/121 RTL pass'],
          ['Audited.', '103 leaks purged'],
          ['Open.', '5 Lean 4 theorems'],
        ].map(([word, sub]) => (
          <div key={word}>
            <div className="text-2xl font-medium tracking-[-0.03em] text-[#ffffff] sm:text-3xl">
              {word}
            </div>
            <div className="mt-1 font-mono-tech text-[10px] text-[#a3a3a3]">{sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
