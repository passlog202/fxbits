'use client';
import { useState } from 'react';
const LEVELS: [string,string][] = [['太弱','#ff5470'],['偏弱','#ff9f43'],['不错','#ffd166'],['很强','#2fd48c']];
function score(v: string) { let s = 0;
  if (v.length >= 8) s++; if (v.length >= 12) s++;
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
  if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v)) s++;
  return Math.min(4, Math.max(v ? 1 : 0, s - 1)); }
export default function PasswordStrength() {
  const [v, setV] = useState(''); const s = score(v);
  return (<>
    <style>{`.fx-pw input{width:100%;box-sizing:border-box;padding:14px;border-radius:12px;border:1px solid #2a3550;background:#121722;color:#e6e9f0;font-size:16px;outline:none}
      .fx-pw .segs{display:flex;gap:6px;margin:12px 0 8px}
      .fx-pw .segs i{flex:1;height:6px;border-radius:3px;background:#232c42;transition:background .3s}
      @media (prefers-reduced-motion: reduce){.fx-pw .segs i{transition:none}}`}</style>
    <div className="fx-pw">
      <input type="password" autoComplete="new-password" value={v}
        onChange={e=>setV(e.target.value)} placeholder="至少 8 位，混合大小写数字符号"/>
      <div className="segs" aria-hidden="true">
        {[0,1,2,3].map(i=><i key={i} style={{background:i<s?LEVELS[s-1][1]:'#232c42'}}/>)}
      </div>
      <div role="status" style={{fontSize:13,color:v?LEVELS[s-1][1]:'#8b96ab'}}>
        {v?`强度：${LEVELS[s-1][0]}`:'输入密码查看强度'}</div>
    </div></>);
}
