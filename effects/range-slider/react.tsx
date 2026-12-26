'use client';
import { useState } from 'react';
export default function RangeSlider({ min = 0, max = 100, initial = 60 }:
  { min?: number; max?: number; initial?: number }) {
  const [v, setV] = useState(initial);
  const p = (v - min) / (max - min) * 100;
  return (<>
    <style>{`.fx-range{position:relative;padding-top:38px}
      .fx-range .bubble{position:absolute;top:0;transform:translateX(-50%);padding:4px 12px;border-radius:999px;background:#4f7cff;color:#fff;font-size:13px;font-weight:700;white-space:nowrap}
      .fx-range input{width:100%;appearance:none;-webkit-appearance:none;height:8px;border-radius:4px;outline:none;cursor:pointer}
      .fx-range input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid #4f7cff;box-shadow:0 4px 14px rgba(79,124,255,.5)}
      .fx-range input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid #4f7cff}`}</style>
    <div className="fx-range">
      <span className="bubble" style={{ left: `calc(${p}% + ${12 - p * .24}px)` }}>{v}</span>
      <input type="range" min={min} max={max} value={v} aria-label="音量"
        onChange={e=>setV(Number(e.target.value))}
        style={{ background: `linear-gradient(90deg,#4f7cff,#7a4fff ${p}%,#232c42 ${p}%)` }}/>
    </div></>);
}
