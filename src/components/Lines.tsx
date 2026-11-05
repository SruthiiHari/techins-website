import type { ReactNode } from 'react';

/** Renders heading lines inside masks so they can rise into place (see data-lines in useScrollReveal). */
export default function Lines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span className="mask-line" key={i}><span className="mask-line__inner">{line}</span></span>
      ))}
    </>
  );
}
