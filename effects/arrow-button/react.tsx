export default function ArrowButton({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`.fx-arrow-btn{display:inline-flex;align-items:center;cursor:pointer;border-radius:999px;font-weight:700;
        color:#e6e9f0;background:#161d2e;border:1px solid #33436e;transition:background .3s ease,border-color .3s ease}
      .fx-arrow-btn .label{transition:transform .35s cubic-bezier(.3,.8,.3,1)}
      .fx-arrow-btn .arrow{width:20px;margin-left:-20px;opacity:0;transform:translateX(-8px);
        transition:opacity .3s ease,transform .35s cubic-bezier(.3,.8,.3,1);color:#6ea8ff}
      .fx-arrow-btn:hover,.fx-arrow-btn:focus-visible{background:#1d2947;border-color:#4f7cff}
      .fx-arrow-btn:hover .label,.fx-arrow-btn:focus-visible .label{transform:translateX(-6px)}
      .fx-arrow-btn:hover .arrow,.fx-arrow-btn:focus-visible .arrow{opacity:1;transform:translateX(8px)}
      @media (prefers-reduced-motion: reduce){.fx-arrow-btn .label,.fx-arrow-btn .arrow{transition:none}}`}</style>
    <button className="fx-arrow-btn" style={{ padding: '15px 30px', fontSize: 16 }}>
      <span className="label">{children}</span><span className="arrow" aria-hidden="true">→</span>
    </button></>);
}
