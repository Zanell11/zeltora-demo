@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

body {
  @apply bg-ink text-cream font-body antialiased;
}

::selection {
  background: #c8a24b;
  color: #0b0b0c;
}

.eyebrow {
  @apply text-[11px] font-medium uppercase tracking-[0.22em] text-gold;
}

.hairline {
  @apply h-px w-full bg-gradient-to-r from-transparent via-line to-transparent;
}

.focus-ring {
  @apply outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink;
}
