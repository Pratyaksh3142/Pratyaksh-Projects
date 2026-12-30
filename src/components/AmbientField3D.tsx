import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport fixed living 3D optical drafting field (white-signal-red palette).
 * Renders crisp architectural graphite particles, precision astrolabe rings,
 * wireframe polyhedra, and one subtle Signal Red calibration ring behind light grounds.
 * Automatically pauses when tab is hidden or prefers-reduced-motion is enabled.
 */
export const AmbientField3D: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.15);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.setClearColor(0xffffff, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xffffff, 0.022);

    const camera = new THREE.PerspectiveCamera(
      48,
      (host.clientWidth || window.innerWidth) / (host.clientHeight || window.innerHeight),
      0.1,
      80
    );
    camera.position.set(0, 0, 16);

    const root = new THREE.Group();
    scene.add(root);

    // Soft circular drafted dot texture (zero external assets)
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 64;
    dotCanvas.height = 64;
    const dctx = dotCanvas.getContext('2d');
    if (dctx) {
      const grad = dctx.createRadialGradient(32, 32, 4, 32, 32, 28);
      grad.addColorStop(0, 'rgba(10,10,10,0.85)');
      grad.addColorStop(0.45, 'rgba(10,10,10,0.32)');
      grad.addColorStop(1, 'rgba(10,10,10,0)');
      dctx.fillStyle = grad;
      dctx.fillRect(0, 0, 64, 64);
    }
    const dotTex = new THREE.CanvasTexture(dotCanvas);

    // Separate subtle red marker sprite
    const redCanvas = document.createElement('canvas');
    redCanvas.width = 64;
    redCanvas.height = 64;
    const rctx = redCanvas.getContext('2d');
    if (rctx) {
      const grad = rctx.createRadialGradient(32, 32, 4, 32, 32, 26);
      grad.addColorStop(0, 'rgba(217,43,33,0.95)');
      grad.addColorStop(0.4, 'rgba(217,43,33,0.28)');
      grad.addColorStop(1, 'rgba(217,43,33,0)');
      rctx.fillStyle = grad;
      rctx.fillRect(0, 0, 64, 64);
    }
    const redTex = new THREE.CanvasTexture(redCanvas);

    const makePoints = (
      count: number,
      spreadX: number,
      spreadY: number,
      spreadZ: number,
      tex: THREE.Texture,
      size: number,
      opacity: number
    ) => {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spreadX;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: tex,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      return new THREE.Points(geo, mat);
    };

    const graphiteDots = makePoints(220, 44, 34, 24, dotTex, 0.28, 0.28);
    const fineDust = makePoints(180, 54, 42, 30, dotTex, 0.16, 0.18);
    const signalDots = makePoints(18, 38, 28, 18, redTex, 0.36, 0.55);
    root.add(graphiteDots, fineDust, signalDots);

    // Precision drafted rings (graphite + one subtle Signal Red calibration ring)
    const ringMatDark = new THREE.MeshBasicMaterial({
      color: 0x0a0a0a,
      transparent: true,
      opacity: 0.085,
    });
    const ringMatRed = new THREE.MeshBasicMaterial({
      color: 0xd92b21,
      transparent: true,
      opacity: 0.14,
    });

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(9.4, 0.022, 10, 128), ringMatDark);
    ringA.position.set(5.4, 1.0, -7.8);
    ringA.rotation.set(1.05, 0.38, 0.2);

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.02, 10, 128), ringMatRed);
    ringB.position.set(-6.8, -1.6, -9.2);
    ringB.rotation.set(0.84, -0.52, 0.32);

    const ringC = new THREE.Mesh(new THREE.TorusGeometry(12.8, 0.016, 10, 144), ringMatDark);
    ringC.position.set(0, -0.5, -13.5);
    ringC.rotation.set(1.25, 0.12, -0.18);

    root.add(ringA, ringB, ringC);

    // Drafted wireframe optical polyhedra
    const wireDark = new THREE.LineBasicMaterial({
      color: 0x0a0a0a,
      transparent: true,
      opacity: 0.09,
    });
    const wireRed = new THREE.LineBasicMaterial({
      color: 0xd92b21,
      transparent: true,
      opacity: 0.13,
    });

    const prism1 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.1, 0)),
      wireDark
    );
    prism1.position.set(-8.6, 3.8, -4.8);

    const prism2 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.4, 0)),
      wireDark
    );
    prism2.position.set(9.2, -3.5, -6.2);

    const prism3 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.75, 0)),
      wireRed
    );
    prism3.position.set(7.8, 5.4, -10.5);

    const prism4 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.45, 1)),
      wireDark
    );
    prism4.position.set(-9.4, -4.6, -8.5);

    root.add(prism1, prism2, prism3, prism4);

    // Sparse drafting axis filaments
    const rayPts: number[] = [];
    for (let i = 0; i < 18; i++) {
      const z = -14 + Math.random() * 14;
      const x1 = (Math.random() - 0.5) * 32;
      const y1 = (Math.random() - 0.5) * 20;
      const len = 3 + Math.random() * 4.5;
      const angle = (Math.random() - 0.5) * 0.4;
      rayPts.push(
        x1, y1, z,
        x1 + Math.cos(angle) * len, y1 + Math.sin(angle) * len, z - 0.6
      );
    }
    const rayGeo = new THREE.BufferGeometry();
    rayGeo.setAttribute('position', new THREE.Float32BufferAttribute(rayPts, 3));
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x0a0a0a,
      transparent: true,
      opacity: 0.055,
    });
    const rays = new THREE.LineSegments(rayGeo, rayMat);
    root.add(rays);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    let targetScroll = 0;
    let curScroll = 0;

    const onMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = window.scrollY / max;
    };
    const onResize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    let raf = 0;
    let hidden = document.hidden;
    let inView = true;
    const clock = new THREE.Clock();
    const shouldRun = () => !hidden && inView;
    const startLoop = () => {
      if (!raf && shouldRun()) {
        clock.getDelta();
        raf = requestAnimationFrame(render);
      }
    };
    const onVis = () => {
      hidden = document.hidden;
      if (shouldRun()) startLoop();
      else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    document.addEventListener('visibilitychange', onVis);

    const obs = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (shouldRun()) startLoop();
          else if (raf) { cancelAnimationFrame(raf); raf = 0; }
        }, { rootMargin: '80px 0px' })
      : null;
    obs?.observe(host);

    const render = () => {
      raf = 0;
      if (!shouldRun()) return;
      const t = clock.getElapsedTime();

      curMouseX += (targetMouseX - curMouseX) * 0.04;
      curMouseY += (targetMouseY - curMouseY) * 0.04;
      curScroll += (targetScroll - curScroll) * 0.06;

      camera.position.x = curMouseX * 1.4;
      camera.position.y = -curMouseY * 0.9 - curScroll * 2.0;
      camera.position.z = 16 - Math.sin(curScroll * Math.PI) * 1.8;
      camera.lookAt(0, -curScroll * 1.0, -6);

      graphiteDots.rotation.y = t * 0.014 + curScroll * 0.5;
      fineDust.rotation.z = t * 0.007;
      signalDots.rotation.y = -t * 0.012 - curScroll * 0.38;

      ringA.rotation.z = t * 0.06 + curScroll * 2.2;
      ringA.rotation.x = 1.05 + curMouseY * 0.12;
      ringB.rotation.z = -t * 0.05 - curScroll * 2.0;
      ringB.rotation.y = -0.52 + curMouseX * 0.14;
      ringC.rotation.z = t * 0.028 + curScroll * 1.2;

      prism1.rotation.x = t * 0.2 + curScroll * 2.8;
      prism1.rotation.y = t * 0.16;
      prism1.position.y = 3.8 + Math.sin(t * 0.55) * 0.5 + curScroll * 3.0;

      prism2.rotation.x = -t * 0.15;
      prism2.rotation.y = t * 0.22 - curScroll * 2.6;
      prism2.position.y = -3.5 + Math.cos(t * 0.5) * 0.6 - curScroll * 2.4;

      prism3.rotation.y = -t * 0.18;
      prism3.rotation.z = t * 0.13 + curScroll * 1.8;
      prism3.position.y = 5.4 + Math.sin(t * 0.42 + 1.4) * 0.4 - curScroll * 1.8;

      prism4.rotation.x = t * 0.18;
      prism4.rotation.z = -t * 0.14 + curScroll * 2.0;
      prism4.position.y = -4.6 + Math.sin(t * 0.54 + 2.5) * 0.5 + curScroll * 3.2;

      rays.rotation.y = curMouseX * 0.045;
      rays.position.y = curScroll * 2.5;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      dotTex.dispose();
      redTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#ffffff]"
    />
  );
};
