"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface CyberRobot3DProps {
  activeSection: SectionId;
  dimmed?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;

    // 3D depth relief matching Swechchha's centered robotic portrait anatomy
    vec2 faceCenter = vec2(0.5, 0.56);
    float faceDist = length((uv - faceCenter) * vec2(1.42, 1.18));
    float faceBump = smoothstep(0.55, 0.05, faceDist) * 0.24;

    vec2 noseCenter = vec2(0.5, 0.54);
    float noseBump = smoothstep(0.14, 0.0, length(uv - noseCenter)) * 0.09;

    vec2 chestCenter = vec2(0.5, 0.14);
    float chestBump = smoothstep(0.5, 0.06, length((uv - chestCenter) * vec2(1.0, 1.65))) * 0.18;

    float depth = faceBump + noseBump + chestBump;
    vDepth = depth;

    vec3 pos = position;
    pos.z += depth;

    // Subtle organic breathing motion
    pos.y += sin(uTime * 1.15) * 0.012;

    // Gentle breeze ripple along outer dark wavy hair
    float hairMask = smoothstep(0.18, 0.72, abs(uv.x - 0.5));
    pos.x += sin(uTime * 2.0 + uv.y * 7.5) * 0.012 * hairMask;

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
    vec2 uv = (vUv - uFocus) / uZoom + uFocus;

    // Crisp 3D parallax offset tracking visitor cursor (left / right / up / down)
    uv -= uMouse * (vDepth * 0.11);

    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      discard;
    }

    vec4 tex = texture2D(uTexture, uv);
    vec3 col = tex.rgb;

    // Detect luminous Acid Yellow (#E8FF3B) & Emerald Green (#10E88A) cybernetic circuitry veins!
    float greenDominance = max(0.0, col.g - max(col.r * 0.85, col.b));
    float yellowGlow = max(0.0, min(col.r, col.g) - col.b * 1.15);
    float circuitMask = smoothstep(0.12, 0.42, greenDominance + yellowGlow * 0.85);

    float pulse = 0.75 + 0.45 * sin(uTime * 2.8 - uv.y * 10.0);
    float wave = smoothstep(0.84, 1.0, sin(uTime * 1.65 - uv.y * 14.0 + abs(uv.x - 0.5) * 6.0));
    col += mix(vec3(0.06, 0.91, 0.54), vec3(0.91, 1.0, 0.23), 0.5 + 0.5 * sin(uTime + uv.y * 6.0))
      * circuitMask * (pulse * 0.26 + wave * 0.52);

    // Subtle soft studio rim gleam following cursor direction
    float sheen = smoothstep(0.6, 0.0, length(uv - (vec2(0.5, 0.58) + uMouse * 0.12)));
    col += vec3(0.92, 1.0, 0.9) * sheen * 0.032;

    // Seamless edge vignette melting into deep obsidian-green #060907 (no borders or box!)
    float vigX = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
    float vigY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
    float radial = smoothstep(0.76, 0.3, length((vUv - vec2(0.5, 0.52)) * vec2(1.12, 1.04)));
    float alpha = vigX * vigY * radial * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Live Three.js GLSL shader bringing Swechchha's own transformed robotic portrait to life:
 * - True 3D sculpted depth displacement & cursor-following head tilt/parallax
 * - Travelling yellow & green energy pulses across her ceramic armor circuitry
 * - Scroll-driven reveal: intimate face close-up on Hero -> pulls back to reveal neck & chest armor!
 */
