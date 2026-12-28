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

    // Gentle, realistic 3D parallax offset (no warping/stretching!)
    uv -= uMouse * (vDepth * 0.045);

    // Smooth edge mask instead of harsh cut/discard
    float inBounds = smoothstep(0.0, 0.03, uv.x) * smoothstep(1.0, 0.97, uv.x)
                   * smoothstep(0.0, 0.03, uv.y) * smoothstep(1.0, 0.97, uv.y);
    vec2 safeUv = clamp(uv, 0.001, 0.999);

    vec4 tex = texture2D(uTexture, safeUv);
    vec3 col = tex.rgb;

    // Detect luminous Acid Yellow (#E8FF3B) & Emerald Green (#10E88A) cybernetic circuitry veins!
    float greenDominance = max(0.0, col.g - max(col.r * 0.85, col.b));
    float yellowGlow = max(0.0, min(col.r, col.g) - col.b * 1.15);
    float circuitMask = smoothstep(0.12, 0.42, greenDominance + yellowGlow * 0.85);

    float pulse = 0.75 + 0.45 * sin(uTime * 2.8 - safeUv.y * 10.0);
    float wave = smoothstep(0.84, 1.0, sin(uTime * 1.65 - safeUv.y * 14.0 + abs(safeUv.x - 0.5) * 6.0));
    col += mix(vec3(0.06, 0.91, 0.54), vec3(0.91, 1.0, 0.23), 0.5 + 0.5 * sin(uTime + safeUv.y * 6.0))
      * circuitMask * (pulse * 0.26 + wave * 0.52);

    // Subtle soft studio rim gleam following cursor direction
    float sheen = smoothstep(0.6, 0.0, length(safeUv - (vec2(0.5, 0.58) + uMouse * 0.08)));
    col += vec3(0.92, 1.0, 0.9) * sheen * 0.028;

    // Wide seamless vignette melting cleanly into deep obsidian-green #060907
    float vigX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float vigY = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    float radial = smoothstep(0.82, 0.34, length((vUv - vec2(0.5, 0.52)) * vec2(1.04, 0.98)));
    float alpha = inBounds * vigX * vigY * radial * uOpacity;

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
    const texture = loader.load("/character/android-face.jpg");
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    // Match 3:4 portrait aspect ratio with comfortable framing margin
    const planeGeo = new THREE.PlaneGeometry(2.34, 3.12, 96, 96);
    const uniforms = {
      uTexture: { value: texture },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uOpacity: { value: 0.98 },
      uZoom: { value: 1.08 },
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

    // Precision spatial HUD orbital rings + high-DPI architectural tech nodes
    const orbitSystem = new THREE.Group();
    scene.add(orbitSystem);

    const createOrbitRing = (
      rx: number,
      ry: number,
      tiltX: number,
      tiltZ: number,
      color: number,
      opacity: number,
      dashed = false
    ) => {
      const segs = 128;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = dashed
        ? new THREE.LineDashedMaterial({
            color,
            transparent: true,
            opacity,
            dashSize: 0.08,
            gapSize: 0.07,
            depthWrite: false,
          })
        : new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity,
            depthWrite: false,
          });
      const ring = new THREE.LineLoop(geo, mat);
      if (dashed) ring.computeLineDistances();
      ring.rotation.x = tiltX;
      ring.rotation.z = tiltZ;
      return { ring, geo, mat };
    };

    const ringPrimary = createOrbitRing(0.84, 0.68, 0.42, -0.18, 0x10e88a, 0.16);
    const ringSecondary = createOrbitRing(0.92, 0.56, -0.52, 0.24, 0xe8ff3b, 0.13, true);
    orbitSystem.add(ringPrimary.ring, ringSecondary.ring);

    type GlyphKind = "react" | "nextjs" | "typescript" | "node" | "fastapi" | "rag";

    const drawVectorIcon = (
      ctx: CanvasRenderingContext2D,
      kind: GlyphKind,
      cx: number,
      cy: number,
      accent: string
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (kind === "react") {
        // 3 tilted atomic orbits + nucleus
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI) / 3);
          ctx.beginPath();
          ctx.ellipse(0, 0, 22, 8.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === "nextjs") {
        // Minimal monochrome N mark inside hairline circle
        ctx.beginPath();
        ctx.arc(0, 0, 19, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.65)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-7, 8.5);
        ctx.lineTo(-7, -8.5);
        ctx.lineTo(9.5, 11.5);
        ctx.moveTo(7, -8.5);
        ctx.lineTo(7, 2.5);
        ctx.stroke();
      } else if (kind === "typescript") {
        // Precision chamfered frame + clean geometric TS monogram
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-18, -11);
        ctx.lineTo(-11, -18);
        ctx.lineTo(18, -18);
        ctx.lineTo(18, 11);
        ctx.lineTo(11, 18);
        ctx.lineTo(-18, 18);
        ctx.closePath();
        ctx.stroke();
        ctx.font = "700 18px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("TS", 0, 1.5);
      } else if (kind === "node") {
        // Isometric wireframe hexagon cube
        const r = 19;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 3;
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(0, 0);
        ctx.lineTo(Math.cos(Math.PI / 6) * r, Math.sin(Math.PI / 6) * r);
        ctx.moveTo(0, 0);
        ctx.lineTo(-Math.cos(Math.PI / 6) * r, Math.sin(Math.PI / 6) * r);
        ctx.stroke();
      } else if (kind === "fastapi") {
        // Crisp circle + precision bolt vector
        ctx.beginPath();
        ctx.arc(0, 0, 18.5, 0, Math.PI * 2);
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(2.5, -10.5);
        ctx.lineTo(-7, 1.5);
        ctx.lineTo(0.5, 1.5);
        ctx.lineTo(-2.5, 10.5);
        ctx.lineTo(7, -1.5);
        ctx.lineTo(-0.5, -1.5);
        ctx.closePath();
        ctx.fill();
      } else if (kind === "rag") {
        // Neural constellation graph (5 connected nodes)
        const nodes: [number, number][] = [
          [-15, -7],
          [0, -15],
          [15, -5],
          [-9, 13],
          [12, 12],
        ];
        const edges: [number, number][] = [
          [0, 1],
          [1, 2],
          [0, 3],
          [1, 3],
          [1, 4],
          [2, 4],
          [3, 4],
        ];
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "rgba(16, 232, 138, 0.72)";
        for (const [a, b] of edges) {
          ctx.beginPath();
          ctx.moveTo(nodes[a][0], nodes[a][1]);
          ctx.lineTo(nodes[b][0], nodes[b][1]);
          ctx.stroke();
        }
        for (let i = 0; i < nodes.length; i++) {
          ctx.beginPath();
          ctx.arc(nodes[i][0], nodes[i][1], i === 1 ? 3.8 : 2.8, 0, Math.PI * 2);
          ctx.fillStyle = i === 1 ? "#E8FF3B" : accent;
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const makeDevNode = (
      kind: GlyphKind,
      label: string,
      meta: string,
      accent: string,
      widthScale = 0.52
    ) => {
      const w = 512;
      const h = 160;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, w, h);

        // Sleek chamfered dark glass HUD plate (no chunky cartoon pill border)
        const x0 = 18;
        const y0 = 24;
        const bw = w - 36;
        const bh = h - 48;
        const cut = 18;

        ctx.beginPath();
        ctx.moveTo(x0 + cut, y0);
        ctx.lineTo(x0 + bw, y0);
        ctx.lineTo(x0 + bw, y0 + bh - cut);
        ctx.lineTo(x0 + bw - cut, y0 + bh);
        ctx.lineTo(x0, y0 + bh);
        ctx.lineTo(x0, y0 + cut);
        ctx.closePath();

        const grad = ctx.createLinearGradient(x0, y0, x0 + bw, y0 + bh);
        grad.addColorStop(0, "rgba(8, 13, 10, 0.84)");
        grad.addColorStop(1, "rgba(6, 9, 7, 0.62)");
        ctx.fillStyle = grad;
        ctx.fill();

        // Hairline precision perimeter
        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Minimal L-bracket corner accents
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x0, y0 + cut + 14);
        ctx.lineTo(x0, y0 + cut);
        ctx.lineTo(x0 + cut, y0);
        ctx.lineTo(x0 + cut + 18, y0);
        ctx.moveTo(x0 + bw, y0 + bh - cut - 14);
        ctx.lineTo(x0 + bw, y0 + bh - cut);
        ctx.lineTo(x0 + bw - cut, y0 + bh);
        ctx.lineTo(x0 + bw - cut - 18, y0 + bh);
        ctx.stroke();

        // Subtle icon divider chamber
        ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x0 + 106, y0 + 20);
        ctx.lineTo(x0 + 106, y0 + bh - 20);
        ctx.stroke();

        // Precision vector icon
        drawVectorIcon(ctx, kind, x0 + 54, y0 + bh / 2, accent);

        // Status telemetry micro-dot + tracked label + meta tag
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(x0 + 134, y0 + 40, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillStyle = "rgba(212, 223, 216, 0.65)";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(meta, x0 + 148, y0 + 41);

        ctx.font = "700 38px system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(label, x0 + 130, y0 + 79);
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = 4;

      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const heightScale = widthScale * (h / w);
      sprite.scale.set(widthScale, heightScale, 1);
      return { sprite, tex, mat, baseW: widthScale, baseH: heightScale };
    };

    const devNodes = [
      { ...makeDevNode("react", "REACT", "UI · v19", "#10E88A", 0.48), angle: 0.15, rx: 0.82, ry: 0.66, speed: 0.14, zAmp: 0.34, tilt: 0.18 },
      { ...makeDevNode("nextjs", "NEXT.JS", "SSR · APP", "#FFFFFF", 0.5), angle: 1.2, rx: 0.88, ry: 0.72, speed: 0.14, zAmp: 0.36, tilt: -0.14 },
      { ...makeDevNode("typescript", "TYPESCRIPT", "STRICT", "#E8FF3B", 0.54), angle: 2.24, rx: 0.85, ry: 0.62, speed: 0.14, zAmp: 0.3, tilt: 0.1 },
      { ...makeDevNode("node", "NODE · API", "REST / GQL", "#10E88A", 0.52), angle: 3.3, rx: 0.9, ry: 0.64, speed: 0.14, zAmp: 0.34, tilt: -0.16 },
      { ...makeDevNode("fastapi", "FASTAPI", "PYTHON", "#E8FF3B", 0.5), angle: 4.35, rx: 0.84, ry: 0.7, speed: 0.14, zAmp: 0.32, tilt: 0.2 },
      { ...makeDevNode("rag", "LLM · RAG", "GEN AI", "#FFFFFF", 0.5), angle: 5.4, rx: 0.87, ry: 0.6, speed: 0.14, zAmp: 0.34, tilt: -0.12 },
    ];
    devNodes.forEach((n) => orbitSystem.add(n.sprite));

    // Hairline dynamic radial tether connectors from inner ring to each orbiting HUD node
    const tetherPositions = new Float32Array(devNodes.length * 2 * 3);
    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute("position", new THREE.BufferAttribute(tetherPositions, 3));
    const tetherMat = new THREE.LineBasicMaterial({
      color: 0x10e88a,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const tethers = new THREE.LineSegments(tetherGeo, tetherMat);
    orbitSystem.add(tethers);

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

      // Hero: clean well-framed face close-up on the right -> subtly reveals full ceramic shoulders on scroll
      const goalZoom = THREE.MathUtils.lerp(1.08, 0.96, revealT);
      const goalFocusY = THREE.MathUtils.lerp(0.56, 0.5, revealT);

      uniforms.uZoom.value = THREE.MathUtils.lerp(uniforms.uZoom.value, goalZoom, 0.06);
      uniforms.uFocus.value.set(
        0.5,
        THREE.MathUtils.lerp(uniforms.uFocus.value.y, goalFocusY, 0.06)
      );

      // Compute responsive X position cleanly inside viewport right edge (zero cropping on any laptop width!)
      const halfWorldWidth = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z * camera.aspect;
      const heroX = Math.min(1.12, halfWorldWidth * 0.52);
      const scrolledX = Math.min(1.3, halfWorldWidth * 0.6);

      const goalX = mobile ? 0 : THREE.MathUtils.lerp(heroX, scrolledX, revealT);
      const goalY = mobile ? 0.14 : THREE.MathUtils.lerp(0.0, -0.06, revealT);
      const goalScale = mobile ? 0.66 : THREE.MathUtils.lerp(0.86, 0.8, revealT);
      const goalOpacity = mobile
        ? THREE.MathUtils.lerp(0.42, 0.18, revealT)
        : THREE.MathUtils.lerp(0.98, 0.42, THREE.MathUtils.smoothstep(scrollP, 0.04, 0.28));

      // Subtle damped horizontal/vertical cursor float (stays nicely anchored, never drifts off-screen!)
      const driftX = mobile || prefersReduced ? 0 : mouse.x * 0.06;
      const driftY = mobile || prefersReduced ? 0 : mouse.y * 0.04;

      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, goalX + driftX, 0.07);
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, goalY + driftY, 0.07);
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, goalScale, 0.06));
      uniforms.uOpacity.value = THREE.MathUtils.lerp(
        uniforms.uOpacity.value,
        goalOpacity,
        0.07
      );

      // Refined, distortion-free 3D tilt (never warps the face when cursor moves left/right!)
      if (!prefersReduced) {
        mesh.rotation.y = THREE.MathUtils.lerp(
          mesh.rotation.y,
          mouse.x * 0.095,
          0.08
        );
        mesh.rotation.x = THREE.MathUtils.lerp(
          mesh.rotation.x,
          -mouse.y * 0.06,
          0.08
        );
        sparks.rotation.y += 0.0006;
        sparks.position.x = -mouse.x * 0.14;
        sparks.position.y = mouse.y * 0.1;
      }

      // Orbit precision spatial HUD nodes & rings cleanly inside the viewport perimeter
      orbitSystem.position.set(mesh.position.x, mesh.position.y + 0.04, 0);
      const maxFitScale = mobile
        ? 0.62
        : Math.max(0.68, Math.min(0.92, (halfWorldWidth - mesh.position.x) / 1.18));
      const gScale = mobile
        ? 0.6
        : THREE.MathUtils.lerp(maxFitScale, maxFitScale * 0.86, revealT);
      orbitSystem.scale.setScalar(gScale);
      const baseOrbitOpacity = mobile
        ? 0.44
        : THREE.MathUtils.lerp(0.96, 0.22, THREE.MathUtils.smoothstep(scrollP, 0.04, 0.28));

      if (!prefersReduced) {
        ringPrimary.ring.rotation.z = -0.18 + t * 0.04;
        ringSecondary.ring.rotation.z = 0.24 - t * 0.055;
      }
      ringPrimary.mat.opacity = baseOrbitOpacity * 0.2;
      ringSecondary.mat.opacity = baseOrbitOpacity * 0.16;
      tetherMat.opacity = baseOrbitOpacity * 0.24;

      const tAttr = tetherGeo.getAttribute("position") as THREE.BufferAttribute;
      const tArr = tAttr.array as Float32Array;

      devNodes.forEach((n, idx) => {
        const a = n.angle + (prefersReduced ? 0 : t * n.speed);
        const x = Math.cos(a) * n.rx;
        const y = Math.sin(a) * n.ry + Math.sin(a + n.tilt) * 0.05;
        const z = Math.sin(a) * n.zAmp;

        n.sprite.position.set(x, y, z);

        // Depth-aware perspective fade & scale + soft clearance over center face
        const depthNorm = (z / n.zAmp + 1) * 0.5; // 0 (back) -> 1 (front)
        const faceClearance = THREE.MathUtils.smoothstep(Math.abs(x), 0.12, 0.52);
        const centerFade = z > 0 ? THREE.MathUtils.lerp(0.32, 1.0, faceClearance) : 1.0;
        const sFactor = THREE.MathUtils.lerp(0.84, 1.0, depthNorm);
        n.sprite.scale.set(n.baseW * sFactor, n.baseH * sFactor, 1);
        n.mat.opacity =
          baseOrbitOpacity * THREE.MathUtils.lerp(0.4, 0.96, depthNorm) * centerFade;

        // Connect subtle radial hairline tick from inner ring toward the orbiting node
        const base = idx * 6;
        const innerR = 0.66;
        tArr[base] = x * innerR;
        tArr[base + 1] = y * innerR;
        tArr[base + 2] = z * innerR;
        tArr[base + 3] = x * 0.9;
        tArr[base + 4] = y * 0.9;
        tArr[base + 5] = z * 0.9;
      });
      tAttr.needsUpdate = true;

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
      ringPrimary.geo.dispose();
      ringPrimary.mat.dispose();
      ringSecondary.geo.dispose();
      ringSecondary.mat.dispose();
      tetherGeo.dispose();
      tetherMat.dispose();
      devNodes.forEach((n) => {
        n.tex.dispose();
        n.mat.dispose();
      });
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
          src="/character/android-face.jpg"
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
