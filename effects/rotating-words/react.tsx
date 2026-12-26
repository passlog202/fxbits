export default function RotatingWords({ words = ['网站','应用','游戏','工具'] }: { words?: string[] }) {
  const list = [...words, words[0]];
  const step = 100 / list.length;
  const frames = list.map((_, i) =>
    `${(i*step).toFixed(1)}%,${((i+1)*step-6).toFixed(1)}%{transform:translateY(${-i*1.25}em)}`).join('') +
    `100%{transform:translateY(${-(list.length-1)*1.25}em)}`;
  return (<>
    <style>{`.fx-rot{display:inline-block;height:1.25em;overflow:hidden;vertical-align:bottom}
      .fx-rot span{display:block;height:1.25em;animation:fx-rot ${words.length*2}s cubic-bezier(.65,0,.25,1) infinite}
      @keyframes fx-rot{${frames}}
      @media (prefers-reduced-motion: reduce){.fx-rot span{animation:none}}`}</style>
    <span className="fx-rot" aria-label={words.join('、')}>
      {list.map((wd, i) => <span key={i} aria-hidden="true">{wd}</span>)}
    </span></>);
}
