import type { CSSProperties, ReactNode } from 'react';

type Props = { children: ReactNode; from?: string; to?: string; speed?: string };

export default function GradientFlowText({ children, from = '#4f7cff', to = '#b45cff', speed = '4s' }: Props) {
  const style = {
    '--c1': from, '--c2': to, '--speed': speed,
    background: 'linear-gradient(100deg,var(--c1),var(--c2),var(--c1))',
    backgroundSize: '200% 100%',
    WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
    animation: 'fx-flow var(--speed) linear infinite',
  } as CSSProperties;
  return (
    <>
      <style>{`@keyframes fx-flow{to{background-position:200% 0}}
        @media (prefers-reduced-motion: reduce){.fx-gradient-text{animation:none}}`}</style>
      <span className="fx-gradient-text" style={style}>{children}</span>
    </>
  );
}
