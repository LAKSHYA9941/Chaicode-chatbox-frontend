/* Abstract ruled-page mark. No letter, so a rename needs no redesign. */
export function BrandMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" strokeOpacity="0.35" />
      <path d="M8 7.5v9" />
      <path d="M11 8.5h6M11 12h6M11 15.5h4" />
    </svg>
  );
}
