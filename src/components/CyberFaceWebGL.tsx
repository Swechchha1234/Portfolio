"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface CyberFaceWebGLProps {
  dimmed?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;

    // Procedural sculpted 3D depth mask matching the face & shoulder anatomy:
    // Center face protrudes forward, hair & background fall back cleanly in 3D space!
    vec2 faceCenter = vec2(0.39, 0.56);
    float faceDist = length((uv - faceCenter) * vec2(1.45, 1.15));
    float faceBump = smoothstep(0.62, 0.05, faceDist) * 0.24;

    vec2 noseCenter = vec2(0.36, 0.52);
    float noseBump = smoothstep(0.18, 0.0, length(uv - noseCenter)) * 0.1;

    vec2 shoulderCenter = vec2(0.55, 0.16);
    float shoulderBump = smoothstep(0.45, 0.05, length((uv - shoulderCenter) * vec2(1.1, 1.6))) * 0.16;

    float depth = faceBump + noseBump + shoulderBump;
    vDepth = depth;

    vec3 pos = position;
    pos.z += depth;

    // Gentle living breathing motion
    pos.y += sin(uTime * 1.15) * 0.014;
    pos.x += cos(uTime * 0.85) * 0.008;

    // Subtle wind wave on loose hair edges
    float edgeMask = smoothstep(0.2, 0.9, abs(uv.x - 0.42));
    pos.x += sin(uTime * 2.1 + uv.y * 8.0) * 0.016 * edgeMask;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uOpacity;
  uniform float uZoom;
  uniform vec2 uFocus;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    // Zoom into her face on Hero, smoothly pull back on scroll to reveal neck & glowing shoulder armor!
    vec2 uv = (vUv - uFocus) / uZoom + uFocus;

    // True 3D parallax offset driven by cursor position (left/right/up/down)
    vec2 parallax = uMouse * (vDepth * 0.14);
    uv -= parallax;

    // Slight out-of-bounds fade
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      discard;
    }

    vec4 tex = texture2D(uTexture, uv);
    vec3 col = tex.rgb;

    // Detect glowing red-orange-amber cybernetic circuitry directly from the portrait!
    float glowMask = smoothstep(0.28, 0.72, col.r - col.b * 0.85) * smoothstep(0.25, 0.85, col.r);
    float pulse = 0.78 + 0.45 * sin(uTime * 2.8 - uv.y * 9.0 + uv.x * 5.0);
    float wave = smoothstep(0.86, 1.0, sin(uTime * 1.65 - uv.y * 12.0 + uv.x * 4.0));

    // Animate the glowing cyber veins in her hair, temple, neck & shoulder
    col += vec3(1.0, 0.42, 0.12) * glowMask * (pulse * 0.24 + wave * 0.55);

    // Subtle crisp optical specular sheen reacting to cursor direction
    float sheen = smoothstep(0.55, 0.0, length(uv - (vec2(0.4, 0.55) + uMouse * 0.12)));
    col += vec3(1.0, 0.72, 0.45) * sheen * 0.045;

    // Seamless borderless vignette melting straight into velvet obsidian #07070A
    float vigX = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float vigY = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float radial = smoothstep(0.76, 0.28, length((vUv - vec2(0.5, 0.52)) * vec2(1.12, 1.05)));
    float alpha = vigX * vigY * radial * uOpacity;

    // Contrast & richness polish
    col = pow(max(col, 0.0), vec3(0.96));

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Renders the user's exact futuristic cybernetic portrait inside a live Three.js GLSL shader:
 * - True 3D sculpted depth displacement & real-time cursor parallax (left / right / up / down)
 * - Live travelling energy pulses across her actual glowing red-orange hair, temple & shoulder circuitry
 * - Scroll-linked cinematic camera reveal: tight close-up of her face on Hero -> pulls back to reveal neck & glowing shoulder armor!
 */
