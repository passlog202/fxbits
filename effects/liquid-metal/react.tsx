'use client';
import { useEffect, useRef } from 'react';

const FS = `precision highp float;uniform vec2 r,m;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.07+9.2;a*=.5;}return v;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 mp=(m-.5)*vec2(r.x/r.y,1.);
  float md=length(uv-mp);
  vec2 p=uv*1.7;
  vec2 warp=vec2(fbm(p+t*.06),fbm(p+5.2-t*.05));
  p+=(warp-.5)*1.9+(uv-mp)*.55*exp(-md*2.6)*sin(md*14.-t*2.6);
  float v=fbm(p*1.35+warp*1.4);
  float shade=.5+.5*sin(v*12.56-t*.35);
  vec3 col=mix(vec3(.035,.045,.065),vec3(.42,.47,.55),smoothstep(.08,.62,shade));
  col=mix(col,vec3(.93,.96,1.),pow(smoothstep(.62,1.,shade),2.2));
  float line=1.-smoothstep(0.,.055,abs(fract(v*7.+warp.x*.6)-.5));
  col+=vec3(.75,.83,.95)*line*.5;
  col+=vec3(.25,.4,.75)*pow(1.-shade,3.)*.35;
  col+=vec3(.55,.3,.5)*pow(shade,5.)*.22;
  col+=vec3(.9,.95,1.)*exp(-md*3.2)*.20;
  col*=1.-.30*dot(uv,uv);
  gl_FragColor=vec4(col,1.);}`;

export default function LiquidMetal({ speed = 1 }: { speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext('webgl');
    if (!gl) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compile = (type: number, src: string): WebGLShader => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, compile(gl.VERTEX_SHADER,
      'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    const locR = gl.getUniformLocation(pr, 'r');
    const locM = gl.getUniformLocation(pr, 'm');
    const locT = gl.getUniformLocation(pr, 't');
    let raf = 0;
    let visible = true;
    let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
    const frame = (now: number): void => {
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      gl.uniform2f(locR, cv.width, cv.height);
      gl.uniform2f(locM, mx, my);
      gl.uniform1f(locT, reduced ? 6 : now * 0.001 * speed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };
    const resize = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 768 ? 1 : 1.5);
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      gl.viewport(0, 0, cv.width, cv.height);
      if (reduced) frame(0);
    };
    const onMove = (e: PointerEvent): void => {
      tx = e.clientX / innerWidth;
      ty = 1 - e.clientY / innerHeight;
    };
    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', onMove);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    if (reduced) frame(0);
    else raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
    };
  }, [speed]);
  return <canvas ref={ref} aria-hidden="true"
    style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: -1 }} />;
}
