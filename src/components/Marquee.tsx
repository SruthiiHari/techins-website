import { marqueeItems } from '@/lib/content';
import TechinsMark from '@/components/TechinsMark';

function MarqueeStrip({ direction }: { direction: 'forward' | 'reverse' }) {
  const items = [...marqueeItems, ...marqueeItems];

  const renderHalf = (hidden = false) => (
    <div className="marquee__half" aria-hidden={hidden}>
      {items.map((text, index) => (
        <span
          className="marquee__item"
          key={`${direction}-${hidden ? 'copy' : 'main'}-${index}`}
        >
          <span className="marquee__text">{text}</span>
          <span className="marquee__sep" aria-hidden="true">
            <TechinsMark />
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee__strip ${
        direction === 'forward'
          ? 'marquee__strip--forward'
          : 'marquee__strip--reverse'
      }`}
    >
      <div
        className={`marquee__track ${
          direction === 'forward'
            ? 'marquee__track--forward'
            : 'marquee__track--reverse'
        }`}
      >
        {renderHalf(false)}
        {renderHalf(true)}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      className="marquee"
      aria-label={marqueeItems.join(', ')}
    >
      <div className="marquee__stage">
        <MarqueeStrip direction="forward" />
        <MarqueeStrip direction="reverse" />
      </div>
    </section>
  );
}