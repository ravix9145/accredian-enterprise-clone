// Minimal, original geometric glyphs used for social links in the footer.
// lucide-react no longer ships trademarked brand marks, so these are
// simple in-house interpretations rather than official logos.

function Base({ children, size = 16, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function LinkedInGlyph(props) {
  return (
    <Base {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="7.5" y1="10" x2="7.5" y2="16.5" />
      <circle cx="7.5" cy="7" r="0.6" fill="currentColor" stroke="none" />
      <path d="M11.5 16.5v-4a2.2 2.2 0 0 1 4.4 0v4" />
      <line x1="11.5" y1="10" x2="11.5" y2="16.5" />
    </Base>
  );
}

export function XGlyph(props) {
  return (
    <Base {...props}>
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </Base>
  );
}

export function YouTubeGlyph(props) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="M11 10l4 2-4 2z" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function InstagramGlyph(props) {
  return (
    <Base {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
    </Base>
  );
}
