import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport fixed living 3D optical field (1 single lightweight WebGL context).
 * Renders depth-layered photonic particles, precision orbital calibration rings,
 * drifting geometric optical prisms, and faint constellation filaments whose
 * camera parallax responds smoothly to BOTH scroll depth and pointer motion.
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

    const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050608, 0.032);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 0, 16);

    const root = new THREE.Group();
    scene.add(root);

    // ─── Helper: soft radial dot sprite (zero external textures!) ───
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 64;
    dotCanvas.height = 64;
    const dctx = dotCanvas.getContext('2d');
    if (dctx) {
      const grad = dctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.28, 'rgba(255,255,255,0.68)');
      grad.addColorStop(0.65, 'rgba(255,255,255,0.12)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      dctx.fillStyle = grad;
      dctx.fillRect(0, 0, 64, 64);
    }
    const dotTex = new THREE.CanvasTexture(dotCanvas);

    // ─── Layer 1: Multi-strata Photonic Particle Field ───
    const makeStars = (
      count: number,
      spreadX: number,
      spreadY: number,
      spreadZ: number,
      colorHex: number,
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
        map: dotTex,
        color: colorHex,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Points(geo, mat);
    };

    const brassStars = makeStars(180, 42, 34, 24, 0xd8a85c, 0.42, 0.72);
    const cyanStars = makeStars(150, 46, 36, 28, 0x56cee0, 0.34, 0.58);
    const dustStars = makeStars(260, 56, 44, 34, 0xf0ece3, 0.22, 0.34);
    root.add(brassStars, cyanStars, dustStars);

    // ─── Layer 2: Precision Optical Astrolabe Rings (Off-axis 3D depth) ───
    const ringsGroup = new THREE.Group();
    const ringMatBrass = new THREE.MeshBasicMaterial({
      color: 0xd8a85c,
      transparent: true,
      opacity: 0.14,
      wireframe: false,
    });
    const ringMatCyan = new THREE.MeshBasicMaterial({
      color: 0x56cee0,
      transparent: true,
      opacity: 0.11,
      wireframe: false,
    });

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.022, 12, 128), ringMatBrass);
    ringA.position.set(5.4, 1.2, -7.5);
    ringA.rotation.set(1.05, 0.38, 0.2);

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(7.4, 0.018, 12, 128), ringMatCyan);
    ringB.position.set(-6.8, -1.8, -9.2);
    ringB.rotation.set(0.82, -0.55, 0.35);

    const ringC = new THREE.Mesh(new THREE.TorusGeometry(12.6, 0.016, 12, 144), ringMatBrass);
    ringC.position.set(0, -0.5, -13.5);
    ringC.rotation.set(1.25, 0.12, -0.18);

    ringsGroup.add(ringA, ringB, ringC);
    root.add(ringsGroup);

    // ─── Layer 3: Floating Wireframe Optical Prisms / Lattice Polyhedra ───
    const wireBrass = new THREE.LineBasicMaterial({
      color: 0xd8a85c,
      transparent: true,
      opacity: 0.14,
    });
    const wireCyan = new THREE.LineBasicMaterial({
      color: 0x56cee0,
      transparent: true,
      opacity: 0.12,
    });

    const prism1 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.1, 0)),
      wireBrass
    );
    prism1.position.set(-8.6, 3.8, -4.8);

    const prism2 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.5, 0)),
      wireCyan
    );
    prism2.position.set(9.2, -3.5, -6.2);

    const prism3 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.75, 0)),
      wireBrass
    );
    prism3.position.set(7.8, 5.4, -10.5);

    const prism4 = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.5, 1)),
      wireCyan
    );
    prism4.position.set(-9.4, -4.6, -8.5);

    root.add(prism1, prism2, prism3, prism4);

    // ─── Layer 4: Subtle Optical Ray Filaments ───
    const rayPts: number[] = [];
    for (let i = 0; i < 24; i++) {
      const z = -14 + Math.random() * 14;
      const x1 = (Math.random() - 0.5) * 32;
      const y1 = (Math.random() - 0.5) * 20;
      const len = 3 + Math.random() * 5;
      const angle = (Math.random() - 0.5) * 0.45;
      rayPts.push(
        x1, y1, z,
        x1 + Math.cos(angle) * len, y1 + Math.sin(angle) * len, z - 0.8
      );
    }
    const rayGeo = new THREE.BufferGeometry();
    rayGeo.setAttribute('position', new THREE.Float32BufferAttribute(rayPts, 3));
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x56cee0,
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
    });
    const rays = new THREE.LineSegments(rayGeo, rayMat);
    root.add(rays);

    // ─── Pointer & Scroll State (zero React re-renders!) ───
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
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    let raf = 0;
    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
      if (!hidden) {
        clock.getDelta();
        raf = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    const clock = new THREE.Clock();
    const render = () => {
      if (hidden) return;
      const t = clock.getElapsedTime();

      curMouseX += (targetMouseX - curMouseX) * 0.04;
      curMouseY += (targetMouseY - curMouseY) * 0.04;
      curScroll += (targetScroll - curScroll) * 0.06;

      // Global camera tilt & depth drift
      camera.position.x = curMouseX * 1.45;
      camera.position.y = -curMouseY * 0.95 - curScroll * 2.2;
      camera.position.z = 16 - Math.sin(curScroll * Math.PI) * 1.9;
      camera.lookAt(0, -curScroll * 1.1, -6);

      // Slow living drift on strata
      brassStars.rotation.y = t * 0.018 + curScroll * 0.55;
      brassStars.rotation.x = curMouseY * 0.06;
      cyanStars.rotation.y = -t * 0.015 - curScroll * 0.42;
      dustStars.rotation.z = t * 0.008;

      // Orbital astrolabe rings react strongly to scroll depth
      ringA.rotation.z = t * 0.07 + curScroll * 2.4;
      ringA.rotation.x = 1.05 + curMouseY * 0.14;
      ringB.rotation.z = -t * 0.055 - curScroll * 2.1;
      ringB.rotation.y = -0.55 + curMouseX * 0.16;
      ringC.rotation.z = t * 0.03 + curScroll * 1.25;

      // Floating optical polyhedra bob & rotate
      prism1.rotation.x = t * 0.22 + curScroll * 3.0;
      prism1.rotation.y = t * 0.18;
      prism1.position.y = 3.8 + Math.sin(t * 0.6) * 0.55 + curScroll * 3.2;

      prism2.rotation.x = -t * 0.16;
      prism2.rotation.y = t * 0.24 - curScroll * 2.8;
      prism2.position.y = -3.5 + Math.cos(t * 0.52) * 0.65 - curScroll * 2.5;

      prism3.rotation.y = -t * 0.2;
      prism3.rotation.z = t * 0.14 + curScroll * 1.9;
      prism3.position.y = 5.4 + Math.sin(t * 0.44 + 1.4) * 0.45 - curScroll * 1.8;

      prism4.rotation.x = t * 0.19;
      prism4.rotation.z = -t * 0.15 + curScroll * 2.2;
      prism4.position.y = -4.6 + Math.sin(t * 0.58 + 2.5) * 0.55 + curScroll * 3.5;

      rays.rotation.y = curMouseX * 0.05 + Math.sin(t * 0.15) * 0.03;
      rays.position.y = curScroll * 2.8;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      dotTex.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
};
