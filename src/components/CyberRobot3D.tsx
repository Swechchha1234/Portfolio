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
 * Software Developer Girl 3D FACE & HEAD ONLY (`Michelle.glb`):
 * Bulletproof world-space framing:
 * - Shifts model so the exact center of her FACE (`Head` -> `HeadTop_End` midpoint) sits at WORLD (0, 0, 0)
 * - World-space horizontal clip plane cleanly removes EVERYTHING below her neck/collar (no torso, legs, or feet!)
 * - Minimalist dark titanium glasses + matte over-ear developer headphones (yellow/green LED rings)
 *   mounted right around face-center (0, 0, 0)
 * - Responsive cursor tracking: entire head + glasses + headphones smoothly turn left/right/up/down!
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
    renderer.toneMappingExposure = 1.18;
    renderer.localClippingEnabled = true;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      32,
      window.innerWidth / window.innerHeight,
      0.05,
      50
    );
    // World origin (0, 0, 0) IS her face center!
    camera.position.set(-0.22, 0.02, 0.88);
    camera.lookAt(-0.14, 0.0, 0);

    // === YELLOW / GREEN / WHITE STUDIO LIGHTING (centered around origin 0,0,0) ===
    scene.add(new THREE.AmbientLight(0xf3f7f4, 0.72));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(1.2, 1.4, 2.6);
    scene.add(keyLight);

    const yellowRim = new THREE.PointLight(0xe8ff3b, 6.0, 5, 1.6);
    yellowRim.position.set(0.85, 0.25, 0.45);
    scene.add(yellowRim);

    const greenRim = new THREE.PointLight(0x10e88a, 6.0, 5, 1.6);
    greenRim.position.set(-0.85, 0.15, 0.5);
    scene.add(greenRim);

    // Rotating subtle optic halo rings right behind her head at (0, 0, -0.18)
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.0028, 10, 72),
      new THREE.MeshBasicMaterial({
        color: 0xe8ff3b,
        transparent: true,
        opacity: 0.48,
      })
    );
    halo.position.set(0, 0.01, -0.16);
    scene.add(halo);

    const haloInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.285, 0.002, 8, 72),
      new THREE.MeshBasicMaterial({
        color: 0x10e88a,
        transparent: true,
        opacity: 0.34,
      })
    );
    haloInner.position.set(0, 0.01, -0.2);
    scene.add(haloInner);

    // Subtle floating code-glyph sprites around her face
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
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: tex,
          transparent: true,
          opacity: 0.58,
          depthWrite: false,
        })
      );
      sprite.scale.set(0.11, 0.055, 1);
      return sprite;
    };

    const codeA = makeCodeSprite("</>", "#E8FF3B");
    const codeB = makeCodeSprite("{ }", "#10E88A");
    const codeC = makeCodeSprite("AI", "#FFFFFF");
    scene.add(codeA, codeB, codeC);

    // Micro ambient sparks around origin
    const pCount = 50;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const cols = [
      new THREE.Color(0xe8ff3b),
      new THREE.Color(0x10e88a),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 2.2;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 1.2 - 0.35;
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
        size: 0.011,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // === DEVELOPER ACCESSORIES (relative to face center 0, 0, 0!) ===
    const buildAccessories = (h: number) => {
      const acc = new THREE.Group();

      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x0b100e,
        roughness: 0.22,
        metalness: 0.85,
      });

      const lensMat = new THREE.MeshPhysicalMaterial({
        color: 0xdfffea,
        transparent: true,
        opacity: 0.18,
        roughness: 0.05,
        metalness: 0.12,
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

      // Sleek minimalist glasses aligned across eye line (slightly above face midpoint)
      const glasses = new THREE.Group();
      glasses.position.set(0, h * 0.06, h * 0.44);

      const eyeSpan = h * 0.165;
      const lensR = h * 0.115;

      [-1, 1].forEach((side) => {
        const rim = new THREE.Mesh(
          new THREE.TorusGeometry(lensR, h * 0.011, 10, 32),
          frameMat
        );
        rim.scale.set(1.14, 0.82, 1);
        rim.position.set(side * eyeSpan, 0, 0);
        glasses.add(rim);

        const glass = new THREE.Mesh(
          new THREE.CircleGeometry(lensR * 0.95, 28),
          lensMat
        );
        glass.scale.set(1.14, 0.82, 1);
        glass.position.set(side * eyeSpan, 0, -h * 0.003);
        glasses.add(glass);

        const arm = new THREE.Mesh(
          new THREE.BoxGeometry(h * 0.012, h * 0.014, h * 0.46),
          frameMat
        );
        arm.position.set(side * (eyeSpan + lensR * 1.1), h * 0.01, -h * 0.23);
        glasses.add(arm);
      });

      const bridge = new THREE.Mesh(
        new THREE.BoxGeometry(eyeSpan * 0.9, h * 0.013, h * 0.013),
        frameMat
      );
      bridge.position.set(0, h * 0.014, h * 0.004);
      glasses.add(bridge);
      acc.add(glasses);

      // Sleek matte studio over-ear developer headphones hugging temples & crown
      const phones = new THREE.Group();
      phones.position.set(0, h * 0.08, -h * 0.04);

      const band = new THREE.Mesh(
        new THREE.TorusGeometry(h * 0.45, h * 0.028, 14, 48, Math.PI),
        frameMat
      );
      band.position.set(0, h * 0.02, 0);
      band.scale.set(1.0, 1.08, 1.0);
      phones.add(band);

      [-1, 1].forEach((side) => {
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(h * 0.155, h * 0.165, h * 0.1, 28),
          frameMat
        );
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * h * 0.44, -h * 0.05, 0);
        phones.add(cup);

        const led = new THREE.Mesh(
          new THREE.TorusGeometry(h * 0.115, h * 0.01, 10, 32),
          side === -1 ? greenLed : yellowLed
        );
        led.rotation.y = Math.PI / 2;
        led.position.set(side * h * 0.495, -h * 0.05, 0);
        phones.add(led);
      });

      acc.add(phones);
      return acc;
    };

    // === PIVOT LOCKED AT EXACT WORLD ORIGIN (0, 0, 0) ===
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0, 0);
    scene.add(headPivot);

    // World-space horizontal clip plane: keeps ONLY y >= -0.22 (pure head, face, neck & upper collar!)
    const clipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.22);

    const loader = new GLTFLoader();
    loader.load(
      "/character/human-head.glb",
      (gltf) => {
        const modelRoot = gltf.scene;
        // Temporarily add to scene to measure true world coordinates accurately!
        scene.add(modelRoot);
        modelRoot.updateMatrixWorld(true);

        let headBone: THREE.Object3D | null = null;
        let headTopBone: THREE.Object3D | null = null;

        modelRoot.traverse((obj) => {
          if (obj.name === "mixamorig:Head") headBone = obj;
          if (obj.name === "mixamorig:HeadTop_End") headTopBone = obj;

          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.frustumCulled = false;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat) {
              mat.clippingPlanes = [clipPlane];
              mat.clipShadows = true;
              mat.roughness = 0.5;
              mat.metalness = 0.08;
              mat.needsUpdate = true;
            }
          }
        });

        // Compute true face center & true head height from skeleton bones!
        const box = new THREE.Box3().setFromObject(modelRoot);
        const boxCenter = new THREE.Vector3();
        box.getCenter(boxCenter);
        const boxSize = new THREE.Vector3();
        box.getSize(boxSize);

        let faceX = boxCenter.x;
        let faceY = box.max.y - boxSize.y * 0.1;
        let faceZ = boxCenter.z;
        let headHeight = boxSize.y * 0.14;

        if (headBone) {
          const hp = new THREE.Vector3();
          (headBone as THREE.Object3D).getWorldPosition(hp);
          faceX = hp.x;
          faceZ = hp.z;

          if (headTopBone) {
            const tp = new THREE.Vector3();
            (headTopBone as THREE.Object3D).getWorldPosition(tp);
            headHeight = Math.max(0.16, tp.distanceTo(hp));
            // Exact vertical midpoint of her face (between neck/chin pivot and crown!)
            faceY = (hp.y + tp.y) * 0.5;
          } else {
            faceY = hp.y + headHeight * 0.42;
          }
        }

        // Re-parent modelRoot inside headPivot shifted so HER FACE is at EXACT WORLD (0, 0, 0)!
        scene.remove(modelRoot);
        modelRoot.position.set(-faceX, -faceY, -faceZ);
        headPivot.add(modelRoot);

        // Clip cleanly right under her chin/collar so torso, legs & feet are 100% invisible!
        clipPlane.constant = headHeight * 0.92;

        // Add sleek developer glasses & headphones around exact face center (0, 0, 0)
        headPivot.add(buildAccessories(headHeight));
      },
      undefined,
      () => setWebglFailed(true)
    );

    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    const clock = new THREE.Clock();
    let rafId = 0;

    const camPos = new THREE.Vector3(-0.22, 0.02, 0.88);
    const camLook = new THREE.Vector3(-0.14, 0.0, 0);
    const wantPos = new THREE.Vector3();
    const wantLook = new THREE.Vector3();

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

      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.13);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.13);

      // Frame right on (0, 0, 0) — offset left slightly so her face rests cleanly on the RIGHT side of screen!
      const xOff = mobile ? 0 : sec === "hero" ? -0.2 : -0.26;
      const dist = mobile ? 0.96 : sec === "hero" ? 0.82 : sec === "contact" ? 0.86 : 0.96;

      wantPos.set(xOff, 0.02 + Math.sin(t * 1.1) * 0.005, dist);
      wantLook.set(mobile ? 0 : xOff * 0.72, 0.0, 0);

      camPos.lerp(wantPos, 0.06);
      camLook.lerp(wantLook, 0.06);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // Strong, unmistakable cursor-following movement around (0, 0, 0)!
      if (!prefersReduced) {
        headPivot.rotation.y = THREE.MathUtils.lerp(
          headPivot.rotation.y,
          THREE.MathUtils.clamp(mouse.x * 0.56, -0.65, 0.65),
          0.14
        );
        headPivot.rotation.x = THREE.MathUtils.lerp(
          headPivot.rotation.x,
          THREE.MathUtils.clamp(-mouse.y * 0.36, -0.42, 0.34),
          0.14
        );
        headPivot.rotation.z = THREE.MathUtils.lerp(
          headPivot.rotation.z,
          THREE.MathUtils.clamp(-mouse.x * 0.08, -0.12, 0.12),
          0.12
        );
        headPivot.position.x = THREE.MathUtils.lerp(
          headPivot.position.x,
          mouse.x * 0.04,
          0.1
        );
        headPivot.position.y = THREE.MathUtils.lerp(
          headPivot.position.y,
          mouse.y * 0.025 + Math.sin(t * 1.4) * 0.005,
          0.1
        );
      }

      // Orbit developer code glyphs right around her face halo at (0, 0, -0.1)
      codeA.position.set(
        Math.cos(t * 0.55) * 0.3,
        0.08 + Math.sin(t * 0.55) * 0.11,
        -0.08
      );
      codeB.position.set(
        Math.cos(t * 0.55 + 2.1) * 0.32,
        0.02 + Math.sin(t * 0.55 + 2.1) * 0.12,
        -0.1
      );
      codeC.position.set(
        Math.cos(t * 0.55 + 4.2) * 0.27,
        0.16 + Math.sin(t * 0.55 + 4.2) * 0.09,
        -0.12
      );

      halo.rotation.z = t * 0.3;
      haloInner.rotation.z = -t * 0.18;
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
