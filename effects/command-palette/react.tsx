'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react';

type Command = { icon: string; label: string; keywords: string; group: string };

const COMMANDS: Command[] = [
  { icon: '＋', label: '新建项目', keywords: 'new project', group: '操作' },
  { icon: '⌂', label: '回到首页', keywords: 'home', group: '导航' },
  { icon: '⚙', label: '打开设置', keywords: 'settings', group: '导航' },
  { icon: '☾', label: '切换深色模式', keywords: 'dark theme', group: '外观' },
  { icon: '⇪', label: '导出为图片', keywords: 'export image', group: '操作' },
  { icon: '⧉', label: '复制链接', keywords: 'copy link', group: '操作' },
  { icon: '✎', label: '重命名', keywords: 'rename', group: '编辑' },
  { icon: '⌫', label: '删除当前项', keywords: 'delete', group: '编辑' },
  { icon: '♡', label: '加入收藏', keywords: 'favorite star', group: '操作' },
  { icon: '？', label: '查看帮助', keywords: 'help', group: '导航' },
];

function score(q: string, s: string): number {
  let i = 0, sc = 0, run = 0;
  for (const ch of s) {
    if (ch === q[i]) { run++; sc += 2 + run; i++; if (i === q.length) return sc; }
    else run = 0;
  }
  return -1;
}

const font = 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif';

export default function CommandPalette(
  { onRun }: { onRun?: (label: string) => void }) {
  const [open, setOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [sel, setSel] = useState<number>(0);
  const [toast, setToast] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const view = useMemo<Command[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS
      .map((c) => [Math.max(score(q, c.label.toLowerCase()), score(q, c.keywords)), c] as const)
      .filter(([s]) => s >= 0)
      .sort((a, b) => b[0] - a[0])
      .map(([, c]) => c);
  }, [query]);
  const close = useCallback((): void => setOpen(false), []);
  const run = useCallback((c: Command): void => {
    close(); onRun?.(c.label);
    setToast(`✓ 已执行「${c.label}」`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2200);
  }, [close, onRun]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery(''); setSel(0);
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { setSel(0); }, [query]);
  useEffect(() => {
    listRef.current?.children[sel]?.scrollIntoView({ block: 'nearest' });
  }, [sel, view]);
  const onInputKey = (e: ReactKeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (view.length) {
        const d = e.key === 'ArrowDown' ? 1 : -1;
        setSel((s) => (s + d + view.length) % view.length);
      }
    } else if (e.key === 'Enter' && view[sel]) run(view[sel]);
  };
  const panel: CSSProperties = {
    width: 'min(560px,100%)', borderRadius: 18, overflow: 'hidden',
    background: 'rgba(18,25,42,.82)', border: '1px solid rgba(140,190,255,.4)',
    boxShadow: '0 34px 90px rgba(0,0,0,.65)',
    backdropFilter: 'blur(22px) saturate(1.5)',
    WebkitBackdropFilter: 'blur(22px) saturate(1.5)', fontFamily: font,
  };
  return (
    <div style={{ textAlign: 'center', fontFamily: font }}>
      <button type="button" onClick={() => { setOpen(true); setQuery(''); setSel(0); }}
        style={{
          display: 'flex', alignItems: 'center', gap: 12,
          width: 'min(440px,88vw)', margin: '0 auto', padding: '14px 18px',
          borderRadius: 14, cursor: 'pointer', background: 'rgba(20,28,46,.75)',
          color: '#8fa5c8', fontSize: 15, textAlign: 'left',
          border: '1px solid rgba(125,170,255,.35)',
        }}>
        <span>⌕</span>搜索命令、页面、操作…
        <kbd style={{ marginLeft: 'auto' }}>⌘K</kbd>
      </button>
      {open && (
        <div onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          style={{
            position: 'fixed', inset: 0, zIndex: 10, display: 'grid',
            placeItems: 'start center', padding: '12vh 16px 16px',
            background: 'rgba(4,7,14,.55)', backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}>
          <div className="fx-cmd-panel" role="dialog" aria-modal="true"
            aria-label="命令面板" style={panel}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '16px 18px', borderBottom: '1px solid rgba(140,190,255,.18)',
            }}>
              <span style={{ color: '#7dd3fc', fontSize: 19 }}>⌕</span>
              <input ref={inputRef} type="text" value={query}
                placeholder="输入关键词，如「新建」或 new" autoComplete="off"
                aria-label="搜索命令" onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                style={{
                  flex: 1, background: 'none', border: 0, outline: 0,
                  color: '#fff', fontSize: 17, fontFamily: 'inherit',
                }} />
            </div>
            <ul ref={listRef} role="listbox" style={{
              listStyle: 'none', margin: 0, padding: 8,
              maxHeight: '46vh', overflow: 'auto', textAlign: 'left',
            }}>
              {view.length === 0 && (
                <li style={{ padding: 26, textAlign: 'center', color: '#7186a8' }}>
                  没有匹配的命令</li>
              )}
              {view.map((c, i) => (
                <li key={c.label} role="option" aria-selected={i === sel}
                  onPointerEnter={() => setSel(i)} onClick={() => run(c)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 13,
                    padding: '11px 12px', borderRadius: 12, cursor: 'pointer',
                    color: i === sel ? '#fff' : '#c9d8f2',
                    background: i === sel
                      ? 'linear-gradient(90deg,rgba(56,140,255,.34),rgba(167,139,250,.22))'
                      : 'transparent',
                  }}>
                  <span style={{
                    width: 36, height: 36, flex: 'none', display: 'grid',
                    placeItems: 'center', borderRadius: 10, fontSize: 17,
                    color: '#bfe6ff',
                    background: 'linear-gradient(145deg,rgba(56,189,248,.3),rgba(167,139,250,.3))',
                    border: '1px solid rgba(140,190,255,.35)',
                  }}>{c.icon}</span>
                  {c.label}
                  <small style={{ marginLeft: 'auto', color: '#7186a8' }}>{c.group}</small>
                </li>
              ))}
            </ul>
            <div style={{
              display: 'flex', gap: 16, padding: '10px 16px', fontSize: 12.5,
              color: '#7186a8', borderTop: '1px solid rgba(140,190,255,.18)',
            }}>
              <span>↑↓ 选择</span><span>↵ 执行</span><span>Esc 关闭</span>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div role="status" style={{
          position: 'fixed', left: '50%', bottom: '8vh', zIndex: 20,
          transform: 'translateX(-50%)', padding: '13px 24px', borderRadius: 999,
          background: 'rgba(18,32,54,.92)', border: '1px solid rgba(74,222,128,.6)',
          color: '#bbf7d0', boxShadow: '0 18px 50px rgba(0,0,0,.55)',
        }}>{toast}</div>
      )}
      <style>{`.fx-cmd-panel{animation:fx-cmd-pop .22s cubic-bezier(.2,1.4,.36,1)}
        @keyframes fx-cmd-pop{from{opacity:0;transform:translateY(-14px) scale(.97)}}
        @media (prefers-reduced-motion: reduce){.fx-cmd-panel{animation:none}}`}</style>
    </div>
  );
}
