function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    </svg>
  );
}

function IconGrowth() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 20h18v2H1V2h2v18Zm16.6-11.6 1.4 1.4-6.3 6.3-3-3-5.3 5.3-1.4-1.4 6.7-6.7 3 3 4.9-4.9Z" />
    </svg>
  );
}

function IconConnect() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7a3 3 0 1 0-2.8 3.9l2.2 2.2a3 3 0 1 0 3.4 4.8h4.4a3 3 0 1 0 0-2h-4.4a3 3 0 0 0-1.5-1.7l2.1-2.1A3 3 0 1 0 15 7a3 3 0 0 0-2.9 2.3L10 11.4 7.9 9.3C8.3 8.7 8.5 7.9 8.5 7H7Z" />
    </svg>
  );
}

function IconDesign() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 18h20v2H2v-2Zm0-6h12v2H2v-2Zm0-6h20v2H2V6Zm16.6 12.6-2.8-2.8 1.4-1.4 2.8 2.8-1.4 1.4Z" />
    </svg>
  );
}

function IconInvest() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 4h20v4H2V4Zm2 6h6v10H4V10Zm10 0h6v6h-6v-6Zm0 8h6v2h-6v-2Z" />
    </svg>
  );
}

function IconNeighborhood() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21V9l9-6 9 6v12h-6v-7H9v7H3Zm8-2h2v-3h-2v3Z" />
    </svg>
  );
}

function IconScale() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3h8v8H3V3Zm10 0h8v8h-8V3ZM3 13h8v8H3v-8Zm10 8v-8h8v8h-8Z" />
    </svg>
  );
}

function IconPremium() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 9.2 8.1 2.5 9l4.9 4.6-1.2 6.6L12 16.9l5.8 3.3-1.2-6.6L21.5 9l-6.7-.9L12 2Z" />
    </svg>
  );
}

const icons = {
  location: IconLocation,
  growth: IconGrowth,
  connect: IconConnect,
  design: IconDesign,
  invest: IconInvest,
  neighborhood: IconNeighborhood,
  scale: IconScale,
  premium: IconPremium,
};

export function IconBadge({ name }) {
  const Icon = icons[name] || IconPremium;

  return (
    <span className="icon-badge" aria-hidden="true">
      <Icon />
    </span>
  );
}
