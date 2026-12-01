// Simple inline SVG icons drawn for this site (no third-party assets).

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export function TickIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...props}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" opacity="0.12" />
      <path d="M7.5 12.5l3 3 6-6.5" strokeWidth="2" />
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...base} strokeWidth="2" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...base} strokeWidth="2" {...props}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function Scales(props) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M24 6v34M14 42h20M10 12h28" />
      <circle cx="24" cy="9" r="2.2" />
      <path d="M10 12l-6 14h12zM38 12l-6 14h12z" />
      <path d="M4 26a6 4 0 0 0 12 0M32 26a6 4 0 0 0 12 0" />
    </svg>
  );
}

function Chart(props) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M6 6v36h36" />
      <path d="M13 34V24M21 34V18M29 34V22M37 34V12" strokeWidth="3" />
      <path d="M12 18l9-7 8 5 9-8" />
      <path d="M33 8h5v5" />
    </svg>
  );
}

function Ledger(props) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <rect x="9" y="5" width="30" height="38" rx="3" />
      <path d="M15 13h18M15 20h18M15 27h10" />
      <circle cx="31" cy="33" r="5" />
      <path d="M29 33l1.5 1.5 3-3" />
    </svg>
  );
}

function Compass(props) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <circle cx="24" cy="24" r="18" />
      <path d="M31 17l-4.5 9.5L17 31l4.5-9.5z" />
      <circle cx="24" cy="24" r="1.5" fill="currentColor" />
      <path d="M24 6v3M24 39v3M6 24h3M39 24h3" />
    </svg>
  );
}

const serviceIcons = { scales: Scales, chart: Chart, ledger: Ledger, compass: Compass };

export function ServiceIcon({ name, ...props }) {
  const Icon = serviceIcons[name] ?? Compass;
  return <Icon {...props} />;
}
