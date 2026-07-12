import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

/**
 * Lightweight WebGL animated grid/streaks background using OGL.
 * - Single fullscreen triangle + fragment shader (no geometry cost)
 * - Reduces detail on mobile & respects prefers-reduced-motion
 * - Scroll progress (0..1) drives color/motion via a uniform, updated by parent via CSS var? we read window.scrollY here.
 */
export function AnimatedLinesBackground({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const renderer = new Renderer({
      alpha: true,
      antialias: false,
      dpr: Math.min(window.devicePixelRatio, isMobile ? 1 : 1.5),
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    el.appendChild(gl.canvas);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";

    const vertex = /* glsl */ `
      attribute vec2 position;
      void main() { gl_Position = vec4(position, 0.0, 1.0); }
    `;

    const fragment = /* glsl */ `
      precision highp float;
      uniform float uTime;
      uniform float uScroll;
      uniform vec2  uResolution;
      uniform float uDensity;
      uniform float uIntensity;

      // color palette: azure dark -> light cyan
      vec3 palette(float t) {
        vec3 a = vec3(0.00, 0.19, 0.32);  // #003152
        vec3 b = vec3(0.68, 0.87, 0.95);  // #ADDFF1
        vec3 c = vec3(0.04, 0.29, 0.45);  // mid azure
        return mix(mix(a, c, smoothstep(0.0, 0.6, t)), b, smoothstep(0.5, 1.0, t));
      }

      float lineMask(float x, float w) {
        return smoothstep(w, 0.0, abs(x));
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution.xy;
        vec2 p = uv * 2.0 - 1.0;
        p.x *= uResolution.x / uResolution.y;

        // scroll shifts the whole grid & rotates slightly
        float rot = 0.08 + uScroll * 0.35;
        float c = cos(rot), s = sin(rot);
        p = mat2(c, -s, s, c) * p;

        // moving diagonal streaks
        float t = uTime * 0.06 + uScroll * 1.5;
        float streaks = 0.0;
        for (float i = 0.0; i < 5.0; i++) {
          float off = i * 0.37 + t;
          float pos = fract(p.x * 0.6 + p.y * 0.25 + off) - 0.5;
          streaks += lineMask(pos, 0.02) * (0.4 + 0.6 * sin(i + t * 2.0));
        }

        // faint grid
        vec2 g = fract(p * uDensity) - 0.5;
        float grid = min(lineMask(g.x, 0.02), lineMask(g.y, 0.02));

        float m = clamp(streaks * 0.9 + grid * 0.35, 0.0, 1.5);
        vec3 col = palette(clamp(uScroll * 0.9 + 0.05 + streaks * 0.2, 0.0, 1.0));
        float alpha = m * uIntensity * 0.55;
        gl_FragColor = vec4(col, alpha);
      }
    `;

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uResolution: { value: [1, 1] },
        uDensity: { value: isMobile ? 6.0 : 10.0 },
        uIntensity: { value: intensity },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let scrollTarget = 0;
    let scrollCurrent = 0;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let rafId = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!prefersReduced) {
        program.uniforms.uTime.value += dt * 0.001;
      }
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.08;
      program.uniforms.uScroll.value = scrollCurrent;
      renderer.render({ scene: mesh });
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    />
  );
}
