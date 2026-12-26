'use client';
import { useState } from 'react';
const PLANS = [
  { id:'free', name:'免费版', price:'¥0', desc:'基础效果全开，适合尝鲜' },
  { id:'pro', name:'专业版', price:'¥19', desc:'全部效果加新款抢先体验' },
  { id:'team', name:'团队版', price:'¥59', desc:'多人协作与私有组件库' }];
export default function RadioCards() {
  const [sel, setSel] = useState('pro');
  return (<>
    <style>{`.fx-plans{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}
      .fx-plan{position:relative;width:180px;padding:24px 20px;border-radius:18px;cursor:pointer;border:1.5px solid #26304a;background:#121722;transition:border-color .25s,transform .25s,box-shadow .25s}
      .fx-plan:hover{transform:translateY(-4px)}
      .fx-plan input{position:absolute;opacity:0;width:0;height:0}
      .fx-plan .price{font-size:28px;font-weight:800;margin:8px 0}
      .fx-plan p{margin:0;color:#8b96ab;font-size:13px;line-height:1.6}
      .fx-plan .badge{position:absolute;top:-11px;right:14px;padding:3px 10px;border-radius:999px;background:linear-gradient(100deg,#4f7cff,#7a4fff);color:#fff;font-size:12px;font-weight:700;opacity:0;transform:scale(.6);transition:opacity .25s,transform .3s cubic-bezier(.2,1.5,.4,1)}
      .fx-plan.sel{border-color:#4f7cff;box-shadow:0 14px 36px rgba(79,124,255,.28)}
      .fx-plan.sel .badge{opacity:1;transform:scale(1)}
      @media (max-width:560px){.fx-plan{width:min(300px,86vw)}}
      @media (prefers-reduced-motion: reduce){.fx-plan,.fx-plan .badge{transition:none}}`}</style>
    <div className="fx-plans" role="radiogroup" aria-label="选择套餐">
      {PLANS.map(p=><label key={p.id} className={'fx-plan'+(sel===p.id?' sel':'')}>
        <input type="radio" name="plan" value={p.id} checked={sel===p.id}
          onChange={()=>setSel(p.id)}/>
        <span className="badge">已选</span><h3>{p.name}</h3>
        <div className="price">{p.price}</div><p>{p.desc}</p></label>)}
    </div></>);
}
