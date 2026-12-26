'use client';
import { useState } from 'react';
const PLANS = [
  { name:'入门版', desc:'个人尝鲜', m:0, y:0, feats:['基础效果库','社区支持','每月 100 次生成'], cta:'免费开始' },
  { name:'专业版', desc:'独立开发者', m:49, y:39, hot:true, feats:['全部效果+源码','优先支持','无限生成','商用授权'], cta:'立即升级' },
  { name:'团队版', desc:'小团队协作', m:129, y:103, feats:['专业版全部','5 个席位','专属客服'], cta:'联系我们' },
];
export default function PricingCard() {
  const [yearly, setYearly] = useState(false);
  return (<>
    <style>{`.fx-toggle{display:flex;gap:6px;background:#141a29;border:1px solid #26304a;border-radius:999px;padding:5px;margin:0 auto 30px;width:max-content}
      .fx-toggle button{border:0;background:transparent;color:#9aa4b5;padding:8px 22px;border-radius:999px;cursor:pointer;transition:.25s}
      .fx-toggle button.on{background:#4f7cff;color:#fff;font-weight:700}
      .fx-plans{display:flex;gap:20px;flex-wrap:wrap;justify-content:center}
      .fx-plan{width:250px;background:#121722;border:1px solid #26304a;border-radius:20px;padding:28px;position:relative}
      .fx-plan.hot{border-color:#4f7cff;background:linear-gradient(180deg,#16203a,#121722);transform:scale(1.05);box-shadow:0 24px 60px rgba(79,124,255,.25)}
      @media (max-width:820px){.fx-plan.hot{transform:none}}
      @media (prefers-reduced-motion: reduce){.fx-toggle button{transition:none}}`}</style>
    <div>
      <div className="fx-toggle">
        <button className={yearly?'':'on'} onClick={() => setYearly(false)}>月付</button>
        <button className={yearly?'on':''} onClick={() => setYearly(true)}>年付 · 省 20%</button>
      </div>
      <div className="fx-plans">{PLANS.map(p => (
        <section key={p.name} className={'fx-plan' + (p.hot ? ' hot' : '')}>
          <h3 style={{margin:'0 0 6px'}}>{p.name}</h3>
          <p style={{color:'#9aa4b5',fontSize:13}}>{p.desc}</p>
          <div style={{fontSize:40,fontWeight:800}}>¥{yearly ? p.y : p.m}
            <small style={{fontSize:14,color:'#9aa4b5',fontWeight:400}}>/月</small></div>
          <ul style={{listStyle:'none',padding:0,lineHeight:2.1,color:'#c6cede',fontSize:14}}>
            {p.feats.map(f => <li key={f}>✓ {f}</li>)}</ul>
        </section>))}</div>
    </div></>);
}
