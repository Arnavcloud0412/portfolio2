"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Quick Info backdrop — signal / aurora field.
 * Shares black + lime DNA with Work's liquid field, but different motion language:
 * soft curtains, faint grid, slow radar arcs (ops / station vibe).
 */

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float t = u_time * 0.12;

  // Vertical aurora curtains (not oil-slick warp)
  float curtain = fbm(vec2(p.x * 2.2 + t * 0.35, p.y * 0.55 - t * 0.15));
  float curtain2 = fbm(vec2(p.x * 3.1 - t * 0.25, p.y * 0.8 + 2.0));
  float sheets = pow(smoothstep(0.35, 0.85, curtain), 1.6);
  float sheets2 = pow(smoothstep(0.4, 0.9, curtain2), 2.0);

  // Soft horizon glow
  float horizon = exp(-pow((p.y + 0.15) * 2.4, 2.0)) * 0.55;

  // Radar rings from lower-right (station / coordinates cue)
  vec2 rp = p - vec2(0.72, -0.55);
  float rd = length(rp);
  float rings = 0.0;
  rings += smoothstep(0.02, 0.0, abs(fract(rd * 3.2 - t * 0.4) - 0.5) - 0.46);
  rings += smoothstep(0.018, 0.0, abs(fract(rd * 5.5 - t * 0.25) - 0.5) - 0.47);
  rings *= smoothstep(1.2, 0.15, rd);

  // Sweep arm
  float ang = atan(rp.y, rp.x);
  float sweep = smoothstep(0.12, 0.0, abs(fract((ang / 6.28318) - t * 0.08) - 0.5) - 0.48);
  sweep *= smoothstep(1.1, 0.05, rd) * 0.55;

  // Faint technical grid
  vec2 guv = uv * vec2(18.0, 12.0);
  float grid = max(
    smoothstep(0.04, 0.0, abs(fract(guv.x) - 0.5)),
    smoothstep(0.04, 0.0, abs(fract(guv.y) - 0.5))
  );
  grid *= 0.07 * (0.35 + 0.65 * sheets);

  // Palette: deep ink + acid lime + cool teal (connected to Work, not the same mix)
  vec3 ink = vec3(0.02, 0.025, 0.03);
  vec3 lime = vec3(0.81, 1.0, 0.0);
  vec3 teal = vec3(0.15, 0.55, 0.5);
  vec3 mist = vec3(0.35, 0.42, 0.48);

  vec3 col = ink;
  col += lime * sheets * 0.22;
  col += teal * sheets2 * 0.16;
  col += mist * horizon * 0.2;
  col += lime * rings * 0.35;
  col += lime * sweep * 0.4;
  col += lime * grid;

  // Vignette for type
  float vig = smoothstep(1.45, 0.25, length(p * vec2(1.05, 0.9)));
  col *= vig;

  float g = hash(gl_FragCoord.xy + floor(t * 20.0)) * 0.03;
  col += g;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function InfoWebGLField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");

    let raf = 0;
    const start = performance.now();
    let visible = true;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const frame = (now: number) => {
      if (!visible) {
        running = false;
        return;
      }
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) startLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [reduce]);

  if (reduce) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_80%,rgba(207,255,0,0.08),transparent_50%),linear-gradient(105deg,rgba(20,40,45,0.5),transparent_45%),radial-gradient(ellipse_50%_40%_at_20%_30%,rgba(207,255,0,0.06),transparent_55%)] ${className}`}
        aria-hidden
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    />
  );
}
