export default function StackCards({ cards }: { cards: { title: string; text: string }[] }) {
  const bg = ['linear-gradient(160deg,#0f766e,#134e4a)','linear-gradient(160deg,#b45309,#7c2d12)','linear-gradient(160deg,#3b5bff,#6d28d9)'];
  return (<>
    <style>{`.fx-stack{position:relative}
      .fx-stack article{position:absolute;inset:0;border-radius:22px;padding:28px;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;
        transition:transform .55s cubic-bezier(.25,.8,.3,1.15);box-shadow:0 24px 50px rgba(0,0,0,.45)}
      .fx-stack article:nth-child(1){transform:rotate(-7deg) translate(-14px,8px)}
      .fx-stack article:nth-child(2){transform:rotate(5deg) translate(14px,4px)}
      .fx-stack:hover article:nth-child(1),.fx-stack:focus-within article:nth-child(1){transform:rotate(-16deg) translate(-72%,14px)}
      .fx-stack:hover article:nth-child(2),.fx-stack:focus-within article:nth-child(2){transform:rotate(14deg) translate(72%,10px)}
      .fx-stack:hover article:nth-child(3),.fx-stack:focus-within article:nth-child(3){transform:translateY(-16px)}
      @media (max-width:640px){.fx-stack:hover article:nth-child(1){transform:rotate(-10deg) translate(-38%,12px)}
        .fx-stack:hover article:nth-child(2){transform:rotate(9deg) translate(38%,8px)}}
      @media (prefers-reduced-motion: reduce){.fx-stack article{transition:none}}`}</style>
    <div className="fx-stack" tabIndex={0} style={{ width: 300, height: 400 }}>
      {cards.slice(0, 3).map((c, i) => <article key={i} style={{ background: bg[i] }}>
        <h2 style={{ margin: '0 0 6px' }}>{c.title}</h2><p style={{ margin: 0 }}>{c.text}</p></article>)}
    </div></>);
}
