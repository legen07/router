export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:px-4 focus:py-2 focus:bg-slate-900 focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-blue-500"
      aria-label="Skip to main content"
    >
      Skip to main content
    </a>
  );
}
