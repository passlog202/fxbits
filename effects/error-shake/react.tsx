'use client';
import { useRef, useState } from 'react';
export default function ErrorShake() {
  const [bad, setBad] = useState(false); const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false); const inputRef = useRef<HTMLInputElement>(null);
  const submit = (e: React.FormEvent) => { e.preventDefault();
    if (inputRef.current?.value.trim() === 'fxbits') { setBad(false); setOk(true); setMsg('✓ 邀请码正确'); return; }
    setOk(false); setMsg('邀请码不正确，再检查一下');
    setBad(false); requestAnimationFrame(()=>{ setBad(true); inputRef.current?.focus(); }); };
  return (<>
    <style>{`.fx-err input{width:100%;box-sizing:border-box;padding:14px;border-radius:12px;border:1px solid #2a3550;background:#121722;color:#e6e9f0;font-size:16px;outline:none}
      .fx-err input.bad{border-color:#ff5470;box-shadow:0 0 0 3px rgba(255,84,112,.2);animation:fx-shake .45s ease}
      @keyframes fx-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
      @media (prefers-reduced-motion: reduce){.fx-err input.bad{animation:none}}`}</style>
    <form className="fx-err" onSubmit={submit} noValidate>
      <input ref={inputRef} className={bad?'bad':''} placeholder="正确邀请码是 fxbits"
        onInput={()=>setBad(false)}/>
      <div role="alert" style={{color:ok?'#2fd48c':'#ff8299',fontSize:13,minHeight:20,margin:'8px 0 12px'}}>{msg}</div>
      <button type="submit" style={{width:'100%',padding:14,border:0,borderRadius:12,cursor:'pointer',
        background:'linear-gradient(100deg,#4f7cff,#7a4fff)',color:'#fff',fontSize:16,fontWeight:700}}>提交</button>
    </form></>);
}
