export default function BentoGrid() {
  return (<>
    <style>{`.fx-bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:16px}
      .fx-bento section{position:relative;overflow:hidden;border-radius:22px;padding:24px;box-sizing:border-box;
        background:linear-gradient(160deg,#171f33,#101625);border:1px solid #263350;
        transition:transform .3s cubic-bezier(.2,.8,.3,1.15),border-color .3s}
      .fx-bento section:hover{transform:translateY(-4px);border-color:rgba(130,165,255,.65)}
      .fx-bento .big{grid-column:span 2;grid-row:span 2;background:linear-gradient(150deg,#2745c9,#7a2ea0)}
      .fx-bento .wide{grid-column:span 2}
      .fx-bento b{font-size:20px;display:block;margin-bottom:8px}
      .fx-bento span{color:rgba(226,234,250,.8);line-height:1.65;font-size:14px}
      @media (max-width:720px){.fx-bento{grid-template-columns:repeat(2,1fr)}}
      @media (prefers-reduced-motion: reduce){.fx-bento section{transition:none}}`}</style>
    <div className="fx-bento">
      <section className="big"><b>快得离谱</b><span>全球边缘节点，打开页面像翻书一样顺。</span></section>
      <section><b>99.9%</b><span>可用性承诺</span></section>
      <section><b>零构建</b><span>复制粘贴就能跑</span></section>
      <section className="wide"><b>中文讲清原理</b><span>每个效果三句话说明白，新手也能改。</span></section>
      <section><b>MIT 协议</b><span>商用免费</span></section>
      <section><b>持续更新</b><span>每周新效果</span></section>
    </div></>);
}
