"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface CyberRobot3DProps {
  activeSection: SectionId;
  dimmed?: boolean;
}

/**
 * Sleek, magnetic-floating futuristic AI robot companion (EVE / Apple-inspired industrial design).
 * ZERO awkward stick legs or clunky walking — glides smoothly via glowing plasma rings
 * and performs a purposeful action matched to EACH section:
 * - hero: Tight visor face close-up waving hello, eyes track cursor left/right/up/down
 * - about: Poised profile hover with calm breathing core pulse
 * - skills: Actively scans with a sweeping yellow-green holographic laser beam
 * - experience: Calm lowered orbital dock displaying timeline progress halo
 * - projects: Actively typing / operating a floating yellow-green holographic workstation
 * - education / certifications: Projects a rotating geometric credential prism
 * - contact: Turns warmly toward the visitor with pulsing yellow-green beacon rings
 */
export function CyberRobot3D({ activeSection, dimmed = false }: CyberRobot3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<SectionId>(activeSection);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.25, 4.6);

    // === CLEAN YELLOW / GREEN / WHITE STUDIO LIGHTING ===
    scene.add(new THREE.AmbientLight(0xeef6f0, 0.42));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(2.2, 4.0, 5.0);
    scene.add(keyLight);

    const greenRim = new THREE.PointLight(0x10e88a, 18, 16, 1.6);
    greenRim.position.set(-3.2, 1.8, 1.5);
    scene.add(greenRim);

    const yellowRim = new THREE.PointLight(0xe8ff3b, 16, 16, 1.6);
    yellowRim.position.set(3.2, 1.4, 1.6);
    scene.add(yellowRim);

    // === HIGH-GLOSS INDUSTRIAL MATERIALS ===
    const whiteShell = new THREE.MeshPhysicalMaterial({
      color: 0xf6f9f7,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const obsidianTrim = new THREE.MeshPhysicalMaterial({
      color: 0x0b0f0d,
      roughness: 0.2,
      metalness: 0.82,
      clearcoat: 0.8,
    });

    const visorGlass = new THREE.MeshPhysicalMaterial({
      color: 0x040705,
      roughness: 0.05,
      metalness: 0.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    const yellowLed = new THREE.MeshStandardMaterial({
      color: 0xe8ff3b,
      emissive: 0xe8ff3b,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });

    const greenLed = new THREE.MeshStandardMaterial({
      color: 0x10e88a,
      emissive: 0x10e88a,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });

    const holoMat = new THREE.MeshBasicMaterial({
      color: 0x10e88a,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xe8ff3b,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    // === SLEEK FLOATING AI ROBOT SCULPTURE ===
    const root = new THREE.Group();
    scene.add(root);

    // Lower seamless levitating egg/capsule body + magnetic thruster ring (zero awkward legs!)
    const bodyProfile = [
      new THREE.Vector2(0.01, -0.82),
      new THREE.Vector2(0.18, -0.78),
      new THREE.Vector2(0.32, -0.58),
      new THREE.Vector2(0.4, -0.25),
      new THREE.Vector2(0.41, 0.04),
      new THREE.Vector2(0.34, 0.24),
      new THREE.Vector2(0.14, 0.3),
      new THREE.Vector2(0.01, 0.31),
    ];
    const bodyGeo = new THREE.LatheGeometry(bodyProfile, 48);
    bodyGeo.scale(1.0, 1.0, 0.88);
    const bodyMesh = new THREE.Mesh(bodyGeo, whiteShell);
    bodyMesh.position.y = -0.24;
    root.add(bodyMesh);

    // Curved obsidian chest accent sash
    const sash = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.022, 14, 48),
      obsidianTrim
    );
    sash.rotation.x = Math.PI / 2;
    sash.scale.set(1.02, 0.9, 1);
    sash.position.y = -0.14;
    root.add(sash);

    // Chest live pulsing status core
    const chestRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.095, 0.011, 12, 36),
      greenLed
    );
    chestRing.position.set(0, -0.28, 0.35);
    root.add(chestRing);

    const chestDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 20, 20),
      yellowLed
    );
    chestDot.position.set(0, -0.28, 0.355);
    root.add(chestDot);

    // Floating magnetic hover-rings underneath (silky zero-walk propulsion!)
    const hoverRingA = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.014, 12, 48),
      greenLed
    );
    hoverRingA.rotation.x = Math.PI / 2;
    hoverRingA.position.y = -1.16;
    root.add(hoverRingA);

    const hoverRingB = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.01, 10, 40),
      yellowLed
    );
    hoverRingB.rotation.x = Math.PI / 2;
    hoverRingB.position.y = -1.3;
    root.add(hoverRingB);

    // === HEAD (Smooth ceramic capsule + curved glossy visor + glowing expressive eyes!) ===
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.56, 0.02);
    root.add(headPivot);

    const headGeo = new THREE.SphereGeometry(0.46, 48, 48);
    headGeo.scale(1.08, 0.88, 0.96);
    headPivot.add(new THREE.Mesh(headGeo, whiteShell));

    // Curved dark glass visor seamlessly fitted onto front
    const visorGeo = new THREE.SphereGeometry(
      0.438,
      40,
      36,
      -Math.PI * 0.38,
      Math.PI * 0.76,
      Math.PI * 0.28,
      Math.PI * 0.46
    );
    visorGeo.scale(1.08, 0.86, 1.04);
    const visor = new THREE.Mesh(visorGeo, visorGlass);
    visor.position.set(0, -0.02, 0.045);
    visor.rotation.y = Math.PI / 2;
    headPivot.add(visor);

    // Subtle ear-node rings + sleek swept antenna ears
    const earRotors: THREE.Mesh[] = [];
    [-1, 1].forEach((side) => {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.08, 28),
        obsidianTrim
      );
      cap.rotation.z = Math.PI / 2;
      cap.position.set(side * 0.49, 0.0, -0.02);
      headPivot.add(cap);

      const led = new THREE.Mesh(
        new THREE.TorusGeometry(0.088, 0.012, 10, 28, Math.PI * 1.4),
        side === -1 ? yellowLed : greenLed
      );
      led.rotation.y = Math.PI / 2;
      led.position.set(side * 0.535, 0.0, -0.02);
      headPivot.add(led);
      earRotors.push(led);

      // Swept sculpted robotic hair-fin
      const finCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.38, 0.24, -0.04),
        new THREE.Vector3(side * 0.54, 0.12, -0.22),
        new THREE.Vector3(side * 0.58, -0.18, -0.34),
      ]);
      headPivot.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(finCurve, 18, 0.036, 12, false),
          whiteShell
        )
      );
      headPivot.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(finCurve, 18, 0.012, 8, false),
          side === -1 ? greenLed : yellowLed
        )
      );
    });

    // === EXPRESSIVE TRACKING LED EYES INSIDE VISOR ===
    const makeEye = (x: number, mat: THREE.Material) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.072, 24, 24), mat);
      eye.scale.set(1.25, 0.85, 0.35);
      eye.position.set(x, 0.02, 0.43);
      headPivot.add(eye);
      return eye;
    };
    const leftEye = makeEye(-0.15, yellowLed);
    const rightEye = makeEye(0.15, greenLed);

    // Subtle glowing smile arc
    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.068, 0.01, 10, 24, Math.PI),
      yellowLed
    );
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.085, 0.42);
    headPivot.add(smile);

    // === SLEEK MAGNETIC FLOATING ARMS (Zero rigid joint clipping!) ===
    const makeFloatingArm = (side: -1 | 1) => {
      const g = new THREE.Group();
      const wing = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 24, 24),
        whiteShell
      );
      wing.scale.set(0.68, 2.25, 0.72);
      g.add(wing);

      const stripe = new THREE.Mesh(
        new THREE.TorusGeometry(0.095, 0.011, 10, 28),
        side === -1 ? greenLed : yellowLed
      );
      stripe.position.y = -0.14;
      stripe.rotation.x = Math.PI / 2;
      g.add(stripe);

      g.position.set(side * 0.62, -0.22, 0.05);
      root.add(g);
      return g;
    };
    const leftArm = makeFloatingArm(-1);
    const rightArm = makeFloatingArm(1);

    // === COMPONENT-SPECIFIC HOLOGRAPHIC PROPS ===
    // 1) Skills Scanner Cone
    const scanCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 1.35, 32, 1, true),
      beamMat
    );
    scanCone.rotation.z = Math.PI / 2;
    scanCone.position.set(-0.98, 0.02, 0.35);
    root.add(scanCone);

    // 2) Projects Holographic Workstation Screen
    const workHolo = new THREE.Group();
    workHolo.position.set(-0.48, -0.16, 0.78);
    workHolo.rotation.y = 0.45;
    root.add(workHolo);
    workHolo.add(new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.56), holoMat));
    const holoLine1 = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.02), yellowLed);
    holoLine1.position.set(-0.08, 0.12, 0.01);
    workHolo.add(holoLine1);
    const holoLine2 = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.02), greenLed);
    holoLine2.position.set(-0.15, 0.0, 0.01);
    workHolo.add(holoLine2);
    const holoLine3 = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.02), yellowLed);
    holoLine3.position.set(-0.04, -0.12, 0.01);
    workHolo.add(holoLine3);

    // 3) Education / Certifications Rotating Credential Prism
    const certPrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({
        color: 0xe8ff3b,
        emissive: 0x10e88a,
        emissiveIntensity: 1.5,
        wireframe: true,
      })
    );
    certPrism.position.set(-0.78, 0.18, 0.38);
    root.add(certPrism);

    // Subtle floating sparks
    const pCount = 90;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const cols = [
      new THREE.Color(0xe8ff3b),
      new THREE.Color(0x10e88a),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 11;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1.5;
      const c = cols[i % cols.length];
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.032,
        vertexColors: true,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // === INTERACTION LOOP ===
    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let t = 0;
    let nextBlink = 2.8;
    let blink = 0;
    let rafId = 0;

    const onMouse = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      t += 0.016;
      const mobile = window.innerWidth < 1024;
      const sec = sectionRef.current;

      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.09);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.09);

      // Blink
      if (t > nextBlink) {
        blink = 1;
        nextBlink = t + 3.0 + Math.random() * 2.6;
      }
      blink = Math.max(0, blink - 0.16);
      const blinkScale = 1 - Math.sin(blink * Math.PI) * 0.9;

      // === SECTION-SYNCED PURPOSEFUL POSITION & ACTION ===
      let goalX = mobile ? 0 : 1.55;
      let goalY = mobile ? 0.55 : 0.12;
      let goalScale = mobile ? 0.62 : 1.02;
      let goalRotY = -0.25;
      let showScan = 0;
      let showHolo = 0;
      let showPrism = 0;
      let eyeHeight = 0.85;
      let showSmile = 1;

      if (sec === "hero") {
        // Welcome wave on right of Hero!
        goalX = mobile ? 0 : 1.48;
        goalY = mobile ? 0.62 : 0.16;
        goalScale = mobile ? 0.62 : 1.08;
        goalRotY = -0.18;
        eyeHeight = 0.92;
        showSmile = 1;
      } else if (sec === "about") {
        goalX = mobile ? 0 : 1.85;
        goalY = 0.18;
        goalScale = mobile ? 0.52 : 0.92;
        goalRotY = -0.3;
        eyeHeight = 0.82;
        showSmile = 0.8;
      } else if (sec === "skills") {
        // Projects yellow-green holographic scanner beam onto Skills!
        goalX = mobile ? 0 : 1.92;
        goalY = 0.14;
        goalScale = mobile ? 0.52 : 0.9;
        goalRotY = -0.5;
        showScan = 1;
        eyeHeight = 0.48; // focused scanning visor eyes!
        showSmile = 0;
      } else if (sec === "experience") {
        // Calm low hover-dock posture beside career timeline
        goalX = mobile ? 0 : 1.92;
        goalY = -0.28;
        goalScale = mobile ? 0.5 : 0.88;
        goalRotY = -0.28;
        eyeHeight = 0.7;
        showSmile = 0.6;
      } else if (sec === "projects") {
        // Actively types on floating holographic terminal!
        goalX = mobile ? 0 : 1.95;
        goalY = 0.04;
        goalScale = mobile ? 0.5 : 0.9;
        goalRotY = -0.42;
        showHolo = 1;
        eyeHeight = 0.58;
        showSmile = 0.3;
      } else if (sec === "education" || sec === "certifications") {
        // Rotates glowing credential prism!
        goalX = mobile ? 0 : 1.92;
        goalY = 0.16;
        goalScale = mobile ? 0.5 : 0.88;
        goalRotY = -0.36;
        showPrism = 1;
        eyeHeight = 0.88;
        showSmile = 1;
      } else {
        // Contact: faces warmly toward visitor inviting message!
        goalX = mobile ? 0 : 1.82;
        goalY = 0.12;
        goalScale = mobile ? 0.54 : 0.96;
        goalRotY = -0.2;
        eyeHeight = 0.95;
        showSmile = 1;
      }

      const hoverBob = prefersReduced ? 0 : Math.sin(t * 2.1) * 0.075;
      root.position.x = THREE.MathUtils.lerp(root.position.x, goalX, 0.055);
      root.position.y = THREE.MathUtils.lerp(root.position.y, goalY + hoverBob, 0.06);
      root.scale.setScalar(THREE.MathUtils.lerp(root.scale.x, goalScale, 0.06));
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, goalRotY + mouse.x * 0.12, 0.06);

      // Head & digital eye tracking!
      if (!prefersReduced) {
        headPivot.rotation.y = THREE.MathUtils.clamp(mouse.x * 0.48, -0.58, 0.58);
        headPivot.rotation.x = THREE.MathUtils.clamp(-mouse.y * 0.32, -0.34, 0.32);
        headPivot.rotation.z = THREE.MathUtils.clamp(-mouse.x * 0.08, -0.14, 0.14);

        const ex = THREE.MathUtils.clamp(mouse.x * 0.045, -0.05, 0.05);
        const ey = THREE.MathUtils.clamp(mouse.y * 0.032, -0.035, 0.035);
        leftEye.position.set(-0.15 + ex, 0.02 + ey, 0.43);
        rightEye.position.set(0.15 + ex, 0.02 + ey, 0.43);
      }

      leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, eyeHeight * blinkScale, 0.18);
      rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, eyeHeight * blinkScale, 0.18);
      smile.scale.setScalar(THREE.MathUtils.lerp(smile.scale.x, Math.max(0.001, showSmile), 0.1));
      smile.visible = smile.scale.x > 0.08;

      // Floating arms adapt gracefully to each section's work!
      if (sec === "hero") {
        // Right floating arm waves gently hello
        rightArm.position.y = THREE.MathUtils.lerp(rightArm.position.y, 0.12, 0.08);
        rightArm.rotation.z = -0.55 + Math.sin(t * 4.2) * 0.24;
        leftArm.position.y = THREE.MathUtils.lerp(leftArm.position.y, -0.22 + Math.sin(t * 2) * 0.04, 0.08);
        leftArm.rotation.z = 0.12;
      } else if (sec === "projects") {
        // Both floating arms type above the holographic workstation!
        leftArm.position.y = THREE.MathUtils.lerp(leftArm.position.y, -0.22 + Math.sin(t * 8.5) * 0.045, 0.12);
        rightArm.position.y = THREE.MathUtils.lerp(rightArm.position.y, -0.22 + Math.cos(t * 8.5) * 0.045, 0.12);
        leftArm.rotation.z = 0.35;
        rightArm.rotation.z = -0.35;
      } else if (sec === "skills") {
        // Left arm lifts guiding the holographic scan beam
        leftArm.position.y = THREE.MathUtils.lerp(leftArm.position.y, 0.08, 0.08);
        leftArm.rotation.z = 0.65 + Math.sin(t * 2.4) * 0.08;
        rightArm.position.y = THREE.MathUtils.lerp(rightArm.position.y, -0.24, 0.08);
        rightArm.rotation.z = -0.15;
      } else {
        // Calm balanced hover posture
        leftArm.position.y = THREE.MathUtils.lerp(leftArm.position.y, -0.22 + Math.sin(t * 2.0) * 0.03, 0.08);
        rightArm.position.y = THREE.MathUtils.lerp(rightArm.position.y, -0.22 + Math.cos(t * 2.0) * 0.03, 0.08);
        leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, 0.12, 0.08);
        rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, -0.12, 0.08);
      }

      // Section holographic props smoothly fade/scale in & out
      scanCone.visible = showScan > 0.01;
      scanCone.scale.setScalar(THREE.MathUtils.lerp(scanCone.scale.x, Math.max(0.01, showScan), 0.09));
      scanCone.rotation.y = Math.sin(t * 2.2) * 0.28;

      workHolo.visible = showHolo > 0.01;
      workHolo.scale.setScalar(THREE.MathUtils.lerp(workHolo.scale.x, Math.max(0.01, showHolo), 0.09));
      holoLine1.scale.x = 0.75 + Math.sin(t * 4.0) * 0.25;
      holoLine2.scale.x = 0.65 + Math.cos(t * 3.5) * 0.35;
      holoLine3.scale.x = 0.8 + Math.sin(t * 5.0 + 1) * 0.2;

      certPrism.visible = showPrism > 0.01;
      certPrism.scale.setScalar(THREE.MathUtils.lerp(certPrism.scale.x, Math.max(0.01, showPrism), 0.09));
      certPrism.rotation.y += 0.025;
      certPrism.rotation.x += 0.012;

      // Constant ambient propulsion & life
      earRotors[0].rotation.x += 0.035;
      earRotors[1].rotation.x -= 0.035;
      hoverRingA.scale.setScalar(0.95 + Math.sin(t * 4.2) * 0.08);
      hoverRingB.scale.setScalar(0.9 + Math.cos(t * 4.8) * 0.12);
      chestDot.scale.setScalar(0.92 + Math.sin(t * 3.0) * 0.12);
      particles.rotation.y += 0.0008;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 transition-opacity duration-500 ${
        dimmed ? "opacity-15" : "opacity-100"
      }`}
    />
  );
}
