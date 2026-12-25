"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface CyberGirl3DProps {
  /** Whether the preview drawer is open (subtly dims the scene) */
  dimmed?: boolean;
}

/**
 * Real-time WebGL 3D interactive cybernetic female character powered by Three.js.
 * - Centered prominently in the Hero facing the visitor
 * - Smooth eye + head cursor tracking (left / right / up / down)
 * - Scroll-choreographed S-curve gliding, running stride & glowing skate blades
 * - Bold red (#FF2E43), blue (#3B82F6), and green (#00E59B) rim & emissive lighting
 */
export function CyberGirl3D({ dimmed = false }: CyberGirl3DProps) {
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
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.35, 6.2);

    // === CINEMATIC TRI-COLOR STUDIO LIGHTING (RED / BLUE / GREEN + KEY) ===
    const ambient = new THREE.AmbientLight(0xffffff, 0.32);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf6f7ff, 1.5);
    keyLight.position.set(1.5, 4.2, 5.2);
    scene.add(keyLight);

    const redRim = new THREE.PointLight(0xff2e43, 18, 16, 1.6);
    redRim.position.set(-3.4, 2.2, 1.6);
    scene.add(redRim);

    const blueRim = new THREE.PointLight(0x3b82f6, 18, 16, 1.6);
    blueRim.position.set(3.4, 1.8, 1.8);
    scene.add(blueRim);

    const greenBounce = new THREE.PointLight(0x00e59b, 11, 14, 1.7);
    greenBounce.position.set(0, -2.5, 2.2);
    scene.add(greenBounce);

    // === SHARED PHYSICALLY-BASED MATERIALS ===
    const skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6d4cc,
      roughness: 0.38,
      metalness: 0.08,
      clearcoat: 0.25,
      clearcoatRoughness: 0.4,
    });

    const armorMat = new THREE.MeshPhysicalMaterial({
      color: 0x111216,
      roughness: 0.24,
      metalness: 0.78,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
    });

    const hairMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0c12,
      roughness: 0.3,
      metalness: 0.55,
      clearcoat: 0.7,
      clearcoatRoughness: 0.22,
    });

    const emissiveRed = new THREE.MeshStandardMaterial({
      color: 0xff2e43,
      emissive: 0xff2e43,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });

    const emissiveBlue = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x3b82f6,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });

    const emissiveGreen = new THREE.MeshStandardMaterial({
      color: 0x00e59b,
      emissive: 0x00e59b,
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });

    const lipMat = new THREE.MeshPhysicalMaterial({
      color: 0x9e3242,
      roughness: 0.25,
      clearcoat: 0.8,
    });

    const scleraMat = new THREE.MeshStandardMaterial({
      color: 0xf0f4ff,
      roughness: 0.15,
    });

    const pupilMat = new THREE.MeshStandardMaterial({
      color: 0x04070d,
      emissive: 0x3b82f6,
      emissiveIntensity: 1.9,
      roughness: 0.08,
    });

    // === CHARACTER RIG ===
    const root = new THREE.Group();
    scene.add(root);

    const body = new THREE.Group();
    root.add(body);

    // Sculpted Torso using smooth LatheGeometry silhouette
    const torsoPoints = [
      new THREE.Vector2(0.01, -0.58),
      new THREE.Vector2(0.32, -0.52), // hips
      new THREE.Vector2(0.31, -0.34),
      new THREE.Vector2(0.21, -0.1), // tapered waist
      new THREE.Vector2(0.24, 0.14),
      new THREE.Vector2(0.33, 0.34), // chest / upper ribcage
      new THREE.Vector2(0.36, 0.48), // shoulders
      new THREE.Vector2(0.22, 0.56),
      new THREE.Vector2(0.12, 0.62), // neck base
      new THREE.Vector2(0.01, 0.63),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPoints, 32);
    torsoGeo.scale(1.02, 1.0, 0.72);
    const torsoMesh = new THREE.Mesh(torsoGeo, armorMat);
    body.add(torsoMesh);

    // Chest reactor core (tri-color concentric glowing rings)
    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.012, 12, 32),
      emissiveBlue
    );
    coreRing.position.set(0, 0.24, 0.25);
    body.add(coreRing);

    const coreInner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.045, 0),
      emissiveRed
    );
    coreInner.position.set(0, 0.24, 0.26);
    body.add(coreInner);

    // Waist & collarbone cybernetic trim rings
    const waistRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.011, 10, 36),
      emissiveGreen
    );
    waistRing.rotation.x = Math.PI / 2;
    waistRing.scale.set(1.02, 0.72, 1);
    waistRing.position.set(0, -0.1, 0);
    body.add(waistRing);

    // Neck with glowing conduit stripes
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.11, 0.32, 20),
      skinMat
    );
    neck.position.set(0, 0.72, 0.01);
    body.add(neck);

    const choker = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.014, 10, 28),
      armorMat
    );
    choker.rotation.x = Math.PI / 2;
    choker.position.set(0, 0.66, 0.01);
    body.add(choker);

    const chokerGlow = new THREE.Mesh(
      new THREE.TorusGeometry(0.105, 0.006, 8, 28),
      emissiveRed
    );
    chokerGlow.rotation.x = Math.PI / 2;
    chokerGlow.position.set(0, 0.66, 0.01);
    body.add(chokerGlow);

    // === HEAD (Cursor-tracking gaze!) ===
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.88, 0.02);
    body.add(headPivot);

    const skullGeo = new THREE.SphereGeometry(0.35, 36, 36);
    skullGeo.scale(0.86, 1.06, 0.94);
    const skull = new THREE.Mesh(skullGeo, skinMat);
    skull.position.set(0, 0.28, 0);
    headPivot.add(skull);

    // Refined chin/jaw taper
    const jawGeo = new THREE.ConeGeometry(0.24, 0.34, 24);
    jawGeo.rotateX(Math.PI);
    jawGeo.scale(0.92, 1, 0.82);
    const jaw = new THREE.Mesh(jawGeo, skinMat);
    jaw.position.set(0, 0.08, 0.06);
    headPivot.add(jaw);

    // Subtle nose ridge
    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.12, 12),
      skinMat
    );
    nose.rotation.x = Math.PI * 0.42;
    nose.position.set(0, 0.24, 0.325);
    headPivot.add(nose);

    // Subtle sculpted lips
    const lips = new THREE.Mesh(
      new THREE.TorusGeometry(0.056, 0.014, 10, 20, Math.PI),
      lipMat
    );
    lips.rotation.z = Math.PI;
    lips.position.set(0, 0.135, 0.295);
    headPivot.add(lips);

    // Eyebrows
    const browGeo = new THREE.BoxGeometry(0.115, 0.014, 0.02);
    const leftBrow = new THREE.Mesh(browGeo, hairMat);
    leftBrow.position.set(-0.118, 0.36, 0.285);
    leftBrow.rotation.z = 0.08;
    headPivot.add(leftBrow);

    const rightBrow = new THREE.Mesh(browGeo, hairMat);
    rightBrow.position.set(0.118, 0.36, 0.285);
    rightBrow.rotation.z = -0.08;
    headPivot.add(rightBrow);

    // Tracking Eyes (sclera + glowing cursor-following irises)
    const createEye = (x: number) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(x, 0.295, 0.265);

      const sclera = new THREE.Mesh(
        new THREE.SphereGeometry(0.058, 20, 20),
        scleraMat
      );
      sclera.scale.set(1.18, 0.78, 0.65);
      eyeGroup.add(sclera);

      const irisPivot = new THREE.Group();
      const iris = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 18, 18),
        pupilMat
      );
      iris.position.set(0, 0, 0.032);
      irisPivot.add(iris);

      const glint = new THREE.Mesh(
        new THREE.SphereGeometry(0.01, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      glint.position.set(0.012, 0.012, 0.058);
      irisPivot.add(glint);

      eyeGroup.add(irisPivot);
      headPivot.add(eyeGroup);
      return { eyeGroup, irisPivot };
    };

    const leftEye = createEye(-0.115);
    const rightEye = createEye(0.115);

    // Cybernetic glowing cheek circuitry lines
    const cheekLineL = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, 0.008, 0.01),
      emissiveRed
    );
    cheekLineL.position.set(-0.2, 0.19, 0.22);
    cheekLineL.rotation.set(0, -0.55, 0.22);
    headPivot.add(cheekLineL);

    const cheekLineR = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, 0.008, 0.01),
      emissiveGreen
    );
    cheekLineR.position.set(0.2, 0.19, 0.22);
    cheekLineR.rotation.set(0, 0.55, -0.22);
    headPivot.add(cheekLineR);

    // Cybernetic temple earpieces (left Red, right Blue)
    const earL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.055, 24),
      armorMat
    );
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.315, 0.27, 0.0);
    headPivot.add(earL);

    const earGlowL = new THREE.Mesh(
      new THREE.TorusGeometry(0.078, 0.012, 10, 28),
      emissiveRed
    );
    earGlowL.rotation.y = Math.PI / 2;
    earGlowL.position.set(-0.345, 0.27, 0.0);
    headPivot.add(earGlowL);

    const earR = earL.clone();
    earR.position.set(0.315, 0.27, 0.0);
    headPivot.add(earR);

    const earGlowR = new THREE.Mesh(
      new THREE.TorusGeometry(0.078, 0.012, 10, 28),
      emissiveBlue
    );
    earGlowR.rotation.y = Math.PI / 2;
    earGlowR.position.set(0.345, 0.27, 0.0);
    headPivot.add(earGlowR);

    // Neural crown halo arc across hair
    const crownArc = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.011, 10, 36, Math.PI * 0.92),
      emissiveBlue
    );
    crownArc.position.set(0, 0.37, 0.02);
    crownArc.rotation.z = Math.PI * 0.04;
    headPivot.add(crownArc);

    // Sculpted Flowing Layered Hair Strands (TubeGeometry!)
    const hairGroup = new THREE.Group();
    headPivot.add(hairGroup);

    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.365, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat
    );
    hairCap.scale.set(0.92, 1.05, 1.02);
    hairCap.position.set(0, 0.31, -0.02);
    hairGroup.add(hairCap);

    const hairStrands: THREE.Mesh[] = [];
    for (let i = 0; i < 14; i++) {
      const t = (i / 13) * 2 - 1; // -1 to 1
      const spreadX = t * 0.34;
      const startZ = -0.06 - (1 - Math.abs(t)) * 0.22;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(spreadX * 0.85, 0.56 - Math.abs(t) * 0.14, startZ + 0.12),
        new THREE.Vector3(spreadX * 1.15, 0.18, startZ - 0.12),
        new THREE.Vector3(spreadX * 1.38, -0.34 - Math.abs(t) * 0.15, startZ - 0.32),
        new THREE.Vector3(spreadX * 1.48, -0.82 - (i % 3) * 0.16, startZ - 0.42),
      ]);
      const radius = 0.042 + (i % 2) * 0.015;
      const mat =
        i === 2 || i === 11
          ? emissiveRed
          : i === 5 || i === 8
            ? emissiveBlue
            : hairMat;
      const strandRadius = mat === hairMat ? radius : 0.008;
      const strand = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 18, strandRadius, 8, false),
        mat
      );
      hairGroup.add(strand);
      hairStrands.push(strand);
    }

    // Orbiting cyber halo ring around head
    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.006, 8, 72),
      emissiveGreen
    );
    haloRing.position.set(0, 0.28, -0.18);
    haloRing.rotation.set(0.35, -0.18, 0);
    headPivot.add(haloRing);

    // === ARTICULATED ARMS ===
    const buildArm = (side: -1 | 1) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.42, 0.42, 0);
      body.add(shoulder);

      const pauldron = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 20, 20),
        armorMat
      );
      pauldron.scale.set(1.05, 0.9, 0.95);
      shoulder.add(pauldron);

      const pauldronGlow = new THREE.Mesh(
        new THREE.TorusGeometry(0.095, 0.009, 8, 24),
        side === -1 ? emissiveRed : emissiveBlue
      );
      pauldronGlow.rotation.y = Math.PI / 2;
      pauldronGlow.position.set(side * 0.08, 0, 0);
      shoulder.add(pauldronGlow);

      const upper = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.058, 0.56, 16),
        armorMat
      );
      upper.position.set(side * 0.02, -0.28, 0);
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.set(side * 0.02, -0.56, 0);
      shoulder.add(elbow);

      const elbowJoint = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        side === -1 ? emissiveRed : emissiveGreen
      );
      elbow.add(elbowJoint);

      const fore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.056, 0.042, 0.52, 16),
        armorMat
      );
      fore.position.set(0, -0.26, 0);
      elbow.add(fore);

      const hand = new THREE.Mesh(
        new THREE.SphereGeometry(0.052, 14, 14),
        skinMat
      );
      hand.scale.set(0.85, 1.3, 0.65);
      hand.position.set(0, -0.55, 0);
      elbow.add(hand);

      return { shoulder, elbow };
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    // === ARTICULATED LEGS + GLOWING CYBER SKATES ===
    const buildLeg = (side: -1 | 1) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.175, -0.56, 0);
      body.add(hip);

      const thigh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.115, 0.082, 0.78, 18),
        armorMat
      );
      thigh.position.set(0, -0.39, 0);
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.set(0, -0.78, 0);
      hip.add(knee);

      const kneeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.072, 0.011, 8, 22),
        side === -1 ? emissiveGreen : emissiveRed
      );
      kneeRing.position.set(0, 0, 0.03);
      knee.add(kneeRing);

      const shin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.078, 0.056, 0.78, 18),
        armorMat
      );
      shin.position.set(0, -0.39, 0);
      knee.add(shin);

      // Sleek cyber boot + glowing inline skate blade thruster!
      const boot = new THREE.Mesh(
        new THREE.BoxGeometry(0.13, 0.14, 0.34),
        armorMat
      );
      boot.position.set(0, -0.82, 0.09);
      knee.add(boot);

      const skateBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, 0.042, 0.44),
        side === -1 ? emissiveGreen : emissiveBlue
      );
      skateBlade.position.set(0, -0.92, 0.1);
      knee.add(skateBlade);

      const wheelGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.032, 16);
      wheelGeo.rotateZ(Math.PI / 2);
      [-0.08, 0.04, 0.16, 0.26].forEach((wz) => {
        const w = new THREE.Mesh(
          wheelGeo,
          side === -1 ? emissiveRed : emissiveGreen
        );
        w.position.set(0, -0.93, wz);
        knee.add(w);
      });

      return { hip, knee };
    };

    const leftLeg = buildLeg(-1);
    const rightLeg = buildLeg(1);

    // === AMBIENT TRI-COLOR PARTICLE FIELD ===
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xff2e43),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x00e59b),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // === INTERACTION STATE ===
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollProg = 0;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let smoothX = 0;
    let smoothY = -0.1;
    let smoothScale = 1.05;
    let smoothBodyYaw = 0;
    let smoothBodyLean = 0;
    let stridePhase = 0;
    let rafId = 0;
    let clock = 0;
    let nextBlink = 2.8;
    let blinkAmount = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProg = THREE.MathUtils.clamp(y / maxScroll, 0, 1);
      const dy = y - lastScrollY;
      scrollVel = THREE.MathUtils.clamp(scrollVel + dy * 0.015, -2.5, 2.5);
      lastScrollY = y;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      clock += 0.016;
      scrollVel *= 0.9;
      const speed = Math.abs(scrollVel);
      const isMobile = window.innerWidth < 1024;

      // Smooth cursor spring tracking
      currentMouse.x = THREE.MathUtils.lerp(currentMouse.x, targetMouse.x, 0.09);
      currentMouse.y = THREE.MathUtils.lerp(currentMouse.y, targetMouse.y, 0.09);

      // Blink timing
      if (clock > nextBlink) {
        blinkAmount = 1;
        nextBlink = clock + 3.2 + Math.random() * 2.5;
      }
      blinkAmount = Math.max(0, blinkAmount - 0.14);
      const eyeScaleY = 1 - Math.sin(blinkAmount * Math.PI) * 0.88;
      leftEye.eyeGroup.scale.y = eyeScaleY;
      rightEye.eyeGroup.scale.y = eyeScaleY;

      // === SCROLL-CHOREOGRAPHED S-CURVE SKATE PATH ===
      let goalX = 0;
      let goalY = -0.18;
      let goalScale = isMobile ? 0.72 : 1.08;
      let goalYaw = 0;

      if (scrollProg < 0.09) {
        // Hero: Dead center looking straight at visitor & tracking cursor!
        goalX = 0;
        goalY = isMobile ? -0.12 : -0.16;
        goalScale = isMobile ? 0.78 : 1.12;
        goalYaw = 0;
      } else if (scrollProg < 0.88) {
        // Smooth S-curve skating across right & left editorial margins
        const wave = Math.sin((scrollProg - 0.09) * Math.PI * 3.6);
        goalX = isMobile ? wave * 0.5 : wave * 2.35;
        goalY = isMobile ? 0.1 : -0.12 + Math.cos(clock * 1.4) * 0.05;
        goalScale = isMobile ? 0.48 : 0.92;
        goalYaw = wave * -0.45 + (scrollVel > 0.06 ? 0.28 : scrollVel < -0.06 ? -0.28 : 0);
      } else {
        // Contact: Glides back toward right-center facing visitor
        goalX = isMobile ? 0 : 1.85;
        goalY = -0.14;
        goalScale = isMobile ? 0.55 : 0.96;
        goalYaw = -0.25;
      }

      smoothX = THREE.MathUtils.lerp(smoothX, goalX, 0.06);
      smoothY = THREE.MathUtils.lerp(smoothY, goalY, 0.06);
      smoothScale = THREE.MathUtils.lerp(smoothScale, goalScale, 0.06);
      smoothBodyYaw = THREE.MathUtils.lerp(
        smoothBodyYaw,
        goalYaw + currentMouse.x * 0.16,
        0.07
      );

      // Lean forward athletically while skating/running down page
      const desiredLean = prefersReduced ? 0 : Math.min(0.32, speed * 0.24) + (scrollProg > 0.12 ? 0.06 : 0);
      smoothBodyLean = THREE.MathUtils.lerp(smoothBodyLean, desiredLean, 0.1);

      root.position.set(smoothX, smoothY + Math.sin(clock * 1.8) * 0.055, 0);
      root.scale.setScalar(smoothScale);
      body.rotation.y = smoothBodyYaw;
      body.rotation.x = smoothBodyLean;
      body.rotation.z = THREE.MathUtils.lerp(
        body.rotation.z,
        -scrollVel * 0.06,
        0.1
      );

      // === HEAD & EYE CURSOR TRACKING (LEFT / RIGHT / UP / DOWN) ===
      if (!prefersReduced) {
        headPivot.rotation.y = THREE.MathUtils.clamp(
          currentMouse.x * 0.55 - smoothBodyYaw * 0.35,
          -0.65,
          0.65
        );
        headPivot.rotation.x = THREE.MathUtils.clamp(
          -currentMouse.y * 0.36 - smoothBodyLean * 0.45,
          -0.42,
          0.35
        );
        headPivot.rotation.z = THREE.MathUtils.clamp(
          -currentMouse.x * 0.08,
          -0.14,
          0.14
        );

        // Eyes track sharply inside sockets
        const ex = THREE.MathUtils.clamp(currentMouse.x * 0.022, -0.024, 0.024);
        const ey = THREE.MathUtils.clamp(currentMouse.y * 0.015, -0.016, 0.016);
        leftEye.irisPivot.position.set(ex, ey, 0);
        rightEye.irisPivot.position.set(ex, ey, 0);
      }

      // Dynamic pupil glow shifts across sections (blue → green → red)
      if (scrollProg < 0.35) {
        pupilMat.emissive.setHex(0x3b82f6);
      } else if (scrollProg < 0.7) {
        pupilMat.emissive.setHex(0x00e59b);
      } else {
        pupilMat.emissive.setHex(0xff2e43);
      }

      // === ATHLETIC RUN / SKATE STRIDE ===
      if (!prefersReduced) {
        const strideSpeed = scrollProg > 0.09 ? 0.045 + speed * 0.14 : 0.012;
        stridePhase += strideSpeed;
        const amp =
          scrollProg > 0.09
            ? THREE.MathUtils.clamp(0.28 + speed * 0.48, 0.28, 0.88)
            : 0.04;

        // Legs alternate in sleek skating / running motion
        leftLeg.hip.rotation.x = Math.sin(stridePhase) * amp;
        rightLeg.hip.rotation.x = Math.sin(stridePhase + Math.PI) * amp;
        leftLeg.hip.rotation.z = scrollProg > 0.09 ? Math.abs(Math.sin(stridePhase)) * 0.14 : 0;
        rightLeg.hip.rotation.z = scrollProg > 0.09 ? -Math.abs(Math.cos(stridePhase)) * 0.14 : 0;
        leftLeg.knee.rotation.x = Math.max(0, -Math.sin(stridePhase) * amp * 0.9);
        rightLeg.knee.rotation.x = Math.max(0, -Math.sin(stridePhase + Math.PI) * amp * 0.9);

        // Counter-swing arms dynamically
        leftArm.shoulder.rotation.x = Math.sin(stridePhase + Math.PI) * amp * 0.65;
        rightArm.shoulder.rotation.x = Math.sin(stridePhase) * amp * 0.65;
        leftArm.shoulder.rotation.z = 0.14 + amp * 0.15;
        rightArm.shoulder.rotation.z = -0.14 - amp * 0.15;
        leftArm.elbow.rotation.x = -0.22 - amp * 0.55;
        rightArm.elbow.rotation.x = -0.22 - amp * 0.55;

        // Hair flows dynamically with scroll & mouse breeze
        hairGroup.rotation.x = Math.min(0.45, speed * 0.22) + 0.06;
        hairGroup.rotation.y = Math.sin(clock * 1.4) * 0.06 - currentMouse.x * 0.1;
        hairStrands.forEach((s, i) => {
          s.rotation.z = Math.sin(clock * 2.2 + i * 0.45) * (0.04 + speed * 0.06);
        });

        // Halo & reactor spin
        haloRing.rotation.z += 0.008 + speed * 0.03;
        coreInner.rotation.y += 0.025 + speed * 0.05;
        particles.rotation.y += 0.0008 + speed * 0.004;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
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