export function CyberFaceWebGL({ dimmed = false }: CyberFaceWebGLProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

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
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 3.2);

    const loader = new THREE.TextureLoader();
    const texture = loader.load("/character/face-reference.jpg");
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    // Match aspect ratio of uploaded portrait (approx 3:4)
    const planeGeo = new THREE.PlaneGeometry(2.55, 3.4, 96, 96);
    const uniforms = {
      uTexture: { value: texture },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uOpacity: { value: 0.96 },
      uZoom: { value: 1.48 }, // Starts tightly zoomed on her face!
      uFocus: { value: new THREE.Vector2(0.41, 0.56) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(planeGeo, material);
    scene.add(mesh);

    // Subtle floating ember sparks around her portrait
    const sparkCount = 65;
    const sPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sPos[i * 3] = (Math.random() - 0.5) * 6.5;
      sPos[i * 3 + 1] = (Math.random() - 0.5) * 4.8;
      sPos[i * 3 + 2] = (Math.random() - 0.5) * 1.8 - 0.3;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    const sMat = new THREE.PointsMaterial({
      size: 0.032,
      color: 0xff8a3d,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparks = new THREE.Points(sGeo, sMat);
    scene.add(sparks);

    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let scrollP = 0;
    let rafId = 0;
    let t = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxS = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollP = THREE.MathUtils.clamp(window.scrollY / maxS, 0, 1);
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

      t += prefersReduced ? 0.004 : 0.016;
      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.08);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.08);

      const isMobile = window.innerWidth < 1024;

      // === SCROLL-DRIVEN REVEAL ===
      // Hero (0): Tight dramatic FACE CLOSE-UP on right side (leaving left crystal-clear for typography!)
      // Scrolling down: Smoothly pulls back to reveal neck circuitry & full glowing shoulder armor!
      const revealT = THREE.MathUtils.smoothstep(scrollP, 0.0, 0.55);

      const targetZoom = THREE.MathUtils.lerp(1.48, 0.98, revealT);
      const targetFocusY = THREE.MathUtils.lerp(0.58, 0.45, revealT);
      const targetFocusX = THREE.MathUtils.lerp(0.41, 0.5, revealT);

      uniforms.uZoom.value = THREE.MathUtils.lerp(uniforms.uZoom.value, targetZoom, 0.06);
      uniforms.uFocus.value.set(
        THREE.MathUtils.lerp(uniforms.uFocus.value.x, targetFocusX, 0.06),
        THREE.MathUtils.lerp(uniforms.uFocus.value.y, targetFocusY, 0.06)
      );

      // Keep her clearly framed on the right on desktop & softly dimmed behind scrolled content so text stays razor sharp!
      const targetPosX = isMobile ? 0.0 : THREE.MathUtils.lerp(1.05, 1.55, revealT);
      const targetPosY = isMobile ? 0.15 : THREE.MathUtils.lerp(0.06, -0.1, revealT);
      const targetScale = isMobile ? 0.72 : THREE.MathUtils.lerp(1.06, 0.94, revealT);
      const targetOpacity = isMobile
        ? THREE.MathUtils.lerp(0.48, 0.22, revealT)
        : THREE.MathUtils.lerp(0.98, 0.44, THREE.MathUtils.smoothstep(scrollP, 0.04, 0.3));

      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetPosX, 0.06);
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetPosY, 0.06);
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.06));
      uniforms.uOpacity.value = THREE.MathUtils.lerp(
        uniforms.uOpacity.value,
        targetOpacity,
        0.07
      );

      // True 3D head-turn tilt reacting to cursor left / right / up / down!
      if (!prefersReduced) {
        mesh.rotation.y = THREE.MathUtils.lerp(
          mesh.rotation.y,
          mouse.x * 0.26,
          0.08
        );
        mesh.rotation.x = THREE.MathUtils.lerp(
          mesh.rotation.x,
          -mouse.y * 0.18,
          0.08
        );
        sparks.rotation.y += 0.0008;
        sparks.position.x = -mouse.x * 0.22;
        sparks.position.y = mouse.y * 0.16;
      }

      uniforms.uTime.value = t;
      uniforms.uMouse.value.set(mouse.x, mouse.y);
      uniforms.uScroll.value = scrollP;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      planeGeo.dispose();
      material.dispose();
      texture.dispose();
      sGeo.dispose();
      sMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 flex items-center justify-end opacity-40"
      >
        <img
          src="/character/face-reference.jpg"
          alt=""
          className="h-[85vh] w-auto object-cover mix-blend-lighten"
        />
      </div>
    );
  }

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
