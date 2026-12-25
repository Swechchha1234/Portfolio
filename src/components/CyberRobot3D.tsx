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
 * Simple, clean, REAL sculpted 3D human female face & head bust (`Michelle.glb` from official Three.js examples).
 * - Frames tightly on her REAL human face (never the full body!)
 * - Auto-centers directly on `mixamorig:Head` world coordinates via Box3/getWorldPosition
 * - Moves her real `mixamorig:Head` & `mixamorig:Neck` bones to follow your cursor left / right / up / down
 * - Styled with sleek White key + Acid Yellow (#E8FF3B) & Emerald Green (#10E88A) rim lights
 * - Smooth section-reactive studio angle & subtle floating yellow/green optic halo ring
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
    renderer.toneMappingExposure = 1.12;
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

    // === YELLOW / GREEN / WHITE CINEMATIC STUDIO LIGHTING ===
    scene.add(new THREE.AmbientLight(0xf3f7f4, 0.58));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(1.5, 2.4, 2.8);
    scene.add(keyLight);

    const yellowRim = new THREE.PointLight(0xe8ff3b, 6.5, 6, 1.6);
    yellowRim.position.set(1.1, 1.9, 0.5);
    scene.add(yellowRim);

    const greenRim = new THREE.PointLight(0x10e88a, 6.5, 6, 1.6);
    greenRim.position.set(-1.1, 1.75, 0.55);
    scene.add(greenRim);

    // Minimal rotating optic ring behind her head for subtle futuristic identity
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.0028, 10, 72),
      new THREE.MeshBasicMaterial({
        color: 0xe8ff3b,
        transparent: true,
        opacity: 0.45,
      })
    );
    scene.add(halo);

    const haloInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.002, 8, 72),
      new THREE.MeshBasicMaterial({
        color: 0x10e88a,
        transparent: true,
        opacity: 0.3,
      })
    );
    scene.add(haloInner);

    // Ambient subtle sparks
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
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // === LOAD REAL HUMAN FEMALE HEAD & FACE ===
    let modelRoot: THREE.Group | null = null;
    let headBone: THREE.Object3D | null = null;
    let neckBone: THREE.Object3D | null = null;
    let headCenter = new THREE.Vector3(0, 1.56, 0);
    let headBaseQuat = new THREE.Quaternion();
    let neckBaseQuat = new THREE.Quaternion();

    // Horizontal clipping plane cleanly hides everything below the upper collarbone — pure face bust!
    const bustClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.32);

    const loader = new GLTFLoader();
    loader.load(
      "/character/human-head.glb",
      (gltf) => {
        modelRoot = gltf.scene;
        scene.add(modelRoot);
        modelRoot.updateMatrixWorld(true);

        modelRoot.traverse((obj) => {
          if (obj.name === "mixamorig:Head") {
            headBone = obj;
            headBaseQuat.copy(obj.quaternion);
          } else if (obj.name === "mixamorig:Neck") {
            neckBone = obj;
            neckBaseQuat.copy(obj.quaternion);
          }

          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.frustumCulled = false;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat) {
              // Keep her real human face texture & features while giving clean matte-porcelain AI finish
              mat.clippingPlanes = [bustClipPlane];
              mat.clipShadows = true;
              mat.roughness = 0.55;
              mat.metalness = 0.08;
              mat.needsUpdate = true;
            }
          }
        });

        // Compute EXACT world position of her human face so framing is 100% locked onto her face!
        if (headBone) {
          const wp = new THREE.Vector3();
          (headBone as THREE.Object3D).getWorldPosition(wp);
          headCenter.set(wp.x, wp.y + 0.06, wp.z);
          // Clip cleanly right below collarbone/shoulders
          bustClipPlane.constant = -(wp.y - 0.16);
          halo.position.set(wp.x, wp.y + 0.08, wp.z - 0.14);
          haloInner.position.set(wp.x, wp.y + 0.08, wp.z - 0.18);
          yellowRim.position.set(wp.x + 0.85, wp.y + 0.28, wp.z + 0.4);
          greenRim.position.set(wp.x - 0.85, wp.y + 0.15, wp.z + 0.45);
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
    const qNeck = new THREE.Quaternion();
    const eHead = new THREE.Euler();
    const eNeck = new THREE.Euler();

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

      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.085);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.085);

      // Clean face-only framing offset right beside crisp readable text!
      const faceXOffset = mobile ? 0 : sec === "hero" ? -0.19 : -0.27;
      const dist = mobile ? 1.05 : sec === "hero" ? 0.86 : sec === "contact" ? 0.92 : 1.02;
      const sectionAngleX =
        sec === "skills"
          ? -0.08
          : sec === "projects"
            ? 0.08
            : sec === "experience"
              ? -0.05
              : 0;

      wantPos.set(
        headCenter.x + faceXOffset + sectionAngleX,
        headCenter.y + 0.02 + Math.sin(t * 1.1) * 0.008,
        headCenter.z + dist
      );
      wantLook.set(
        headCenter.x + (mobile ? 0 : faceXOffset * 0.72),
        headCenter.y - 0.01,
        headCenter.z
      );

      camPos.lerp(wantPos, 0.055);
      camLook.lerp(wantLook, 0.055);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      // Rotate real human head & neck bones smoothly toward visitor's cursor!
      if (!prefersReduced) {
        if (headBone) {
          eHead.set(
            THREE.MathUtils.clamp(-mouse.y * 0.28, -0.32, 0.24),
            THREE.MathUtils.clamp(mouse.x * 0.44, -0.52, 0.52),
            THREE.MathUtils.clamp(-mouse.x * 0.06, -0.1, 0.1)
          );
          qHead.setFromEuler(eHead);
          (headBone as THREE.Object3D).quaternion.copy(headBaseQuat).multiply(qHead);
        }
        if (neckBone) {
          eNeck.set(
            THREE.MathUtils.clamp(-mouse.y * 0.12, -0.15, 0.12),
            THREE.MathUtils.clamp(mouse.x * 0.18, -0.22, 0.22),
            0
          );
          qNeck.setFromEuler(eNeck);
          (neckBone as THREE.Object3D).quaternion.copy(neckBaseQuat).multiply(qNeck);
        }
      }

      halo.rotation.z = t * 0.28;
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
