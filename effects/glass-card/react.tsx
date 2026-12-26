import type { ReactNode } from 'react';

type Props = { children: ReactNode; blur?: number; alpha?: number };

export default function GlassCard({ children, blur = 14, alpha = 0.16 }: Props) {
  return (
    <section style={{
      padding: 28, borderRadius: 20,
      background: `rgba(255,255,255,${alpha})`,
      backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`,
      border: '1px solid rgba(255,255,255,.35)',
      boxShadow: '0 24px 60px rgba(0,0,0,.35)',
    }}>{children}</section>
  );
}
