export default function AvatarStack({ people, more = 9 }:
  { people: { name: string; gradient: string }[]; more?: number }) {
  return (<>
    <style>{`.fx-avatars{display:flex;padding:10px}
      .fx-avatars span{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;
        font-weight:800;font-size:19px;color:#fff;border:3px solid #0b0e14;margin-left:-16px;cursor:pointer;
        transition:transform .32s cubic-bezier(.2,.9,.3,1.35),margin .32s;position:relative}
      .fx-avatars span:first-child{margin-left:0}
      .fx-avatars:hover span{margin-left:5px}
      .fx-avatars:hover span:first-child{margin-left:0}
      .fx-avatars span:hover{transform:translateY(-9px) scale(1.1);z-index:2}
      .fx-avatars .more{background:#232e47;color:#c9d3e6;font-size:15px}
      @media (prefers-reduced-motion: reduce){.fx-avatars span{transition:none}}`}</style>
    <div className="fx-avatars" aria-label="参与成员">
      {people.map(p => <span key={p.name} title={p.name} style={{ background: p.gradient }}>
        {p.name.slice(0, 1)}</span>)}
      {more > 0 && <span className="more" title={`还有 ${more} 人`}>+{more}</span>}
    </div></>);
}
