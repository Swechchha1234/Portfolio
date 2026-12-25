"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface CyberGirl3DProps {
  dimmed?: boolean;
}

/**
 * Cinematic WebGL 3D robotic female sculpture powered by Three.js.
 * Scroll Choreography:
 * - Hero (0%): Dramatic tight CLOSE-UP of her face only, centered — eyes & head track cursor smoothly.
 * - About (15–30%): Camera pulls back slightly to reveal neck servos, shoulders, and glowing collarbone seams.
 * - Skills (30–50%): Camera pulls further back & her sculpted robotic hand rises smoothly beside the stack.
 * - Experience & Projects (50–84%): Smooth dolly-out revealing torso & full silhouette gliding gracefully sideways.
 * - Contact (84–100%): Poised upper-body portrait returning gaze cleanly toward the visitor.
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
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    // Start tightly framed on her face!
    camera.position.set(0, 1.18, 2.05);

    // === LUXURY STUDIO LIGHTING (Silver-White Key + Subtle Vermilion & Cool Steel Rim) ===
    const ambient = new THREE.AmbientLight(0xd8dde8, 0.22);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf6f6fa, 1.65);
    keyLight.position.set(1.2, 2.6, 3.8);
    scene.add(keyLight);

    // Cool brushed steel rim from upper-left
    const steelRim = new THREE.PointLight(0x8fa8c8, 12, 12, 1.8);
    steelRim.position.set(-2.6, 2.2, 0.8);
    scene.add(steelRim);

    // Subtle refined vermilion rim from right-rear (matching reference glow)
    const vermilionRim = new THREE.PointLight(0xd94a38, 13, 11, 1.8);
    vermilionRim.position.set(2.5, 1.3, 0.4);
    scene.add(vermilionRim);

    // Soft under-fill to sculpt jawline & chin
    const chinFill = new THREE.PointLight(0xffffff, 3.2, 6, 2);
    chinFill.position.set(0, 0.4, 2.2);
    scene.add(chinFill);

    // === REFINED PHYSICALLY-BASED MATERIALS ===
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xe3dcd8,
      roughness: 0.28,
      metalness: 0.06,
      clearcoat: 0.55,
      clearcoatRoughness: 0.24,
    });

    const matteObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e0f12,
      roughness: 0.34,
      metalness: 0.72,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });

    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: 0x5c6472,
      roughness: 0.28,
      metalness: 0.9,
    });

    const hairMat = new THREE.MeshPhysicalMaterial({
      color: 0x090a0d,
      roughness: 0.28,
      metalness: 0.58,
      clearcoat: 0.75,
      clearcoatRoughness: 0.2,
    });

    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: 0xd94a38,
      emissive: 0xd94a38,
      emissiveIntensity: 1.9,
      roughness: 0.2,
    });

    const steelGlowMat = new THREE.MeshStandardMaterial({
      color: 0x9fc0e8,
      emissive: 0x6b93c4,
      emissiveIntensity: 1.35,
      roughness: 0.15,
    });

    const lipMat = new THREE.MeshPhysicalMaterial({
      color: 0x8f4f4b,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
    });

    const scleraMat = new THREE.MeshStandardMaterial({
      color: 0xeaeef5,
      roughness: 0.12,
      metalness: 0.05,
    });

    const irisMat = new THREE.MeshStandardMaterial({
      color: 0x162230,
      emissive: 0x769ec9,
      emissiveIntensity: 0.85,
      roughness: 0.08,
      metalness: 0.4,
    });

    // === SCULPTED ROBOTIC FIGURE ===
    const root = new THREE.Group();
    scene.add(root);

    const torsoGroup = new THREE.Group();
    root.add(torsoGroup);

    // Smooth upper torso & shoulders silhouette
    const torsoProfile = [
      new THREE.Vector2(0.01, -0.58),
      new THREE.Vector2(0.32, -0.52),
      new THREE.Vector2(0.31, -0.34),
      new THREE.Vector2(0.21, -0.08),
      new THREE.Vector2(0.24, 0.18),
      new THREE.Vector2(0.33, 0.36),
      new THREE.Vector2(0.38, 0.48),
      new THREE.Vector2(0.21, 0.56),
      new THREE.Vector2(0.115, 0.62),
      new THREE.Vector2(0.01, 0.63),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 40);
    torsoGeo.scale(1.04, 1.0, 0.72);
    const torso = new THREE.Mesh(torsoGeo, matteObsidianMat);
    torsoGroup.add(torso);

    // Subtle metallic sternum plate & single vermilion core line
    const sternum = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.24, 0.06),
      brushedSteelMat
    );
    sternum.position.set(0, 0.26, 0.22);
    torsoGroup.add(sternum);

    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.008, 12, 36),
      accentGlowMat
    );
    coreRing.position.set(0, 0.28, 0.255);
    torsoGroup.add(coreRing);

    const collarArc = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.009, 10, 40, Math.PI),
      brushedSteelMat
    );
    collarArc.rotation.x = Math.PI * 0.42;
    collarArc.rotation.z = Math.PI;
    collarArc.position.set(0, 0.5, 0.11);
    torsoGroup.add(collarArc);

    const waistTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.007, 10, 40),
      steelGlowMat
    );
    waistTrim.rotation.x = Math.PI / 2;
    waistTrim.scale.set(1.04, 0.72, 1);
    waistTrim.position.set(0, -0.08, 0);
    torsoGroup.add(waistTrim);

    // Neck with refined robotic rings
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.105, 0.34, 28),
      matteObsidianMat
    );
    neck.position.set(0, 0.72, 0.0);
    torsoGroup.add(neck);

    [0.64, 0.71, 0.78].forEach((ny, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.095 - i * 0.005, 0.007, 10, 32),
        i === 1 ? accentGlowMat : brushedSteelMat
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, ny, 0);
      torsoGroup.add(ring);
    });

    // === HEAD CLOSE-UP SCULPT ===
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.88, 0.02);
    torsoGroup.add(headPivot);

    // Porcelain smooth upper skull
    const skullGeo = new THREE.SphereGeometry(0.35, 48, 48);
    skullGeo.scale(0.84, 1.05, 0.94);
    const skull = new THREE.Mesh(skullGeo, porcelainMat);
    skull.position.set(0, 0.3, 0);
    headPivot.add(skull);

    // Sculpted refined cheek/jawline
    const jawGeo = new THREE.SphereGeometry(0.25, 36, 36);
    jawGeo.scale(0.88, 1.04, 0.88);
    const jaw = new THREE.Mesh(jawGeo, porcelainMat);
    jaw.position.set(0, 0.16, 0.08);
    headPivot.add(jaw);

    // Delicate chin point
    const chin = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 24, 24),
      porcelainMat
    );
    chin.scale.set(1.05, 0.82, 0.92);
    chin.position.set(0, 0.02, 0.215);
    headPivot.add(chin);

    // Smooth sculpted nose
    const noseBridge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.032, 0.16, 16),
      porcelainMat
    );
    noseBridge.rotation.x = 0.22;
    noseBridge.position.set(0, 0.255, 0.305);
    headPivot.add(noseBridge);

    const noseTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 18, 18),
      porcelainMat
    );
    noseTip.scale.set(1.15, 0.82, 1.05);
    noseTip.position.set(0, 0.185, 0.328);
    headPivot.add(noseTip);

    // Refined sculpted lips
    const upperLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.012, 12, 24, Math.PI),
      lipMat
    );
    upperLip.position.set(0, 0.105, 0.295);
    upperLip.scale.set(1.05, 0.45, 0.9);
    headPivot.add(upperLip);

    const lowerLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.014, 12, 24, Math.PI),
      lipMat
    );
    lowerLip.rotation.z = Math.PI;
    lowerLip.position.set(0, 0.112, 0.295);
    lowerLip.scale.set(1.0, 0.55, 0.9);
    headPivot.add(lowerLip);

    // Brows
    const browGeo = new THREE.BoxGeometry(0.115, 0.012, 0.016);
    const leftBrow = new THREE.Mesh(browGeo, hairMat);
    leftBrow.position.set(-0.118, 0.365, 0.285);
    leftBrow.rotation.z = 0.08;
    headPivot.add(leftBrow);

    const rightBrow = new THREE.Mesh(browGeo, hairMat);
    rightBrow.position.set(0.118, 0.365, 0.285);
    rightBrow.rotation.z = -0.08;
    headPivot.add(rightBrow);

    // Detailed robotic tracking eyes with upper eyelids
    const createEye = (x: number) => {
      const group = new THREE.Group();
      group.position.set(x, 0.3, 0.268);

      // Subtle dark recessed socket liner
      const socket = new THREE.Mesh(
        new THREE.TorusGeometry(0.052, 0.008, 10, 28),
        matteObsidianMat
      );
      socket.scale.set(1.22, 0.72, 0.8);
      socket.position.z = 0.018;
      group.add(socket);

      const sclera = new THREE.Mesh(
        new THREE.SphereGeometry(0.054, 24, 24),
        scleraMat
      );
      sclera.scale.set(1.2, 0.76, 0.62);
      group.add(sclera);

      const irisPivot = new THREE.Group();
      const iris = new THREE.Mesh(
        new THREE.SphereGeometry(0.029, 24, 24),
        irisMat
      );
      iris.position.set(0, 0, 0.031);
      irisPivot.add(iris);

      const pupil = new THREE.Mesh(
        new THREE.SphereGeometry(0.014, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x050608 })
      );
      pupil.position.set(0, 0, 0.052);
      irisPivot.add(pupil);

      const catchlight = new THREE.Mesh(
        new THREE.SphereGeometry(0.007, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      catchlight.position.set(0.011, 0.011, 0.058);
      irisPivot.add(catchlight);

      // Subtle optic micro-ring inside iris
      const opticRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.023, 0.0025, 8, 24),
        accentGlowMat
      );
      opticRing.position.set(0, 0, 0.05);
      irisPivot.add(opticRing);

      group.add(irisPivot);
      headPivot.add(group);
      return { group, irisPivot };
    };

    const leftEye = createEye(-0.112);
    const rightEye = createEye(0.112);

    // Fine architectural face-plate seam lines (subtle Ex Machina style)
    const cheekSeamL = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.005, 0.008),
      brushedSteelMat
    );
    cheekSeamL.position.set(-0.205, 0.21, 0.215);
    cheekSeamL.rotation.set(0, -0.58, 0.34);
    headPivot.add(cheekSeamL);

    const cheekSeamR = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.005, 0.008),
      accentGlowMat
    );
    cheekSeamR.position.set(0.205, 0.21, 0.215);
    cheekSeamR.rotation.set(0, 0.58, -0.34);
    headPivot.add(cheekSeamR);

    // Sleek temple earpiece housings (brushed steel + vermilion ring)
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.088, 0.055, 28),
        matteObsidianMat
      );
      ear.rotation.z = Math.PI / 2;
      ear.position.set(side * 0.305, 0.275, -0.01);
      headPivot.add(ear);

      const earRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.072, 0.008, 10, 32),
        side === 1 ? accentGlowMat : brushedSteelMat
      );
      earRing.rotation.y = Math.PI / 2;
      earRing.position.set(side * 0.335, 0.275, -0.01);
      headPivot.add(earRing);
    });

    // Sculpted high-fashion dark hair canopy + sweeping strands
    const hairGroup = new THREE.Group();
    headPivot.add(hairGroup);

    const crownCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.362, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat
    );
    crownCap.scale.set(0.9, 1.06, 1.02);
    crownCap.position.set(0, 0.32, -0.02);
    hairGroup.add(crownCap);

    // Hair neural seam (single understated vermilion fiber strand!)
    const neuralCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.67, 0.08),
      new THREE.Vector3(0.14, 0.58, 0.17),
      new THREE.Vector3(0.28, 0.4, 0.12),
      new THREE.Vector3(0.33, 0.28, 0.0),
    ]);
    hairGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(neuralCurve, 28, 0.0055, 8, false),
        accentGlowMat
      )
    );

    const strands: THREE.Mesh[] = [];
    for (let i = 0; i < 16; i++) {
      const t = (i / 15) * 2 - 1;
      const sx = t * 0.33;
      const sz = -0.05 - (1 - Math.abs(t)) * 0.2;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.85, 0.56 - Math.abs(t) * 0.12, sz + 0.1),
        new THREE.Vector3(sx * 1.12, 0.18, sz - 0.1),
        new THREE.Vector3(sx * 1.32, -0.32 - Math.abs(t) * 0.14, sz - 0.28),
        new THREE.Vector3(sx * 1.4, -0.78 - (i % 3) * 0.14, sz - 0.38),
      ]);
      const strand = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 18, 0.036 + (i % 2) * 0.012, 8, false),
        hairMat
      );
      hairGroup.add(strand);
      strands.push(strand);
    }

    // === ARTICULATED ARMS & DETAILED SCULPTED ROBOTIC HAND ===
    const buildArm = (side: -1 | 1) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.42, 0.42, 0);
      torsoGroup.add(shoulder);

      const pauldron = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 24, 24),
        matteObsidianMat
      );
      pauldron.scale.set(1.05, 0.9, 0.95);
      shoulder.add(pauldron);

      const upper = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.055, 0.55, 20),
        matteObsidianMat
      );
      upper.position.set(side * 0.02, -0.275, 0);
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.set(side * 0.02, -0.55, 0);
      shoulder.add(elbow);

      const elbowBall = new THREE.Mesh(
        new THREE.SphereGeometry(0.052, 18, 18),
        brushedSteelMat
      );
      elbow.add(elbowBall);

      const fore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.054, 0.04, 0.5, 20),
        matteObsidianMat
      );
      fore.position.set(0, -0.25, 0);
      elbow.add(fore);

      const wrist = new THREE.Group();
      wrist.position.set(0, -0.51, 0);
      elbow.add(wrist);

      const wristRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.04, 0.006, 8, 24),
        side === 1 ? accentGlowMat : brushedSteelMat
      );
      wristRing.rotation.x = Math.PI / 2;
      wrist.add(wristRing);

      // Sculpted palm + 5 articulated metallic fingers!
      const palm = new THREE.Mesh(
        new THREE.BoxGeometry(0.082, 0.095, 0.032),
        porcelainMat
      );
      palm.position.set(0, -0.055, 0);
      wrist.add(palm);

      [-0.03, -0.01, 0.01, 0.03].forEach((fx, fi) => {
        const len = fi === 1 || fi === 2 ? 0.095 : 0.078;
        const finger = new THREE.Mesh(
          new THREE.CylinderGeometry(0.0075, 0.0065, len, 10),
          fi === 1 ? brushedSteelMat : porcelainMat
        );
        finger.position.set(fx, -0.102 - len / 2, 0);
        wrist.add(finger);
      });

      const thumb = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0085, 0.007, 0.068, 10),
        porcelainMat
      );
      thumb.position.set(side * -0.052, -0.068, 0.01);
      thumb.rotation.z = side * 0.65;
      wrist.add(thumb);

      return { shoulder, elbow, wrist };
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    // === LEGS (revealed when camera pulls back down the page!) ===
    const buildLeg = (side: -1 | 1) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.175, -0.56, 0);
      torsoGroup.add(hip);

      const thigh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.112, 0.08, 0.76, 20),
        matteObsidianMat
      );
      thigh.position.set(0, -0.38, 0);
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.set(0, -0.76, 0);
      hip.add(knee);

      const kneeJoint = new THREE.Mesh(
        new THREE.TorusGeometry(0.068, 0.009, 10, 24),
        brushedSteelMat
      );
      kneeJoint.position.set(0, 0, 0.028);
      knee.add(kneeJoint);

      const shin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.076, 0.054, 0.76, 20),
        matteObsidianMat
      );
      shin.position.set(0, -0.38, 0);
      knee.add(shin);

      const boot = new THREE.Mesh(
        new THREE.BoxGeometry(0.125, 0.13, 0.32),
        matteObsidianMat
      );
      boot.position.set(0, -0.8, 0.08);
      knee.add(boot);

      const skateLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.016, 0.024, 0.4),
        side === 1 ? accentGlowMat : steelGlowMat
      );
      skateLine.position.set(0, -0.885, 0.09);
      knee.add(skateLine);

      return { hip, knee };
    };

    const leftLeg = buildLeg(-1);
    const rightLeg = buildLeg(1);

    // Subtle monochrome + rare vermilion atmospheric dust
    const dustCount = 90;
    const dPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dPos[i * 3] = (Math.random() - 0.5) * 10;
      dPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      dPos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.024,
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // === SCROLL & GAZE STATE ===
    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let scrollP = 0;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let clock = 0;
    let stridePhase = 0;
    let nextBlink = 2.6;
    let blink = 0;
    let rafId = 0;

    // Smooth camera dolly targets (starts at intimate face close-up!)
    const camPos = new THREE.Vector3(0, 1.18, 2.05);
    const camTarget = new THREE.Vector3(0, 1.15, 0);
    const desiredCamPos = new THREE.Vector3(0, 1.18, 2.05);
    const desiredCamTarget = new THREE.Vector3(0, 1.15, 0);

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const maxS = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollP = THREE.MathUtils.clamp(y / maxS, 0, 1);
      const dy = y - lastScrollY;
      scrollVel = THREE.MathUtils.clamp(scrollVel + dy * 0.014, -2.2, 2.2);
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
      const mobile = window.innerWidth < 1024;

      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.085);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.085);

      // Blink
      if (clock > nextBlink) {
        blink = 1;
        nextBlink = clock + 3.0 + Math.random() * 2.8;
      }
      blink = Math.max(0, blink - 0.14);
      const eyeOpen = 1 - Math.sin(blink * Math.PI) * 0.92;
      leftEye.group.scale.y = eyeOpen;
      rightEye.group.scale.y = eyeOpen;

      // === CINEMATIC SCROLL-DRIVEN CAMERA REVEAL ===
      let raiseHand = 0;
      let skateAmt = 0;
      let desiredBodyYaw = 0;

      if (scrollP < 0.14) {
        // STAGE 1: Hero — Tight, dramatic close-up of HER FACE ONLY!
        desiredCamPos.set(0, 1.19, mobile ? 2.45 : 1.98);
        desiredCamTarget.set(0, 1.14, 0.06);
        desiredBodyYaw = 0;
      } else if (scrollP < 0.34) {
        // STAGE 2: About — Smooth pullback to shoulders, neck servos & chest core
        const t = (scrollP - 0.14) / 0.2;
        desiredCamPos.set(
          mobile ? 0 : THREE.MathUtils.lerp(0, -1.15, t),
          THREE.MathUtils.lerp(1.19, 0.72, t),
          THREE.MathUtils.lerp(mobile ? 2.45 : 1.98, mobile ? 3.5 : 3.05, t)
        );
        desiredCamTarget.set(
          mobile ? 0 : THREE.MathUtils.lerp(0, -0.35, t),
          THREE.MathUtils.lerp(1.14, 0.65, t),
          0
        );
        desiredBodyYaw = THREE.MathUtils.lerp(0, 0.32, t);
      } else if (scrollP < 0.54) {
        // STAGE 3: Skills — Reveals articulated ROBOTIC HAND rising beside content!
        const t = (scrollP - 0.34) / 0.2;
        desiredCamPos.set(
          mobile ? 0 : THREE.MathUtils.lerp(-1.15, 1.1, t),
          THREE.MathUtils.lerp(0.72, 0.42, t),
          THREE.MathUtils.lerp(mobile ? 3.5 : 3.05, mobile ? 4.2 : 3.85, t)
        );
        desiredCamTarget.set(
          mobile ? 0 : THREE.MathUtils.lerp(-0.35, 0.28, t),
          THREE.MathUtils.lerp(0.65, 0.36, t),
          0
        );
        raiseHand = Math.sin(t * Math.PI);
        desiredBodyYaw = THREE.MathUtils.lerp(0.32, -0.28, t);
      } else if (scrollP < 0.84) {
        // STAGE 4: Experience & Projects — FULL BODY pullback gliding/skating smoothly!
        const t = (scrollP - 0.54) / 0.3;
        const side = Math.sin(t * Math.PI * 1.4);
        desiredCamPos.set(
          mobile ? 0 : side * 1.65,
          THREE.MathUtils.lerp(0.42, 0.05, Math.min(1, t * 1.3)),
          mobile ? 6.6 : 5.65
        );
        desiredCamTarget.set(
          mobile ? 0 : side * 0.45,
          THREE.MathUtils.lerp(0.36, -0.1, Math.min(1, t * 1.3)),
          0
        );
        skateAmt = 1;
        desiredBodyYaw = side * 0.38;
      } else {
        // STAGE 5: Contact — Returns gracefully toward serene upper-body portrait
        const t = (scrollP - 0.84) / 0.16;
        desiredCamPos.set(
          mobile ? 0 : THREE.MathUtils.lerp(1.2, -1.1, t),
          THREE.MathUtils.lerp(0.1, 0.88, t),
          THREE.MathUtils.lerp(mobile ? 6.2 : 5.3, mobile ? 3.0 : 2.65, t)
        );
        desiredCamTarget.set(
          mobile ? 0 : THREE.MathUtils.lerp(0.3, -0.25, t),
          THREE.MathUtils.lerp(-0.05, 0.88, t),
          0
        );
        desiredBodyYaw = THREE.MathUtils.lerp(-0.25, 0.18, t);
      }

      camPos.lerp(desiredCamPos, 0.065);
      camTarget.lerp(desiredCamTarget, 0.065);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);

      // Breathing & subtle torso sway
      root.position.y = Math.sin(clock * 1.4) * 0.025;
      torsoGroup.rotation.y = THREE.MathUtils.lerp(
        torsoGroup.rotation.y,
        desiredBodyYaw + mouse.x * 0.08,
        0.06
      );
      torsoGroup.rotation.x = THREE.MathUtils.lerp(
        torsoGroup.rotation.x,
        skateAmt * Math.min(0.24, speed * 0.2),
        0.08
      );

      // === HEAD & EYE GAZE TRACKING ===
      if (!prefersReduced) {
        headPivot.rotation.y = THREE.MathUtils.clamp(
          mouse.x * 0.48 - torsoGroup.rotation.y * 0.3,
          -0.58,
          0.58
        );
        headPivot.rotation.x = THREE.MathUtils.clamp(
          -mouse.y * 0.32,
          -0.36,
          0.32
        );
        headPivot.rotation.z = THREE.MathUtils.clamp(-mouse.x * 0.07, -0.1, 0.1);

        const ex = THREE.MathUtils.clamp(mouse.x * 0.02, -0.022, 0.022);
        const ey = THREE.MathUtils.clamp(mouse.y * 0.013, -0.014, 0.014);
        leftEye.irisPivot.position.set(ex, ey, 0);
        rightEye.irisPivot.position.set(ex, ey, 0);

        // Articulated hand presentation gesture in Skills stage!
        rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(
          rightArm.shoulder.rotation.x,
          raiseHand * -1.12,
          0.08
        );
        rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(
          rightArm.shoulder.rotation.z,
          -0.12 - raiseHand * 0.28,
          0.08
        );
        rightArm.elbow.rotation.x = THREE.MathUtils.lerp(
          rightArm.elbow.rotation.x,
          -0.18 - raiseHand * 0.65,
          0.08
        );
        rightArm.wrist.rotation.z = THREE.MathUtils.lerp(
          rightArm.wrist.rotation.z,
          raiseHand * Math.sin(clock * 2.2) * 0.18,
          0.08
        );

        // Full-body skating glide stride during Experience & Projects
        stridePhase += skateAmt > 0.2 ? 0.045 + speed * 0.12 : 0.01;
        const amp = skateAmt * THREE.MathUtils.clamp(0.22 + speed * 0.4, 0.22, 0.72);
        leftLeg.hip.rotation.x = Math.sin(stridePhase) * amp;
        rightLeg.hip.rotation.x = Math.sin(stridePhase + Math.PI) * amp;
        leftLeg.knee.rotation.x = Math.max(0, -Math.sin(stridePhase) * amp * 0.85);
        rightLeg.knee.rotation.x = Math.max(0, -Math.sin(stridePhase + Math.PI) * amp * 0.85);

        leftArm.shoulder.rotation.x = Math.sin(stridePhase + Math.PI) * amp * 0.5;
        leftArm.elbow.rotation.x = -0.18 - amp * 0.35;

        // Hair micro-drift
        strands.forEach((s, i) => {
          s.rotation.z = Math.sin(clock * 1.8 + i * 0.42) * (0.025 + speed * 0.045);
        });
        hairGroup.rotation.x = Math.min(0.26, speed * 0.16);
        dust.rotation.y += 0.0005;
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
