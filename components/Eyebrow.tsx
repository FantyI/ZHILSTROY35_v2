import type { ReactNode } from "react";

// Надзаголовок секции с маркером-«кладкой»: три кирпичика,
// которые складываются пирамидкой при появлении блока в зоне видимости.
export default function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="eyebrow__bricks" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {children}
    </span>
  );
}
