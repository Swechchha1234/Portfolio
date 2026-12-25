"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface CyberRobot3DProps {
  dimmed?: boolean;
}

/**
 * Pure procedural Three.js working robotic female android — ZERO static images!
 * Industrial sci-fi design: satin white ceramic plates + matte obsidian frame +
 * glowing Acid Yellow (#E8FF3B) & Emerald Green (#10E88A) optical systems.
 *
 * Interactive behaviors:
 * - Hero: Dramatic close-up of her glowing visor face on the right — digital eyes & head track cursor smoothly.
 * - About: Camera pulls back revealing hydraulic neck, spinning chest gyroscope & white ceramic armor.
 * - Skills: Her articulated robotic hand rises & actively projects a rotating holographic scanner ring.
 * - Experience: Full-body skating/gliding pullback with glowing green-yellow hover thrusters.
 * - Projects & Contact: Actively types/operates a floating yellow-green holographic workstation!
 */
export function CyberRobot3D({ dimmed = false }: CyberRobot3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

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
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(-0.55, 1.16, 2.35);

    // === YELLOW / GREEN / WHITE STUDIO LIGHTING ===
    scene.add(new THREE.AmbientLight(0xeef5f0, 0.35));

    const whiteKey = new THREE.DirectionalLight(0xffffff, 1.6);
    whiteKey.position.set(1.8, 3.8, 4.5);
    scene.add(whiteKey);

    const greenRim = new THREE.PointLight(0x10e88a, 18, 15, 1.6);
    greenRim.position.set(-2.8, 2.0, 1.2);
    scene.add(greenRim);

    const yellowRim = new THREE.PointLight(0xe8ff3b, 16, 15, 1.6);
    yellowRim.position.set(2.8, 1.6, 1.4);
    scene.add(yellowRim);

    const floorBounce = new THREE.PointLight(0x10e88a, 8, 12, 1.8);
    floorBounce.position.set(0, -2.2, 2.0);
    scene.add(floorBounce);

    // === INDUSTRIAL ROBOTIC MATERIALS (WHITE CERAMIC + OBSIDIAN + YELLOW/GREEN) ===
    const whiteCeramic = new THREE.MeshPhysicalMaterial({
      color: 0xf4f7f5,
      roughness: 0.2,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    const obsidianJoint = new THREE.MeshPhysicalMaterial({
      color: 0x0e1310,
      roughness: 0.3,
      metalness: 0.85,
      clearcoat: 0.55,
    });

    const visorGlass = new THREE.MeshPhysicalMaterial({
      color: 0x050807,
      roughness: 0.06,
      metalness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    const yellowGlow = new THREE.MeshStandardMaterial({
      color: 0xe8ff3b,
      emissive: 0xe8ff3b,
      emissiveIntensity: 2.3,
      roughness: 0.15,
    });

    const greenGlow = new THREE.MeshStandardMaterial({
      color: 0x10e88a,
      emissive: 0x10e88a,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });

    const whiteGlow = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xeafff4,
      emissiveIntensity: 1.1,
    });

    const holoMat = new THREE.MeshBasicMaterial({
      color: 0x10e88a,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });

    // === ROBOT ROOT ===
    const root = new THREE.Group();
    scene.add(root);

    const torso = new THREE.Group();
    root.add(torso);

    // Sculpted white-ceramic futuristic torso shell
    const torsoPts = [
      new THREE.Vector2(0.01, -0.58),
      new THREE.Vector2(0.32, -0.52),
      new THREE.Vector2(0.3, -0.34),
      new THREE.Vector2(0.2, -0.09),
      new THREE.Vector2(0.23, 0.16),
      new THREE.Vector2(0.34, 0.36),
      new THREE.Vector2(0.39, 0.48),
      new THREE.Vector2(0.22, 0.56),
      new THREE.Vector2(0.11, 0.62),
      new THREE.Vector2(0.01, 0.63),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 36);
    torsoGeo.scale(1.04, 1.0, 0.72);
    torso.add(new THREE.Mesh(torsoGeo, whiteCeramic));

    // Inner dark mechanical corset waist
    const waistCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.23, 0.22, 28),
      obsidianJoint
    );
    waistCore.scale.set(1.05, 1, 0.74);
    waistCore.position.set(0, -0.14, 0);
    torso.add(waistCore);

    const waistLed = new THREE.Mesh(
      new THREE.TorusGeometry(0.225, 0.009, 10, 36),
      greenGlow
    );
    waistLed.rotation.x = Math.PI / 2;
    waistLed.scale.set(1.05, 0.74, 1);
    waistLed.position.set(0, -0.12, 0);
    torso.add(waistLed);

    // Chest Gyroscope Reactor (actively spinning yellow + green rings!)
    const reactorBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.13, 0.05, 32),
      obsidianJoint
    );
    reactorBase.rotation.x = Math.PI / 2;
    reactorBase.position.set(0, 0.26, 0.23);
    torso.add(reactorBase);

    const gyroOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.095, 0.011, 10, 32),
      greenGlow
    );
    gyroOuter.position.set(0, 0.26, 0.26);
    torso.add(gyroOuter);

    const gyroInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.06, 0.009, 10, 28),
      yellowGlow
    );
    gyroInner.position.set(0, 0.26, 0.265);
    torso.add(gyroInner);

    const reactorCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.032, 0),
      whiteGlow
    );
    reactorCore.position.set(0, 0.26, 0.268);
    torso.add(reactorCore);

    // Hydraulic robotic neck with dual glowing pistons
    const neckCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.095, 0.36, 24),
      obsidianJoint
    );
    neckCol.position.set(0, 0.72, 0);
    torso.add(neckCol);

    [-0.082, 0.082].forEach((nx, i) => {
      const piston = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, 0.3, 12),
        i === 0 ? greenGlow : yellowGlow
      );
      piston.position.set(nx, 0.71, 0.02);
      piston.rotation.z = nx * -0.8;
      torso.add(piston);
    });

    [0.64, 0.73, 0.81].forEach((ny) => {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(0.092, 0.009, 10, 28),
        whiteCeramic
      );
      r.rotation.x = Math.PI / 2;
      r.position.set(0, ny, 0);
      torso.add(r);
    });

    // === SLEEK INDUSTRIAL VISOR HEAD (Zero uncanny human sphere — pure gorgeous AI robot!) ===
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.9, 0.02);
    torso.add(headPivot);

    // Ceramic sleek armored cranium helmet
    const helmetGeo = new THREE.SphereGeometry(0.35, 42, 42);
    helmetGeo.scale(0.88, 1.04, 0.98);
    const helmet = new THREE.Mesh(helmetGeo, whiteCeramic);
    helmet.position.set(0, 0.28, -0.02);
    headPivot.add(helmet);

    // Sculpted glossy obsidian face-visor inset
    const visorGeo = new THREE.SphereGeometry(
      0.328,
      36,
      36,
      -Math.PI * 0.38,
      Math.PI * 0.76,
      Math.PI * 0.28,
      Math.PI * 0.44
    );
    visorGeo.scale(0.92, 0.98, 1.06);
    const visor = new THREE.Mesh(visorGeo, visorGlass);
    visor.position.set(0, 0.25, 0.045);
    visor.rotation.y = Math.PI / 2;
    headPivot.add(visor);

    // Visor outer frame accent
    const visorFrame = new THREE.Mesh(
      new THREE.TorusGeometry(0.245, 0.01, 10, 40),
      greenGlow
    );
    visorFrame.scale.set(1.06, 0.72, 1);
    visorFrame.position.set(0, 0.275, 0.27);
    headPivot.add(visorFrame);

    // Chin jaw guard
    const jawGuard = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.14, 0.22),
      obsidianJoint
    );
    jawGuard.position.set(0, 0.04, 0.15);
    headPivot.add(jawGuard);

    const chinLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.012, 0.01),
      yellowGlow
    );
    chinLight.position.set(0, 0.015, 0.262);
    headPivot.add(chinLight);

    // === ANIMATED DIGITAL EYES INSIDE VISOR (Follow cursor left/right/up/down!) ===
    const createDigitalEye = (x: number, mat: THREE.Material) => {
      const eyeHolder = new THREE.Group();
      eyeHolder.position.set(x, 0.285, 0.335);

      // Luminous rounded eye capsule + precision reticle ring
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 22, 22),
        mat
      );
      core.scale.set(1.15, 0.72, 0.36);
      eyeHolder.add(core);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.064, 0.005, 8, 28),
        whiteGlow
      );
      ring.scale.set(1.15, 0.85, 1);
      eyeHolder.add(ring);

      headPivot.add(eyeHolder);
      return eyeHolder;
    };

    const leftEye = createDigitalEye(-0.112, yellowGlow);
    const rightEye = createDigitalEye(0.112, greenGlow);

    // Rotating Cybernetic Ear-Turbine Servo Housings (left & right!)
    const earRotors: THREE.Mesh[] = [];
    [-1, 1].forEach((side) => {
      const pod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.08, 28),
        obsidianJoint
      );
      pod.rotation.z = Math.PI / 2;
      pod.position.set(side * 0.315, 0.28, -0.01);
      headPivot.add(pod);

      const rotor = new THREE.Mesh(
        new THREE.TorusGeometry(0.095, 0.013, 10, 24, Math.PI * 1.4),
        side === -1 ? yellowGlow : greenGlow
      );
      rotor.rotation.y = Math.PI / 2;
      rotor.position.set(side * 0.36, 0.28, -0.01);
      headPivot.add(rotor);
      earRotors.push(rotor);

      // Sleek antenna fin curving upward like cyber-cat/mecha profile
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, 0.24, 0.075),
        whiteCeramic
      );
      fin.position.set(side * 0.295, 0.44, -0.06);
      fin.rotation.set(-0.22, 0, side * -0.25);
      headPivot.add(fin);

      const finTip = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.055, 0.018),
        side === -1 ? greenGlow : yellowGlow
      );
      finTip.position.set(side * 0.32, 0.54, -0.085);
      finTip.rotation.set(-0.22, 0, side * -0.25);
      headPivot.add(finTip);
    });

    // Sweeping Robotic Fiber-Optic Hair Cables (12 sculpted glowing cables!)
    const cables: THREE.Mesh[] = [];
    const hairRoot = new THREE.Group();
    headPivot.add(hairRoot);
    for (let i = 0; i < 12; i++) {
      const t = (i / 11) * 2 - 1;
      const sx = t * 0.28;
      const sz = -0.14 - (1 - Math.abs(t)) * 0.16;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.72, 0.54 - Math.abs(t) * 0.1, sz + 0.06),
        new THREE.Vector3(sx * 1.15, 0.18, sz - 0.12),
        new THREE.Vector3(sx * 1.42, -0.34 - Math.abs(t) * 0.14, sz - 0.3),
        new THREE.Vector3(sx * 1.54, -0.82 - (i % 3) * 0.16, sz - 0.4),
      ]);
      const mat =
        i % 4 === 0 ? yellowGlow : i % 4 === 2 ? greenGlow : obsidianJoint;
      const r = mat === obsidianJoint ? 0.026 : 0.0085;
      const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, r, 8, false), mat);
      hairRoot.add(cable);
      cables.push(cable);
    }

    // Orbiting telemetry halo around robot head
    const headHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.006, 8, 64),
      yellowGlow
    );
    headHalo.position.set(0, 0.28, -0.16);
    headHalo.rotation.set(0.35, -0.18, 0);
    headPivot.add(headHalo);

    // === ARTICULATED WORKING ROBOTIC ARMS & 5-FINGER HANDS ===
    const buildArm = (side: -1 | 1) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.43, 0.42, 0);
      torso.add(shoulder);

      const pauldron = new THREE.Mesh(
        new THREE.SphereGeometry(0.118, 22, 22),
        whiteCeramic
      );
      pauldron.scale.set(1.08, 0.9, 0.95);
      shoulder.add(pauldron);

      const pRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.092, 0.01, 8, 24),
        side === -1 ? greenGlow : yellowGlow
      );
      pRing.rotation.y = Math.PI / 2;
      pRing.position.set(side * 0.085, 0, 0);
      shoulder.add(pRing);

      const upper = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.056, 0.56, 18),
        obsidianJoint
      );
      upper.position.set(side * 0.02, -0.28, 0);
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.set(side * 0.02, -0.56, 0);
      shoulder.add(elbow);

      const elbowJoint = new THREE.Mesh(
        new THREE.CylinderGeometry(0.054, 0.054, 0.09, 18),
        side === -1 ? yellowGlow : greenGlow
      );
      elbowJoint.rotation.z = Math.PI / 2;
      elbow.add(elbowJoint);

      const fore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.058, 0.044, 0.52, 18),
        whiteCeramic
      );
      fore.position.set(0, -0.26, 0);
      elbow.add(fore);

      const wrist = new THREE.Group();
      wrist.position.set(0, -0.52, 0);
      elbow.add(wrist);

      const palm = new THREE.Mesh(
        new THREE.BoxGeometry(0.088, 0.098, 0.036),
        obsidianJoint
      );
      palm.position.set(0, -0.055, 0);
      wrist.add(palm);

      // 4 sleek articulated metallic fingers + thumb
      [-0.031, -0.01, 0.01, 0.031].forEach((fx, fi) => {
        const len = fi === 1 || fi === 2 ? 0.092 : 0.075;
        const f = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.007, len, 10),
          fi === 1 ? yellowGlow : whiteCeramic
        );
        f.position.set(fx, -0.105 - len / 2, 0);
        wrist.add(f);
      });

      const thumb = new THREE.Mesh(
        new THREE.CylinderGeometry(0.009, 0.0075, 0.068, 10),
        whiteCeramic
      );
      thumb.position.set(side * -0.055, -0.068, 0.01);
      thumb.rotation.z = side * 0.6;
      wrist.add(thumb);

      return { shoulder, elbow, wrist };
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    // === HOLOGRAPHIC WORKING TERMINAL (appears when working during Skills / Projects!) ===
    const holoGroup = new THREE.Group();
    holoGroup.position.set(0.32, 0.14, 0.92);
    holoGroup.rotation.y = -0.35;
    torso.add(holoGroup);

    const holoScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.42), holoMat);
    holoGroup.add(holoScreen);

    const holoBorder = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.248, 32),
      yellowGlow
    );
    holoBorder.position.z = 0.01;
    holoGroup.add(holoBorder);

    const holoScan = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.016),
      greenGlow
    );
    holoScan.position.z = 0.012;
    holoGroup.add(holoScan);

    // === ROBOTIC LEGS WITH GLOWING HOVER SKATES ===
    const buildLeg = (side: -1 | 1) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.175, -0.56, 0);
      torso.add(hip);

      const thigh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.112, 0.082, 0.78, 20),
        whiteCeramic
      );
      thigh.position.set(0, -0.39, 0);
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.set(0, -0.78, 0);
      hip.add(knee);

      const kneeCap = new THREE.Mesh(
        new THREE.TorusGeometry(0.074, 0.012, 10, 24),
        side === -1 ? greenGlow : yellowGlow
      );
      kneeCap.position.set(0, 0, 0.032);
      knee.add(kneeCap);

      const shin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.078, 0.056, 0.78, 20),
        obsidianJoint
      );
      shin.position.set(0, -0.39, 0);
      knee.add(shin);

      const boot = new THREE.Mesh(
        new THREE.BoxGeometry(0.135, 0.14, 0.34),
        whiteCeramic
      );
      boot.position.set(0, -0.82, 0.09);
      knee.add(boot);

      const skateBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, 0.036, 0.44),
        side === -1 ? greenGlow : yellowGlow
      );
      skateBlade.position.set(0, -0.92, 0.1);
      knee.add(skateBlade);

      return { hip, knee };
    };

    const leftLeg = buildLeg(-1);
    const rightLeg = buildLeg(1);

    // Floating Yellow / Green / White digital particles
    const pCount = 130;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const colors = [
      new THREE.Color(0xe8ff3b),
      new THREE.Color(0x10e88a),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 12;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.2;
      const c = colors[i % colors.length];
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
        size: 0.036,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // === INTERACTION LOOP ===
    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let scrollP = 0;
    let lastY = window.scrollY;
    let scrollVel = 0;
    let t = 0;
    let stride = 0;
    let nextBlink = 2.4;
    let blink = 0;
    let rafId = 0;

    const camPos = new THREE.Vector3(-0.55, 1.16, 2.35);
    const camLook = new THREE.Vector3(-0.26, 1.14, 0);
    const wantPos = new THREE.Vector3(-0.55, 1.16, 2.35);
    const wantLook = new THREE.Vector3(-0.26, 1.14, 0);

    const onMouse = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const y = window.scrollY;
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollP = THREE.MathUtils.clamp(y / maxS, 0, 1);
      scrollVel = THREE.MathUtils.clamp(scrollVel + (y - lastY) * 0.015, -2.2, 2.2);
      lastY = y;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      t += 0.016;
      scrollVel *= 0.9;
      const speed = Math.abs(scrollVel);
      const mobile = window.innerWidth < 1024;

      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.09);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.09);

      // Digital eye blink
      if (t > nextBlink) {
        blink = 1;
        nextBlink = t + 2.8 + Math.random() * 2.6;
      }
      blink = Math.max(0, blink - 0.16);
      const openY = 1 - Math.sin(blink * Math.PI) * 0.92;
      leftEye.scale.y = openY;
      rightEye.scale.y = openY;

      // === SCROLL STAGES (Face close-up on right -> Upper body -> Working Hand -> Full Body Skate -> Terminal) ===
      let raiseWork = 0;
      let holoVisible = 0;
      let skateAmt = 0;
      let bodyYaw = -0.18;

      if (scrollP < 0.14) {
        // HERO: Sharp close-up of her glowing robotic VISOR FACE framed on right side!
        wantPos.set(mobile ? 0 : -0.68, 1.18, mobile ? 2.65 : 2.15);
        wantLook.set(mobile ? 0 : -0.34, 1.14, 0.05);
        bodyYaw = mobile ? 0 : -0.18;
      } else if (scrollP < 0.32) {
        // ABOUT: Pulls back to reveal neck pistons & spinning chest gyro reactor
        const u = (scrollP - 0.14) / 0.18;
        wantPos.set(
          mobile ? 0 : THREE.MathUtils.lerp(-0.68, -1.25, u),
          THREE.MathUtils.lerp(1.18, 0.72, u),
          THREE.MathUtils.lerp(mobile ? 2.65 : 2.15, mobile ? 3.6 : 3.25, u)
        );
        wantLook.set(
          mobile ? 0 : THREE.MathUtils.lerp(-0.34, -0.58, u),
          THREE.MathUtils.lerp(1.14, 0.62, u),
          0
        );
        bodyYaw = -0.24;
      } else if (scrollP < 0.56) {
        // SKILLS: Reveals articulated HAND & live glowing holographic scanner!
        const u = (scrollP - 0.32) / 0.24;
        wantPos.set(mobile ? 0 : -1.4, 0.45, mobile ? 4.4 : 3.85);
        wantLook.set(mobile ? 0 : -0.65, 0.38, 0);
        raiseWork = 1;
        holoVisible = Math.sin(u * Math.PI * 0.8 + 0.2);
        bodyYaw = -0.32;
      } else if (scrollP < 0.82) {
        // EXPERIENCE & PROJECTS: Full-body cyber-skate gliding beside the portfolio!
        const u = (scrollP - 0.56) / 0.26;
        wantPos.set(mobile ? 0 : -1.85, 0.12, mobile ? 6.6 : 5.45);
        wantLook.set(mobile ? 0 : -0.82, -0.12, 0);
        skateAmt = 1;
        holoVisible = 0.85;
        raiseWork = 0.65;
        bodyYaw = -0.3 + Math.sin(u * Math.PI * 2) * 0.22;
      } else {
        // CONTACT: Smooth pull-in upper-body robot actively working & looking back
        wantPos.set(mobile ? 0 : -1.25, 0.78, mobile ? 3.4 : 2.95);
        wantLook.set(mobile ? 0 : -0.55, 0.78, 0);
        raiseWork = 0.4;
        holoVisible = 0.5;
        bodyYaw = -0.22;
      }

      camPos.lerp(wantPos, 0.065);
      camLook.lerp(wantLook, 0.065);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // Continuous working robotics motion!
      gyroOuter.rotation.z += 0.025 + speed * 0.05;
      gyroInner.rotation.z -= 0.04 + speed * 0.06;
      reactorCore.rotation.y += 0.03;
      earRotors[0].rotation.x += 0.035;
      earRotors[1].rotation.x -= 0.035;
      headHalo.rotation.z += 0.012 + speed * 0.02;

      root.position.y = Math.sin(t * 1.6) * 0.035;
      torso.rotation.y = THREE.MathUtils.lerp(torso.rotation.y, bodyYaw + mouse.x * 0.1, 0.07);
      torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, skateAmt * Math.min(0.24, speed * 0.22), 0.08);

      // Cursor tracking for visor head & digital eyes!
      if (!prefersReduced) {
        headPivot.rotation.y = THREE.MathUtils.clamp(mouse.x * 0.52 - torso.rotation.y * 0.25, -0.62, 0.62);
        headPivot.rotation.x = THREE.MathUtils.clamp(-mouse.y * 0.34, -0.38, 0.32);
        headPivot.rotation.z = THREE.MathUtils.clamp(-mouse.x * 0.08, -0.12, 0.12);

        const ex = THREE.MathUtils.clamp(mouse.x * 0.028, -0.032, 0.032);
        const ey = THREE.MathUtils.clamp(mouse.y * 0.018, -0.022, 0.022);
        leftEye.position.set(-0.112 + ex, 0.285 + ey, 0.335);
        rightEye.position.set(0.112 + ex, 0.285 + ey, 0.335);

        // Articulated working hand & holographic terminal interaction
        rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(
          rightArm.shoulder.rotation.x,
          -0.25 - raiseWork * 0.95 + Math.sin(t * 2.8) * 0.06 * raiseWork,
          0.08
        );
        rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(rightArm.shoulder.rotation.z, -0.14 - raiseWork * 0.2, 0.08);
        rightArm.elbow.rotation.x = THREE.MathUtils.lerp(
          rightArm.elbow.rotation.x,
          -0.2 - raiseWork * 0.68 + Math.cos(t * 3.4) * 0.08 * raiseWork,
          0.08
        );
        rightArm.wrist.rotation.z = Math.sin(t * 2.4) * 0.12 * raiseWork;

        leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(
          leftArm.shoulder.rotation.x,
          skateAmt > 0.2 ? Math.sin(stride + Math.PI) * 0.42 : -raiseWork * 0.55,
          0.08
        );
        leftArm.elbow.rotation.x = THREE.MathUtils.lerp(leftArm.elbow.rotation.x, -0.24 - raiseWork * 0.45, 0.08);

        // Hologram scanner pulse
        holoGroup.visible = holoVisible > 0.05;
        holoGroup.scale.setScalar(THREE.MathUtils.lerp(holoGroup.scale.x, Math.max(0.01, holoVisible), 0.08));
        holoBorder.rotation.z += 0.02;
        holoScan.position.y = Math.sin(t * 2.6) * 0.16;

        // Cyber-skate stride
        stride += skateAmt > 0.2 ? 0.048 + speed * 0.14 : 0.01;
        const amp = skateAmt * THREE.MathUtils.clamp(0.24 + speed * 0.42, 0.24, 0.72);
        leftLeg.hip.rotation.x = Math.sin(stride) * amp;
        rightLeg.hip.rotation.x = Math.sin(stride + Math.PI) * amp;
        leftLeg.knee.rotation.x = Math.max(0, -Math.sin(stride) * amp * 0.85);
        rightLeg.knee.rotation.x = Math.max(0, -Math.sin(stride + Math.PI) * amp * 0.85);

        cables.forEach((c, i) => {
          c.rotation.z = Math.sin(t * 2.0 + i * 0.45) * (0.03 + speed * 0.05);
        });
        particles.rotation.y += 0.0008 + speed * 0.003;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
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
