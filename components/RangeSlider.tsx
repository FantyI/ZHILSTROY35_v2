"use client";

type Props = {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (v: [number, number]) => void;
};

// Двойной ползунок диапазона: два наложенных <input type="range">.
// Дорожка и заливка — обычные div, положение считается из value.
// Бегунки не «перепрыгивают» друг через друга (минимальный зазор в шаг).
export default function RangeSlider({ min, max, step = 1, value, onChange }: Props) {
  const [lo, hi] = value;
  const span = max - min;
  const loPct = ((lo - min) / span) * 100;
  const hiPct = ((hi - min) / span) * 100;

  const setLo = (v: number) => onChange([Math.min(v, hi - step), hi]);
  const setHi = (v: number) => onChange([lo, Math.max(v, lo + step)]);

  return (
    <div className="range">
      <div className="range__track" />
      <div className="range__fill" style={{ left: `${loPct}%`, right: `${100 - hiPct}%` }} />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={lo}
        aria-label="Минимум"
        onChange={(e) => setLo(Number(e.target.value))}
        style={{ zIndex: lo > max - span * 0.1 ? 4 : 3 }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={hi}
        aria-label="Максимум"
        onChange={(e) => setHi(Number(e.target.value))}
        style={{ zIndex: 4 }}
      />
    </div>
  );
}
