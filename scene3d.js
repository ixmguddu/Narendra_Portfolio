import * as THREE from "three";

const canvas = document.getElementById("bg-canvas");

if (canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    console.warn("WebGL unavailable, falling back to CSS atmosphere:", err);
  }

  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x121212, 0.065);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    // Palette Colors: Preto Carvão (#121212), Verde Floresta (#1E3526), Vermelho Carmesim (#A51C1B)
    const COLOR_CHARCOAL = 0x121212;
    const COLOR_FOREST = 0x2b593c;
    const COLOR_CRIMSON = 0xa51c1b;
    const COLOR_IVORY = 0xf3efe6;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1e3526, 1.3);
    scene.add(ambientLight);

    const forestLight = new THREE.PointLight(0x3a7a52, 26, 25);
    forestLight.position.set(-4.5, 3.5, 4);
    scene.add(forestLight);

    const crimsonLight = new THREE.PointLight(0xd92524, 30, 25);
    crimsonLight.position.set(4.5, -2.5, 4.5);
    scene.add(crimsonLight);

    // 3D Cyber-Editorial Core Group
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.1, 0.15, 0);
    scene.add(coreGroup);

    // 1. Inner Obsidian Faceted Core
    const innerGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: COLOR_CHARCOAL,
      roughness: 0.25,
      metalness: 0.85,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 2. Forest Green Geodesic Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: COLOR_FOREST,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    // 3. Crimson Red Precision Torus Rings
    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.018, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: COLOR_CRIMSON,
      transparent: true,
      opacity: 0.78,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.8, 0.012, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: COLOR_FOREST,
      transparent: true,
      opacity: 0.55,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.42;
    coreGroup.add(ring2);

    // 4. Orbiting Satellite Nodes (representing skills/security nodes)
    const nodeGeo = new THREE.OctahedronGeometry(0.09, 0);
    const nodeMatCrimson = new THREE.MeshBasicMaterial({ color: 0xd92524 });
    const nodeMatForest = new THREE.MeshBasicMaterial({ color: 0x4ca66d });
    const satellites = [];

    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        nodeGeo,
        i % 2 === 0 ? nodeMatCrimson : nodeMatForest
      );
      const angle = (i / 6) * Math.PI * 2;
      const radius = 2.35 + (i % 2) * 0.45;
      satellites.push({ mesh, angle, radius, speed: 0.35 + i * 0.06 });
      coreGroup.add(mesh);
    }

    // 5. Atmospheric Particle Field
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cForest = new THREE.Color(COLOR_FOREST);
    const cCrimson = new THREE.Color(COLOR_CRIMSON);
    const cIvory = new THREE.Color(COLOR_IVORY);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 22;
      positions[i3 + 1] = (Math.random() - 0.5) * 16;
      positions[i3 + 2] = (Math.random() - 0.5) * 14 - 2;

      const pick = Math.random();
      const col = pick < 0.45 ? cForest : pick < 0.78 ? cCrimson : cIvory;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse & Scroll Reactivity
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    window.addEventListener("mousemove", (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    // Responsive Layout Adjustment
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Center core on smaller screens
      if (w < 900) {
        coreGroup.scale.setScalar(0.76);
      } else {
        coreGroup.scale.setScalar(1);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    // Animation Loop
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // Smoothly shift core horizontally across sections
      const targetCoreX =
        window.innerWidth < 900
          ? 0
          : 2.1 - Math.sin(scrollProgress * Math.PI) * 3.8;
      coreGroup.position.x += (targetCoreX - coreGroup.position.x) * 0.05;
      coreGroup.position.y = Math.sin(t * 0.7) * 0.14;

      // Rotate core & rings
      innerMesh.rotation.y = t * 0.22 + mouse.x * 0.45;
      innerMesh.rotation.x = t * 0.14 + mouse.y * 0.35;

      cageMesh.rotation.y = -t * 0.16 + mouse.x * 0.35;
      cageMesh.rotation.z = t * 0.1;

      ring1.rotation.z = t * 0.28;
      ring2.rotation.z = -t * 0.2;

      // Orbit satellites
      satellites.forEach((sat, idx) => {
        const a = sat.angle + t * sat.speed;
        sat.mesh.position.set(
          Math.cos(a) * sat.radius,
          Math.sin(a * 0.8) * 1.1,
          Math.sin(a) * sat.radius
        );
        sat.mesh.rotation.x = t + idx;
        sat.mesh.rotation.y = t * 0.8;
      });

      // Subtle particle drift
      particles.rotation.y = t * 0.03 + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.05;

      // Dynamic lighting sweep with scroll
      crimsonLight.position.x = 4.5 * Math.cos(scrollProgress * Math.PI);
      forestLight.position.x = -4.5 * Math.cos(scrollProgress * Math.PI);

      // Subtle camera parallax
      camera.position.x += (mouse.x * 0.35 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();
  }
}
