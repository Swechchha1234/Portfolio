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
 * Loads a REAL Mixamo rigged 3D humanoid robot (`public/character/humanoid-robot.glb`)
 * via Three.js GLTFLoader + AnimationMixer:
 * - Full human skeletal proportions, joints, and 5-finger hands (zero primitive dolls!)
 * - Re-skinned in Satin White Ceramic + Obsidian Joints + glowing Yellow (#E8FF3B) & Green (#10E88A) rim light
 * - Real-time cursor tracking rotating actual `mixamorig:Head` & `mixamorig:Neck` bones
 * - Real motion-captured animations (`idle`, `walk`, `run`, `agree`) cross-faded live with scroll & section!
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
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(-0.65, 1.55, 2.35);

    // === YELLOW / GREEN / WHITE STUDIO LIGHTING ===
    scene.add(new THREE.AmbientLight(0xf0f6f2, 0.55));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(2.2, 4.2, 3.8);
    scene.add(keyLight);

    const yellowRim = new THREE.PointLight(0xe8ff3b, 20, 14, 1.6);
    yellowRim.position.set(2.6, 2.2, 0.8);
    scene.add(yellowRim);

    const greenRim = new THREE.PointLight(0x10e88a, 22, 14, 1.6);
    greenRim.position.set(-2.6, 1.8, 1.0);
    scene.add(greenRim);

    const footBounce = new THREE.PointLight(0x10e88a, 6, 8, 1.8);
    footBounce.position.set(0, 0.15, 1.2);
    scene.add(footBounce);

    // Subtle futuristic glowing ground ring under her feet
    const floorRingGroup = new THREE.Group();
    scene.add(floorRingGroup);

    const ringOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.012, 10, 64),
      new THREE.MeshBasicMaterial({
        color: 0x10e88a,
        transparent: true,
        opacity: 0.55,
      })
    );
    ringOuter.rotation.x = Math.PI / 2;
    ringOuter.position.y = 0.02;
    floorRingGroup.add(ringOuter);

    const ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.008, 8, 48),
      new THREE.MeshBasicMaterial({
        color: 0xe8ff3b,
        transparent: true,
        opacity: 0.7,
      })
    );
    ringInner.rotation.x = Math.PI / 2;
    ringInner.position.y = 0.025;
    floorRingGroup.add(ringInner);

    // Ambient Yellow/Green/White dust particles
    const pCount = 95;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const palette = [
      new THREE.Color(0xe8ff3b),
      new THREE.Color(0x10e88a),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 1] = Math.random() * 3.8;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1.0;
      const c = palette[i % palette.length];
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
        size: 0.028,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // === LOAD REAL MIXAMO HUMANOID ROBOT GLB ===
    let mixer: THREE.AnimationMixer | null = null;
    let modelRoot: THREE.Group | null = null;
    let headBone: THREE.Object3D | null = null;
    let neckBone: THREE.Object3D | null = null;
    const actions: Record<string, THREE.AnimationAction> = {};
    let currentActionName = "idle";
    let headBaseQuat = new THREE.Quaternion();
    let neckBaseQuat = new THREE.Quaternion();

    const switchAction = (name: string, fadeSec = 0.42) => {
      if (currentActionName === name || !actions[name]) return;
      const next = actions[name];
      const prev = actions[currentActionName];
      next.reset().setEffectiveWeight(1).fadeIn(fadeSec).play();
      if (prev) prev.fadeOut(fadeSec);
      currentActionName = name;
    };

    const loader = new GLTFLoader();
    loader.load(
      "/character/humanoid-robot.glb",
      (gltf) => {
        modelRoot = gltf.scene;
        modelRoot.scale.setScalar(1.0);
        scene.add(modelRoot);

        // Re-skin materials to Satin White Ceramic + Dark Obsidian + subtle Emerald/Yellow sheen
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
            if (mat && mat.name && mat.name.includes("Joints")) {
              mesh.material = new THREE.MeshPhysicalMaterial({
                color: 0x0f1713,
                roughness: 0.28,
                metalness: 0.85,
                emissive: 0x10e88a,
                emissiveIntensity: 0.28,
                clearcoat: 0.6,
              });
            } else {
              mesh.material = new THREE.MeshPhysicalMaterial({
                color: 0xf4f7f5,
                roughness: 0.22,
                metalness: 0.26,
                clearcoat: 0.85,
                clearcoatRoughness: 0.14,
              });
            }
          }
        });

        // Set up real motion-capture AnimationMixer!
        mixer = new THREE.AnimationMixer(modelRoot);
        for (const clip of gltf.animations) {
          const action = mixer.clipAction(clip);
          action.enabled = true;
          actions[clip.name] = action;
        }
        if (actions.idle) {
          actions.idle.play();
          currentActionName = "idle";
        }
      },
      undefined,
      () => setWebglFailed(true)
    );

    // === INTERACTION LOOP ===
    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let scrollIdleTimer = 0;
    let agreeTriggeredFor = "";
    const clock = new THREE.Clock();
    let rafId = 0;

    const camPos = new THREE.Vector3(-0.65, 1.55, 2.35);
    const camLook = new THREE.Vector3(-0.28, 1.48, 0);
    const wantPos = new THREE.Vector3(-0.65, 1.55, 2.35);
    const wantLook = new THREE.Vector3(-0.28, 1.48, 0);
    const lookEuler = new THREE.Euler();
    const lookQuat = new THREE.Quaternion();
    const neckEuler = new THREE.Euler();
    const neckQuat = new THREE.Quaternion();

    const onMouse = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const y = window.scrollY;
      scrollVel = THREE.MathUtils.clamp(scrollVel + Math.abs(y - lastScrollY) * 0.03, 0, 3);
      lastScrollY = y;
      scrollIdleTimer = 0;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const mobile = window.innerWidth < 1024;
      const sec = sectionRef.current;

      scrollVel *= 0.88;
      scrollIdleTimer += delta;
      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.09);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.09);

      // === REAL MO-CAP ANIMATION STATE MACHINE ===
      if (mixer && !prefersReduced) {
        if (scrollVel > 0.75) {
          switchAction("run", 0.25);
        } else if (scrollVel > 0.14 && scrollIdleTimer < 0.45) {
          switchAction("walk", 0.3);
        } else if (
          (sec === "about" || sec === "education" || sec === "certifications") &&
          agreeTriggeredFor !== sec
        ) {
          agreeTriggeredFor = sec;
          switchAction("agree", 0.35);
          window.setTimeout(() => {
            if (scrollVel < 0.14) switchAction("idle", 0.45);
          }, 1900);
        } else if (scrollIdleTimer > 0.5 && currentActionName !== "agree") {
          switchAction("idle", 0.45);
        }
        mixer.update(delta);
      } else if (mixer) {
        mixer.update(delta * 0.2);
      }

      // === SECTION-DRIVEN CINEMATIC FRAMING (Face/Bust Hero -> Full-Body Motion!) ===
      if (sec === "hero") {
        // Close-up humanoid head & upper shoulders on right side (crisp readable text left!)
        wantPos.set(mobile ? 0 : -0.78, 1.54, mobile ? 2.55 : 2.05);
        wantLook.set(mobile ? 0 : -0.32, 1.48, 0);
      } else if (sec === "about") {
        // Pull back to upper torso & shoulders
        wantPos.set(mobile ? 0 : -1.25, 1.38, mobile ? 3.2 : 2.85);
        wantLook.set(mobile ? 0 : -0.52, 1.24, 0);
      } else if (sec === "skills") {
        // Pull back showing hands & full arms
        wantPos.set(mobile ? 0 : -1.55, 1.22, mobile ? 3.9 : 3.45);
        wantLook.set(mobile ? 0 : -0.68, 1.05, 0);
      } else if (sec === "experience" || sec === "projects") {
        // Full-body motion showcase gliding smoothly beside timeline & projects!
        wantPos.set(mobile ? 0 : -1.85, 1.15, mobile ? 4.9 : 4.25);
        wantLook.set(mobile ? 0 : -0.78, 0.92, 0);
      } else {
        // Education / Certs / Contact — poised three-quarter shot facing back
        wantPos.set(mobile ? 0 : -1.28, 1.38, mobile ? 3.4 : 2.95);
        wantLook.set(mobile ? 0 : -0.52, 1.22, 0);
      }

      camPos.lerp(wantPos, 0.055);
      camLook.lerp(wantLook, 0.055);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      if (modelRoot) {
        const targetYaw =
          sec === "skills" || sec === "projects"
            ? -0.45
            : sec === "experience"
              ? -0.35
              : -0.22;
        modelRoot.rotation.y = THREE.MathUtils.lerp(
          modelRoot.rotation.y,
          targetYaw + mouse.x * 0.14,
          0.06
        );
      }

      // === REAL SKELETAL HEAD & NECK CURSOR TRACKING (after AnimationMixer update!) ===
      if (headBone && !prefersReduced) {
        lookEuler.set(
          THREE.MathUtils.clamp(-mouse.y * 0.34, -0.38, 0.28),
          THREE.MathUtils.clamp(mouse.x * 0.52, -0.62, 0.62),
          0
        );
        lookQuat.setFromEuler(lookEuler);
        (headBone as THREE.Object3D).quaternion.multiply(lookQuat);
      }
      if (neckBone && !prefersReduced) {
        neckEuler.set(
          THREE.MathUtils.clamp(-mouse.y * 0.14, -0.18, 0.14),
          THREE.MathUtils.clamp(mouse.x * 0.22, -0.28, 0.28),
          0
        );
        neckQuat.setFromEuler(neckEuler);
        (neckBone as THREE.Object3D).quaternion.multiply(neckQuat);
      }

      ringOuter.rotation.z = elapsed * 0.55;
      ringInner.rotation.z = -elapsed * 0.9;
      particles.rotation.y += 0.0007;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mixer?.stopAllAction();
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
