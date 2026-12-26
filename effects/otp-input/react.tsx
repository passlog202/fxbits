'use client';
import { useRef, useState } from 'react';
export default function OtpInput({ length = 6 }: { length?: number }) {
  const [vals, setVals] = useState<string[]>(Array(length).fill(''));
  const refs = useRef<(HTMLInputElement|null)[]>([]);
  const set = (i: number, ch: string) => setVals(v => v.map((x,k)=>k===i?ch:x));
  return (<>
    <style>{`.fx-otp .row{display:flex;gap:10px;justify-content:center}
      .fx-otp input{width:52px;height:62px;text-align:center;font-size:26px;font-weight:700;border-radius:14px;border:1px solid #2a3550;background:#121722;color:#e6e9f0;outline:none;transition:border-color .2s,transform .2s,box-shadow .2s}
      .fx-otp input:focus{border-color:#4f7cff;transform:translateY(-3px);box-shadow:0 10px 24px rgba(79,124,255,.25)}
      .fx-otp input.filled{border-color:#3d5a99}
      @media (max-width:420px){.fx-otp input{width:44px;height:54px;font-size:22px}.fx-otp .row{gap:7px}}
      @media (prefers-reduced-motion: reduce){.fx-otp input{transition:none}}`}</style>
    <div className="fx-otp"><div className="row">
      {vals.map((v,i)=><input key={i} ref={el=>{refs.current[i]=el;}} value={v} maxLength={1}
        inputMode="numeric" autoComplete={i===0?'one-time-code':'off'} aria-label={`第${i+1}位`}
        className={v?'filled':''}
        onChange={e=>{ const ch=e.target.value.replace(/\D/g,'').slice(-1); set(i,ch);
          if(ch&&i<length-1)refs.current[i+1]?.focus(); }}
        onKeyDown={e=>{ if(e.key==='Backspace'&&!v&&i>0){refs.current[i-1]?.focus();set(i-1,'');}
          if(e.key==='ArrowLeft'&&i>0)refs.current[i-1]?.focus();
          if(e.key==='ArrowRight'&&i<length-1)refs.current[i+1]?.focus(); }}
        onPaste={e=>{ e.preventDefault();
          const text=e.clipboardData.getData('text').replace(/\D/g,'');
          setVals(prev=>prev.map((x,k)=>k>=i&&text[k-i]?text[k-i]:x));
          refs.current[Math.min(length-1,i+text.length)]?.focus(); }}/>)}
    </div></div></>);
}
