import { useRef, type ReactNode, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';

type Props = {
  children: ReactNode;
  className?: string;
  /** Internal route (may include ?query and #hash). Renders a real <Link>. */
  to?: string;
  /** External / mailto link. Renders a real <a>. */
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  strength?: number;
  ariaLabel?: string;
};

/** Button/link with a restrained magnetic hover. Always a real interactive element. */
export default function MagneticButton({ children, className, to, href, onClick, type = 'button', disabled, strength = 0.22, ariaLabel }: Props) {
  const ref = useRef<HTMLElement>(null);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * strength}px, ${(e.clientY - rect.top - rect.height / 2) * strength}px)`;
  };
  const handleLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  const style = { transition: 'transform .3s cubic-bezier(.4,0,.2,1)' };

  if (to) {
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} aria-label={ariaLabel} className={`${className ?? ''} cta-link`} onMouseMove={handleMove} onMouseLeave={handleLeave} style={style}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} aria-label={ariaLabel} className={`${className ?? ''} cta-link`} onMouseMove={handleMove} onMouseLeave={handleLeave} style={style} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} disabled={disabled} aria-label={ariaLabel} className={className} onClick={onClick} onMouseMove={handleMove} onMouseLeave={handleLeave} style={style}>
      {children}
    </button>
  );
}
