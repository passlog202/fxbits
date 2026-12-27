'use client';
import { useEffect, useRef } from 'react';

const FS = `precision highp float;uniform vec2 r,m;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+11.7;a*=.5;}return v;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec3 col=mix(vec3(.012,.02,.05),vec3(.03,.05,.11),uv.y+.5);
  vec2 g=floor(gl_FragCoord.xy/3.);float s=h(g);
  if(s>.997)col+=vec3(.8,.9,1.)*(.35+.65*abs(sin(t*1.5+s*40.)));
  float warp=fbm(vec2(uv.x*1.5+t*.035,uv.y*2.4-t*.02));
  for(int i=0;i<3;i++){float fi=float(i);
    float c=.30-fi*.24+.16*sin(uv.x*1.4+t*.16+fi*2.1)+(m.y-.5)*.45
           +(warp-.5)*.75+(m.x-.5)*.10*sin(fi*3.+uv.x*2.);
    float d=uv.y-c;
    float band=exp(-abs(d)*(5.5+fi*1.6))*smoothstep(-.55,.25,d);
    float rays=.55+.45*sin(uv.x*34.+warp*14.-t*.7+fi*4.);
    vec3 ac=mix(vec3(.05,1.,.55),vec3(.1,.55,1.),fi*.45);
    ac=mix(ac,vec3(.62,.25,1.),smoothstep(.05,.55,d)*.75);
    col+=ac*band*rays*(.34-fi*.07);}
  col*=1.-.38*dot(uv,uv);
  gl_FragColor=vec4(col,1.);}`;

export default function ShaderAuroraPro({ speed = 1 }: { speed?: number }) {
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
    let mx = 0.5, my = 0.62, tx = 0.5, ty = 0.62;
    const frame = (now: number): void => {
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;
      gl.uniform2f(locR, cv.width, cv.height);
      gl.uniform2f(locM, mx, my);
      gl.uniform1f(locT, reduced ? 8 : now * 0.001 * speed);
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
