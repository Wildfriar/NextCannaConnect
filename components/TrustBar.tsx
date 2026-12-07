'use client';

import { useEffect, useRef, useState } from 'react';
import { TRUST_STATS } from '@/lib/data';

function useCountUp(target: number, inView: boolean, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, inView, duration]);
  return val;
}

function Stat({ value, suffix, label, inView }: { value: number; suffix?: string; label: string; inView: boolean }) {
  const v = useCountUp(value, inView);
  return (
    <div className="tstat">
      <div className="n">{v.toLocaleString()}{suffix ?? ''}</div>
      <div className="l">{label}</div>
    </div>
  );
}

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="tbar" ref={ref} aria-label="NextCanna Connect marketplace statistics">
      {TRUST_STATS.map((s) => (
        <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} inView={inView} />
      ))}
    </div>
  );
}
