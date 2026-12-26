'use client';

import { useEffect, useState } from 'react';

type Props = { words?: string[]; typeMs?: number; eraseMs?: number; holdMs?: number };

export default function Typewriter({ words = ['网页', '小工具', '作品集'], typeMs = 140, eraseMs = 60, holdMs = 1400 }: Props) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(words[0]); return; }
    let wi = 0, ci = 0, erasing = false, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[wi];
      ci += erasing ? -1 : 1;
      setText(word.slice(0, ci));
      let wait = erasing ? eraseMs : typeMs;
      if (!erasing && ci === word.length) { erasing = true; wait = holdMs; }
      else if (erasing && ci === 0) { erasing = false; wi = (wi + 1) % words.length; wait = 350; }
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, typeMs);
    return () => clearTimeout(timer);
  }, [words, typeMs, eraseMs, holdMs]);
  return <span>{text}<span aria-hidden="true" style={{ display: 'inline-block', width: 3, height: '1em', marginLeft: 4, verticalAlign: '-.12em', background: '#4f7cff' }} /></span>;
}