export function CyberRobot3D({ activeSection, dimmed = false }: CyberRobot3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<SectionId>(activeSection);
  const [fallback, setFallback] = useState(false);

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
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 3.25);

    const loader = new THREE.TextureLoader();
    const texture = loader.load("/character/swechchha-robot.jpg");
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    // Match 3:4 portrait aspect ratio
    const planeGeo = new THREE.PlaneGeometry(2.52, 3.36, 96, 96);
    const uniforms = {
      uTexture: { value: texture },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uOpacity: { value: 0.98 },
      uZoom: { value: 1.38 },
      uFocus: { value: new THREE.Vector2(0.5, 0.56) },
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

    // Subtle floating Yellow / Green / White ambient sparks
    const sCount = 72;
    const sPos = new Float32Array(sCount * 3);
    const sCol = new Float32Array(sCount * 3);
    const palette = [
      new THREE.Color(0xe8ff3b),
      new THREE.Color(0x10e88a),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < sCount; i++) {
      sPos[i * 3] = (Math.random() - 0.5) * 6.5;
      sPos[i * 3 + 1] = (Math.random() - 0.5) * 4.8;
      sPos[i * 3 + 2] = (Math.random() - 0.5) * 1.6 - 0.35;
      const c = palette[i % palette.length];
      sCol[i * 3] = c.r;
      sCol[i * 3 + 1] = c.g;
      sCol[i * 3 + 2] = c.b;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    sGeo.setAttribute("color", new THREE.BufferAttribute(sCol, 3));
    const sparks = new THREE.Points(
      sGeo,
      new THREE.PointsMaterial({
        size: 0.032,
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(sparks);

    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let scrollP = 0;
    let t = 0;
    let rafId = 0;

    const onMouse = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollP = THREE.MathUtils.clamp(window.scrollY / maxS, 0, 1);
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

      t += prefersReduced ? 0.004 : 0.016;
      mouse.x = THREE.MathUtils.lerp(mouse.x, targetMouse.x, 0.1);
      mouse.y = THREE.MathUtils.lerp(mouse.y, targetMouse.y, 0.1);

      const mobile = window.innerWidth < 1024;
      const revealT = THREE.MathUtils.smoothstep(scrollP, 0.0, 0.55);

      // Hero: dramatic close-up of Swechchha's robotic face -> scrolls back to reveal neck & shoulder armor!
      const goalZoom = THREE.MathUtils.lerp(1.32, 0.98, revealT);
      const goalFocusY = THREE.MathUtils.lerp(0.57, 0.48, revealT);

      uniforms.uZoom.value = THREE.MathUtils.lerp(uniforms.uZoom.value, goalZoom, 0.06);
      uniforms.uFocus.value.set(
        0.5,
        THREE.MathUtils.lerp(uniforms.uFocus.value.y, goalFocusY, 0.06)
      );

      const goalX = mobile ? 0 : THREE.MathUtils.lerp(1.08, 1.56, revealT);
      const goalY = mobile ? 0.18 : THREE.MathUtils.lerp(0.02, -0.08, revealT);
      const goalScale = mobile ? 0.72 : THREE.MathUtils.lerp(1.04, 0.92, revealT);
      const goalOpacity = mobile
        ? THREE.MathUtils.lerp(0.45, 0.2, revealT)
        : THREE.MathUtils.lerp(0.98, 0.42, THREE.MathUtils.smoothstep(scrollP, 0.04, 0.26));

      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, goalX, 0.06);
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, goalY, 0.06);
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, goalScale, 0.06));
      uniforms.uOpacity.value = THREE.MathUtils.lerp(
        uniforms.uOpacity.value,
        goalOpacity,
        0.07
      );

      // Strong, unmistakable 3D head-turn tracking cursor left / right / up / down!
      if (!prefersReduced) {
        mesh.rotation.y = THREE.MathUtils.lerp(
          mesh.rotation.y,
          mouse.x * 0.34,
          0.1
        );
        mesh.rotation.x = THREE.MathUtils.lerp(
          mesh.rotation.x,
          -mouse.y * 0.22,
          0.1
        );
        sparks.rotation.y += 0.0007;
        sparks.position.x = -mouse.x * 0.2;
        sparks.position.y = mouse.y * 0.14;
      }

      uniforms.uTime.value = t;
      uniforms.uMouse.value.set(mouse.x, mouse.y);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      planeGeo.dispose();
      material.dispose();
      texture.dispose();
      sGeo.dispose();
      sMatDispose(sparks);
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
          src="/character/swechchha-robot.jpg"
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

function sMatDispose(points: THREE.Points) {
  const mat = points.material;
  if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
  else mat.dispose();
}
