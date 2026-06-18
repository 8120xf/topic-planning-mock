import type { ReactNode } from 'react';

interface MockShellProps {
  badge: string;
  variantLink?: { label: string; href: string };
  legacyLink?: { label: string; href: string };
  children: ReactNode;
}

export default function MockShell({ badge, variantLink, legacyLink, children }: MockShellProps) {
  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden />
      <aside className="mock-sidebar">
        <div className="mock-sidebar-logo">S</div>
      </aside>

      <main className="mock-main">
        <div className="mock-topbar">
          <span className="mock-badge">{badge}</span>
          <div className="mock-topbar-links">
            {legacyLink && (
              <a className="mock-variant-link" href={legacyLink.href}>
                {legacyLink.label}
              </a>
            )}
            {variantLink && (
              <a className="mock-variant-link" href={variantLink.href}>
                {variantLink.label}
              </a>
            )}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
