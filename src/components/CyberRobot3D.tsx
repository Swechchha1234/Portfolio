"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface CyberRobot3DProps {
  activeSection: SectionId;
  dimmed?: boolean;
}

/**
 * Software Developer Girl 3D Head & Face Bust (`Michelle.glb`):
 * - Real sculpted human face framed cleanly (clipped neatly below collarbone)
 * - Attached procedural developer accessories scaled dynamically to her actual `Head` -> `HeadTop_End` bone height:
 *   1. Sleek minimalist dark titanium glasses with subtle anti-reflective lenses
 *   2. Modern matte-obsidian studio over-ear headphones with subtle yellow/green LED rings
 * - Responsive cursor tracking: rotates both the bust AND `mixamorig:Neck` / `mixamorig:Head` bones
 *   smoothly so her face clearly follows your cursor left, right, up, and down!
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
    renderer.localClippingEnabled = true;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      30,
      window.innerWidth / window.innerHeight,
      0.05,
      50
    );
    camera.position.set(0, 1.6, 1.0);

    // === CLEAN YELLOW / GREEN / WHITE STUDIO LIGHTING ===
    scene.add(new THREE.AmbientLight(0xf3f7f4, 0.62));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(1.5, 2.5, 3.0);
    scene.add(keyLight);

    const yellowRim = new THREE.PointLight(0xe8ff3b, 6.8, 6, 1.6);
    yellowRim.position.set(1.0, 1.9, 0.5);
    scene.add(yellowRim);

    const greenRim = new THREE.PointLight(0x10e88a, 6.8, 6, 1.6);
    greenRim.position.set(-1.0, 1.75, 0.55);
    scene.add(greenRim);

    // Subtle rotating optic rings behind her head
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.0028, 10, 72),
      new THREE.MeshBasicMaterial({
        color: 0xe8ff3b,
        transparent: true,
        opacity: 0.45,
      })
    );
    scene.add(halo);

    const haloInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.3, 0.002, 8, 72),
      new THREE.MeshBasicMaterial({
        color: 0x10e88a,
        transparent: true,
        opacity: 0.3,
      })
    );
    scene.add(haloInner);

    // Subtle floating code-bracket sprite marks (clean developer vibe!)
    const makeCodeSprite = (label: string, color: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.font = "700 32px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = color;
        ctx.fillText(label, 64, 32);
      }
      const tex = new THREE.CanvasTexture(canvas);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(0.11, 0.055, 1);
      return sprite;
    };

    const codeA = makeCodeSprite("</>", "#E8FF3B");
    const codeB = makeCodeSprite("{ }", "#10E88A");
    const codeC = makeCodeSprite("AI", "#FFFFFF");
    scene.add(codeA, codeB, codeC);

    // Ambient micro-sparks
    const pCount = 55;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const cols = [
      new THREE.Color(0xe8ff3b),
      new THREE.Color(0x10e88a),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 3.0;
      pPos[i * 3 + 1] = 1.15 + Math.random() * 1.1;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 1.6 - 0.3;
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
        size: 0.012,
        vertexColors: true,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // === HELPER: DEVELOPER GLASSES & OVER-EAR HEADPHONES ===
    const buildDeveloperAccessories = (unit: number) => {
      const acc = new THREE.Group();

      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x0d1210,
        roughness: 0.22,
        metalness: 0.85,
      });

      const lensMat = new THREE.MeshPhysicalMaterial({
        color: 0xdfffea,
        transparent: true,
        opacity: 0.22,
        roughness: 0.04,
        metalness: 0.15,
        clearcoat: 1.0,
      });

      const yellowLed = new THREE.MeshStandardMaterial({
        color: 0xe8ff3b,
        emissive: 0xe8ff3b,
        emissiveIntensity: 1.8,
      });

      const greenLed = new THREE.MeshStandardMaterial({
        color: 0x10e88a,
        emissive: 0x10e88a,
        emissiveIntensity: 1.8,
      });

      // 1) Minimalist developer glasses right across eye level
      const glasses = new THREE.Group();
      glasses.position.set(0, unit * 0.44, unit * 0.49);

      const eyeSpan = unit * 0.185;
      const lensR = unit * 0.125;

      [-1, 1].forEach((side) => {
        const rim = new THREE.Mesh(
          new THREE.TorusGeometry(lensR, unit * 0.012, 10, 32),
          frameMat
        );
        rim.scale.set(1.12, 0.84, 1);
        rim.position.set(side * eyeSpan, 0, 0);
        glasses.add(rim);

        const glass = new THREE.Mesh(
          new THREE.CircleGeometry(lensR * 0.96, 28),
          lensMat
        );
        glass.scale.set(1.12, 0.84, 1);
        glass.position.set(side * eyeSpan, 0, -unit * 0.004);
        glasses.add(glass);

        // Temple arms going cleanly back over ears
        const arm = new THREE.Mesh(
          new THREE.BoxGeometry(unit * 0.014, unit * 0.016, unit * 0.48),
          frameMat
        );
        arm.position.set(side * (eyeSpan + lensR * 1.08), unit * 0.012, -unit * 0.24);
        glasses.add(arm);
      });

      // Nose bridge bar
      const bridge = new THREE.Mesh(
        new THREE.BoxGeometry(eyeSpan * 0.92, unit * 0.015, unit * 0.015),
        frameMat
      );
      bridge.position.set(0, unit * 0.016, unit * 0.006);
      glasses.add(bridge);

      acc.add(glasses);

      // 2) Modern studio over-ear developer headphones
      const phones = new THREE.Group();
      phones.position.set(0, unit * 0.5, -unit * 0.02);

      const band = new THREE.Mesh(
        new THREE.TorusGeometry(unit * 0.46, unit * 0.032, 14, 48, Math.PI),
        frameMat
      );
      band.position.set(0, unit * 0.02, 0);
      band.scale.set(1.0, 1.12, 1.0);
      phones.add(band);

      [-1, 1].forEach((side) => {
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(unit * 0.165, unit * 0.175, unit * 0.11, 28),
          frameMat
        );
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * unit * 0.45, -unit * 0.04, 0);
        phones.add(cup);

        // Subtle glowing yellow/green developer accent ring on outer earcups
        const led = new THREE.Mesh(
          new THREE.TorusGeometry(unit * 0.125, unit * 0.011, 10, 32),
          side === -1 ? greenLed : yellowLed
        );
        led.rotation.y = Math.PI / 2;
        led.position.set(side * unit * 0.51, -unit * 0.04, 0);
        phones.add(led);
      });

      acc.add(phones);

      return acc;
    };

    // === LOAD REAL HUMAN FEMALE HEAD & FACE ===
    // Wrap the model in a pivot centered directly on her head so rotation is 100% crisp left/right/up/down!
    const bustPivot = new THREE.Group();
    scene.add(bustPivot);

    let headBone: THREE.Object3D | null = null;
    let neckBone: THREE.Object3D | null = null;
    let headCenter = new THREE.Vector3(0, 1.56, 0);
    let headBaseQuat = new THREE.Quaternion();
    let neckBaseQuat = new THREE.Quaternion();

    const bustClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.32);

    const loader = new GLTFLoader();
    loader.load(
      "/character/human-head.glb",
      (gltf) => {
        const modelRoot = gltf.scene;
        bustPivot.add(modelRoot);
        modelRoot.updateMatrixWorld(true);

        let headTopBone: THREE.Object3D | null = null;

        modelRoot.traverse((obj) => {
          if (obj.name === "mixamorig:Head") {
            headBone = obj;
            headBaseQuat.copy(obj.quaternion);
          } else if (obj.name === "mixamorig:HeadTop_End") {
            headTopBone = obj;
          } else if (obj.name === "mixamorig:Neck") {
            neckBone = obj;
            neckBaseQuat.copy(obj.quaternion);
          }

          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.frustumCulled = false;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat) {
              mat.clippingPlanes = [bustClipPlane];
              mat.clipShadows = true;
              mat.roughness = 0.52;
              mat.metalness = 0.08;
              mat.needsUpdate = true;
            }
          }
        });

        if (headBone) {
          const wp = new THREE.Vector3();
          (headBone as THREE.Object3D).getWorldPosition(wp);

          // Center bustPivot directly at her head position so turning left/right/up/down pivots naturally around her face!
          bustPivot.position.set(wp.x, wp.y, wp.z);
          modelRoot.position.set(-wp.x, -wp.y, -wp.z);
          modelRoot.updateMatrixWorld(true);

          headCenter.copy(wp);
          bustClipPlane.constant = -(wp.y - 0.16);

          // Dynamically size glasses & headphones from actual Head -> HeadTop_End distance!
          let headHeight = 0.24;
          if (headTopBone) {
            const topWp = new THREE.Vector3();
            (headTopBone as THREE.Object3D).getWorldPosition(topWp);
            const dist = topWp.distanceTo(wp);
            if (dist > 0.08 && dist < 0.6) headHeight = dist;
          }

          // Attach developer glasses & headphones straight to the bustPivot right at head scale!
          const acc = buildDeveloperAccessories(headHeight);
          // Account for headBone offset inside local space of headBone
          const localTop = headHeight * 0.02;
          acc.position.set(0, localTop, 0);
          bustPivot.add(acc);

          halo.position.set(wp.x, wp.y + 0.09, wp.z - 0.15);
          haloInner.position.set(wp.x, wp.y + 0.09, wp.z - 0.19);
          yellowRim.position.set(wp.x + 0.85, wp.y + 0.28, wp.z + 0.42);
          greenRim.position.set(wp.x - 0.85, wp.y + 0.15, wp.z + 0.46);
        }
      },
      undefined,
      () => setWebglFailed(true)
    );

    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    const clock = new THREE.Clock();
    let rafId = 0;

    const camPos = new THREE.Vector3(-0.22, 1.62, 0.92);
    const camLook = new THREE.Vector3(-0.14, 1.58, 0);
    const wantPos = new THREE.Vector3();
    const wantLook = new THREE.Vector3();
    const qHead = new THREE.Quaternion();
    const eHead = new THREE.Euler();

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

      const t = clock.elapsedTime;
      clock.getDelta();
      const mobile = window.innerWidth < 1024;
      const sec = sectionRef.current;

      // Fast, super responsive cursor following!
      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.12);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.12);

      const faceXOffset = mobile ? 0 : sec === "hero" ? -0.19 : -0.27;
      const dist = mobile ? 1.08 : sec === "hero" ? 0.92 : sec === "contact" ? 0.96 : 1.06;

      wantPos.set(
        headCenter.x + faceXOffset,
        headCenter.y + 0.08 + Math.sin(t * 1.1) * 0.006,
        headCenter.z + dist
      );
      wantLook.set(
        headCenter.x + (mobile ? 0 : faceXOffset * 0.72),
        headCenter.y + 0.06,
        headCenter.z
      );

      camPos.lerp(wantPos, 0.06);
      camLook.lerp(wantLook, 0.06);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // === STRONG, UNMISTAKABLE CURSOR-FOLLOWING FACE MOVEMENT ===
      // Rotating `bustPivot` moves the ENTIRE face + glasses + headphones smoothly left/right/up/down!
      if (!prefersReduced) {
        const targetYaw = THREE.MathUtils.clamp(mouse.x * 0.58, -0.68, 0.68);
        const targetPitch = THREE.MathUtils.clamp(-mouse.y * 0.38, -0.44, 0.34);
        const targetRoll = THREE.MathUtils.clamp(-mouse.x * 0.08, -0.12, 0.12);

        bustPivot.rotation.y = THREE.MathUtils.lerp(bustPivot.rotation.y, targetYaw, 0.14);
        bustPivot.rotation.x = THREE.MathUtils.lerp(bustPivot.rotation.x, targetPitch, 0.14);
        bustPivot.rotation.z = THREE.MathUtils.lerp(bustPivot.rotation.z, targetRoll, 0.12);

        // Subtle positional lean toward cursor for natural living presence!
        bustPivot.position.x = THREE.MathUtils.lerp(
          bustPivot.position.x,
          headCenter.x + mouse.x * 0.045,
          0.1
        );
        bustPivot.position.y = THREE.MathUtils.lerp(
          bustPivot.position.y,
          headCenter.y + mouse.y * 0.025 + Math.sin(t * 1.4) * 0.006,
          0.1
        );

        // Keep slight secondary bone expression on head/neck
        if (headBone) {
          eHead.set(0, mouse.x * 0.08, 0);
          qHead.setFromEuler(eHead);
          (headBone as THREE.Object3D).quaternion.copy(headBaseQuat).multiply(qHead);
        }
        if (neckBone) {
          (neckBone as THREE.Object3D).quaternion.copy(neckBaseQuat);
        }
      }

      // Orbit subtle developer glyphs around her halo
      codeA.position.set(
        headCenter.x + Math.cos(t * 0.55) * 0.32,
        headCenter.y + 0.12 + Math.sin(t * 0.55) * 0.12,
        headCenter.z - 0.08
      );
      codeB.position.set(
        headCenter.x + Math.cos(t * 0.55 + 2.1) * 0.34,
        headCenter.y + 0.06 + Math.sin(t * 0.55 + 2.1) * 0.14,
        headCenter.z - 0.1
      );
      codeC.position.set(
        headCenter.x + Math.cos(t * 0.55 + 4.2) * 0.28,
        headCenter.y + 0.22 + Math.sin(t * 0.55 + 4.2) * 0.1,
        headCenter.z - 0.12
      );

      halo.rotation.z = t * 0.32;
      haloInner.rotation.z = -t * 0.2;
      particles.rotation.y = t * 0.04;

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
