'use client';
import { useEffect, useRef, useState } from 'react';

const N = 72;
const NOTES: number[] = [220, 261.63, 329.63, 392, 440, 523.25, 659.25, 783.99];
const SEQ: number[] = [0, 2, 4, 5, 7, 5, 4, 2];

export default function AudioVisualizer() {
  const ref = useRef<HTMLCanvasElement>(null);
  const toggleRef = useRef<() => void>(() => {});
  const [live, setLive] = useState<boolean>(false);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, visible = true, step = 0, timer = 0;
    const vals = new Float32Array(N), caps = new Float32Array(N);
    let ac: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let freq: Uint8Array<ArrayBuffer> | null = null;
    const resize = (): void => { cv.width = innerWidth; cv.height = innerHeight; };
    const simulated = (t: number): void => {
      const beat = Math.exp(-((t * .9) % 1) * 5);
      for (let i = 0; i < N; i++) {
        const f = i / N;
        const v = .34 + .26 * Math.sin(t * 2.1 + i * .42)
          + .18 * Math.sin(t * 3.7 - i * .23)
          + .3 * beat * (1 - f) + .12 * Math.sin(t * 9 + i * 1.7) * f;
        vals[i] += (Math.max(.04, Math.min(1, v)) - vals[i]) * .35;
      }
    };
    const real = (): void => {
      if (!analyser || !freq) return;
      analyser.getByteFrequencyData(freq);
      for (let i = 0; i < N; i++) {
        const idx = 2 + Math.floor(Math.pow(i / N, 1.6) * 96);
        const v = Math.min(1, freq[idx] / 215);
        vals[i] += (v - vals[i]) * (v > vals[i] ? .65 : .18);
      }
    };
    const draw = (ms: number): void => {
      raf = 0; const t = ms / 1000;
      if (analyser) real(); else simulated(t);
      ctx.clearRect(0, 0, cv.width, cv.height);
      const cx = cv.width / 2, cy = cv.height * .52;
      const R = Math.min(cv.width, cv.height) * .21;
      const bass = (vals[2] + vals[4] + vals[6]) / 3;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.7);
      glow.addColorStop(0, `rgba(124,108,255,${.28 + bass * .4})`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.7, 0, 7); ctx.fill();
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2 - Math.PI / 2, v = vals[i];
        caps[i] = Math.max(v, caps[i] - .006);
        const len = 8 + v * R * .95, hue = 190 + i / N * 150;
        ctx.strokeStyle = `hsl(${hue} 95% ${58 + v * 22}%)`;
        ctx.lineWidth = Math.max(3, R * .045); ctx.lineCap = 'round';
        ctx.shadowColor = `hsl(${hue} 95% 65%)`; ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.lineTo(cx + Math.cos(a) * (R + len), cy + Math.sin(a) * (R + len));
        ctx.stroke();
        const cr = R + 10 + caps[i] * R * .95;
        ctx.fillStyle = '#fff'; ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * cr, cy + Math.sin(a) * cr, 2.2, 0, 7); ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(cx, cy, R * (.72 + bass * .14), 0, 7);
      ctx.fillStyle = 'rgba(13,18,36,.92)'; ctx.fill();
      ctx.strokeStyle = 'rgba(160,190,255,.5)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#e6e9f0'; ctx.font = `${R * .42}px system-ui`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('♪', cx, cy + 2);
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    const note = (): void => {
      if (!ac || !analyser) return;
      const t = ac.currentTime;
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = step % 8 < 4 ? 'triangle' : 'sine';
      osc.frequency.value = NOTES[SEQ[step % 8]] * (step % 16 >= 8 ? 2 : 1); step++;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(.5, t + .02);
      g.gain.exponentialRampToValueAtTime(.001, t + .55);
      osc.connect(g); g.connect(analyser);
      osc.start(t); osc.stop(t + .6);
      osc.onended = (): void => { osc.disconnect(); g.disconnect(); };
    };
    const toggle = async (): Promise<void> => { // 音频只能由用户手势启动
      if (ac) {
        clearInterval(timer); await ac.close();
        ac = null; analyser = null; freq = null; setLive(false); return;
      }
      ac = new AudioContext();
      analyser = ac.createAnalyser();
      analyser.fftSize = 256; analyser.smoothingTimeConstant = .78;
      const master = ac.createGain(); master.gain.value = .16;
      analyser.connect(master); master.connect(ac.destination);
      freq = new Uint8Array(analyser.frequencyBinCount);
      await ac.resume(); note(); timer = window.setInterval(note, 215);
      setLive(true);
    };
    toggleRef.current = (): void => { void toggle(); };
    resize(); addEventListener('resize', resize);
    if (reduced) { simulated(1.2); draw(1200); }
    else raf = requestAnimationFrame(draw);
    const io = new IntersectionObserver(([e]: IntersectionObserverEntry[]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf); raf = 0;
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener('resize', resize);
      clearInterval(timer);
      if (ac) void ac.close();
    };
  }, []);
  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden', color: '#e6e9f0',
      background: 'radial-gradient(900px 640px at 50% 45%,#141c38,#0b0e14 68%)' }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0 }} />
      <main style={{ position: 'relative', minHeight: '100vh', display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
        padding: '7vh 24px 6vh', boxSizing: 'border-box' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(32px,6vw,54px)', margin: 0, textAlign: 'center' }}>音频可视化</h1>
          <p style={{ color: '#9fb0d0', textAlign: 'center' }}>默认模拟频谱驱动；点按钮开启真实合成音频</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#7dd3fc', fontSize: 14 }}>
            {live ? '当前模式：真实音频（WebAudio 合成 + AnalyserNode）' : '当前模式：模拟频谱（无声）'}</p>
          <button type="button" onClick={(): void => toggleRef.current()}
            style={{ font: 'inherit', fontWeight: 700, border: 0, borderRadius: 999,
              padding: '14px 32px', cursor: 'pointer',
              background: 'linear-gradient(90deg,#38bdf8,#a78bfa)',
              boxShadow: '0 0 32px rgba(124,108,255,.55)' }}>
            {live ? '⏸ 停止真实音频' : '▶ 开启真实音频（合成琶音）'}</button>
        </div>
      </main>
    </div>
  );
}
