/**
 * TECHINS mark. Two assets, swapped purely by CSS on <html data-theme>: the original (light) and a dark-mode
 * variant whose book-page interior is white while the outside stays transparent. Same artwork, no redesign.
 */
export default function TechinsMark({ className, alt = '' }: { className?: string; alt?: string }) {
  return (
    <>
      <img className={`mark-img mark-img--light${className ? ` ${className}` : ''}`} src="/techins-mark-transparent.png" alt={alt} />
      <img className={`mark-img mark-img--dark${className ? ` ${className}` : ''}`} src="/techins-mark-transparent-dark.png" alt="" aria-hidden="true" />
    </>
  );
}
