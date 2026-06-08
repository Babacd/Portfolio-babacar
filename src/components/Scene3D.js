// src/components/Scene3D.js - Immersive Three.js 3D Background
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Scene3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ──── Scene Setup ────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // ──── Starfield Particles ────
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2500;
    const starsPositions = new Float32Array(starsCount * 3);
    const starsColors = new Float32Array(starsCount * 3);

    const palette = [
      new THREE.Color('#667eea'),
      new THREE.Color('#764ba2'),
      new THREE.Color('#f093fb'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#a8c0ff'),
      new THREE.Color('#00d9ff'),
    ];

    for (let i = 0; i < starsCount; i++) {
      starsPositions[i * 3] = (Math.random() - 0.5) * 30;
      starsPositions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      starsPositions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const c = palette[Math.floor(Math.random() * palette.length)];
      starsColors[i * 3] = c.r;
      starsColors[i * 3 + 1] = c.g;
      starsColors[i * 3 + 2] = c.b;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(starsColors, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // ──── Floating Wireframe Shapes ────
    const shapes = [];
    const shapeConfigs = [
      { geo: new THREE.IcosahedronGeometry(0.6, 1), color: '#667eea', pos: [-3, 2, -4] },
      { geo: new THREE.OctahedronGeometry(0.5, 0), color: '#764ba2', pos: [4, -1, -6] },
      { geo: new THREE.TorusGeometry(0.4, 0.15, 8, 24), color: '#f093fb', pos: [-2, -3, -5] },
      { geo: new THREE.TetrahedronGeometry(0.45, 0), color: '#00d9ff', pos: [3, 3, -7] },
      { geo: new THREE.DodecahedronGeometry(0.35, 0), color: '#a8c0ff', pos: [-4, -2, -8] },
      { geo: new THREE.TorusKnotGeometry(0.3, 0.1, 64, 8, 2, 3), color: '#667eea', pos: [2, -3.5, -5] },
      { geo: new THREE.IcosahedronGeometry(0.4, 0), color: '#f093fb', pos: [5, 1.5, -9] },
    ];

    shapeConfigs.forEach(({ geo, color, pos }) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.userData = {
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.005
        ),
        floatSpeed: Math.random() * 0.4 + 0.3,
        floatAmplitude: Math.random() * 0.8 + 0.3,
        phase: Math.random() * Math.PI * 2,
        baseY: pos[1],
        baseX: pos[0],
      };
      scene.add(mesh);
      shapes.push(mesh);
    });

    // ──── Nebula Fog Planes ────
    const nebulaGroup = new THREE.Group();
    const nebulaColors = ['#667eea', '#764ba2', '#f093fb'];
    for (let i = 0; i < 3; i++) {
      const nebulaGeo = new THREE.PlaneGeometry(8, 8);
      const nebulaMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(nebulaColors[i]),
        transparent: true,
        opacity: 0.03,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const nebulaMesh = new THREE.Mesh(nebulaGeo, nebulaMat);
      nebulaMesh.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        -10 - i * 3
      );
      nebulaMesh.rotation.z = Math.random() * Math.PI;
      nebulaGroup.add(nebulaMesh);
    }
    scene.add(nebulaGroup);

    // ──── Mouse Interactivity ────
    const mouse = new THREE.Vector2(0, 0);
    const targetMouse = new THREE.Vector2(0, 0);

    const onMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    // ──── Scroll-based camera offset ────
    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.pageYOffset;
    };
    window.addEventListener('scroll', onScroll);

    // ──── Animation Loop ────
    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse following
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;

      // Starfield rotation + mouse parallax
      stars.rotation.y = t * 0.03 + mouse.x * 0.1;
      stars.rotation.x = t * 0.015 + mouse.y * 0.05;

      // Scroll parallax for camera
      camera.position.y = -(scrollY * 0.0008);

      // Animate floating shapes
      shapes.forEach((s) => {
        s.rotation.x += s.userData.rotSpeed.x;
        s.rotation.y += s.userData.rotSpeed.y;
        s.rotation.z += s.userData.rotSpeed.z;
        s.position.y =
          s.userData.baseY +
          Math.sin(t * s.userData.floatSpeed + s.userData.phase) * s.userData.floatAmplitude;
        // Subtle horizontal wave
        s.position.x =
          s.userData.baseX +
          Math.cos(t * s.userData.floatSpeed * 0.5 + s.userData.phase) * 0.3;
      });

      // Nebula slow rotation
      nebulaGroup.rotation.z = t * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // ──── Resize Handler ────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // ──── Cleanup ────
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      if (mount && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }

      renderer.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
      shapes.forEach((s) => {
        s.geometry.dispose();
        s.material.dispose();
      });
      nebulaGroup.children.forEach((n) => {
        n.geometry.dispose();
        n.material.dispose();
      });
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
        background: 'linear-gradient(135deg, #050510 0%, #0d0d2b 40%, #16213e 100%)',
      }}
    />
  );
};

export default Scene3D;
