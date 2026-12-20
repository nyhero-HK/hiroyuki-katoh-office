/**
 * The HK seal — the office mark (HK Office brand, 2026-12).
 * A 朱 square with a white inner rule and "HK" drawn in strokes. The seal is
 * the one place 朱 is used as a fill, so it does not follow the role tokens:
 * it is the same red on paper and on the night bands.
 * Sized by font-size (1em square), so existing `text-[2rem]`-style callers
 * keep working. `dark` is accepted and ignored, for older callers.
 */
// eslint-disable-next-line no-unused-vars
const Monogram = ({ className = '', dark = false }) => (
  <span aria-hidden="true" className={`inline-block leading-none select-none ${className}`}>
    <svg viewBox="0 0 64 64" width="1em" height="1em" className="block" focusable="false">
      <rect width="64" height="64" rx="2" fill="#d6402b" />
      <rect x="5" y="5" width="54" height="54" fill="none" stroke="#fff" strokeWidth="2" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="square">
        <path d="M15 17V47M29 17V47M15 32H29" />
        <path d="M37 17V47M50 17L39 32L50 47" />
      </g>
    </svg>
  </span>
);

export default Monogram;
