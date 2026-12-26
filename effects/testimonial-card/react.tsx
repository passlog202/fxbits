export default function TestimonialCard({ quote = '以前做落地页要查半天代码，现在复制一个效果就能用，原理还讲得明明白白，新手福音。',
  name = '李同学', meta = '独立开发者 · 使用 3 个月', stars = 5 }:
  { quote?: string; name?: string; meta?: string; stars?: number }) {
  return (<>
    <style>{`.fx-test{position:relative;width:min(380px,92vw);background:#121722;border:1px solid #26304a;
        border-radius:22px;padding:34px 30px 28px;overflow:hidden;box-shadow:0 22px 55px rgba(0,0,0,.42);margin:0}
      .fx-test::before{content:"";position:absolute;inset:0 0 auto;height:3px;
        background:linear-gradient(90deg,#4f7cff,#b45cff,#ff6b9d)}
      .fx-quote{font-size:64px;line-height:.6;color:#4f7cff;opacity:.5;font-family:Georgia,serif}
      .fx-stars{color:#ffd166;letter-spacing:3px;font-size:16px;margin:14px 0}
      .fx-ava{width:48px;height:48px;border-radius:50%;flex:none;display:grid;place-items:center;
        font-weight:800;color:#fff;background:linear-gradient(140deg,#ff6b9d,#b45cff)}`}</style>
    <figure className="fx-test">
      <div className="fx-quote" aria-hidden="true">“</div>
      <div className="fx-stars" aria-label={`${stars} 星好评`}>{'★'.repeat(stars)}</div>
      <blockquote style={{margin:0,fontSize:17,lineHeight:1.75}}>{quote}</blockquote>
      <figcaption style={{display:'flex',gap:14,alignItems:'center',marginTop:24}}>
        <span className="fx-ava" aria-hidden="true">{name[0]}</span>
        <span><b style={{display:'block',fontSize:15}}>{name}</b>
          <span style={{color:'#9aa4b5',fontSize:13}}>{meta}</span></span>
      </figcaption>
    </figure></>);
}
