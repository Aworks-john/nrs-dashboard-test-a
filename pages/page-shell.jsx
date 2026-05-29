// PageShell — shared chrome for every NRS partner-portal page.
//   ┌─ NavBar (dark teal, NRS logo + nav + Products mega-menu) ─┐
//   │                                                            │
//   │   ┌─ Sidebar (optional) ─┬─ Page body ──────────────────┐ │
//   │   │                      │                              │ │
//   └───┴──────────────────────┴──────────────────────────────┘─┘
//
// Sidebar is shown for partner-portal pages only. Public-facing
// pages (e.g. category listing) pass `sidebar={false}`.

const { useState: useStateShell } = React;

const SHELL_NAV_BG     = "#183e4b";
const SHELL_NAV_HOVER  = "#22525f";
const SHELL_NAV_ACTIVE = "#0f2c36";
const SHELL_ACCENT     = "#62ffef";          // tweakable; passed in via props
const SHELL_BODY_BG    = "#f4f1ec";
const SHELL_PANEL_BG   = "#ffffff";
const SHELL_DIVIDER    = "#e3e9ef";
const SHELL_INK        = "#0d1f2f";
const SHELL_MUTED      = "#5b6b7a";

const SHELL_NAV_LINKS = [
  { label: "Products",        key: "products", hasMenu: true },
  { label: "Our Services",    key: "services" },
  { label: "Find a retailer", key: "retailer" },
  { label: "News",            key: "news" },
  { label: "About Us",        key: "about" },
  { label: "Contact Us",      key: "contact" },
];

const PORTAL_NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard",        icon: "grid" },
  { key: "po",        label: "Purchase Order",   icon: "cart" },
  { key: "history",   label: "PO History",       icon: "doc" },
  { key: "downloads", label: "Downloads",        icon: "cloud" },
  { key: "account",   label: "My Account",       icon: "user" },
];

// Small geometric icons for the portal sidebar.
const PortalIcon = {
  grid: (s) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="3.5"  width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </svg>
  ),
  cart: (s) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h2.2l2.3 11.2a2 2 0 0 0 2 1.6H18a2 2 0 0 0 2-1.5L21.5 8H6.4" />
      <circle cx="9.5" cy="20" r="1.2" />
      <circle cx="17.5" cy="20" r="1.2" />
      <path d="M14 5v5M11.5 7.5h5" />
    </svg>
  ),
  doc: (s) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 3.5h9l4 4v13a0 0 0 0 1 0 0h-13z" />
      <path d="M14.5 3.5v4h4" />
      <path d="M8 12.5h8M8 16h6M8 9h3" />
    </svg>
  ),
  cloud: (s) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17a4 4 0 0 1-.8-7.9 5 5 0 0 1 9.6-.4 4 4 0 0 1 .7 8h-9.5z" />
      <path d="M12 11v6m0 0l-2.2-2.2M12 17l2.2-2.2" />
    </svg>
  ),
  user: (s) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20.5c0-4.1 3.4-6.5 7.5-6.5s7.5 2.4 7.5 6.5" />
    </svg>
  ),
  logout: (s) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4.5h-7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h7" />
      <path d="M11 12h10m0 0l-3-3m3 3l-3 3" />
    </svg>
  ),
};

// ── NavBar — extracted from variants.jsx so every page reuses it ───
function NRSNavBar({ accent = SHELL_ACCENT, menuOpenDefault = false }) {
  const [open, setOpen] = useStateShell(menuOpenDefault);
  const [hoverKey, setHoverKey] = useStateShell(null);

  const theme = buildTheme({
    accent,
    accentDark: shade(accent, -0.45),
    variant: "A",
  });
  theme.menuLeft = 0;

  return (
    <div style={{ position: "relative", zIndex: 50 }}>
      {/* Row 1: logo + search + account */}
      <div style={{
        background: SHELL_NAV_BG,
        padding: "22px 36px",
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center", gap: 24,
      }}>
        <a href="#" style={{ display: "inline-flex", alignItems: "center" }}>
          <img src="assets/nrs-logo.png" alt="NRS Healthcare"
               style={{ height: 38, width: "auto", display: "block" }} />
        </a>

        <div style={{
          display: "flex", alignItems: "center",
          maxWidth: 560, width: "100%", justifySelf: "center",
          background: "#ffffff", borderRadius: 100,
          padding: "0 6px 0 22px",
        }}>
          <input
            placeholder="Search products, brands or item codes…"
            style={{
              flex: 1, border: "none", background: "transparent",
              padding: "12px 8px", outline: "none",
              fontFamily: theme.font, fontSize: 14, color: SHELL_INK,
            }}
          />
          <button aria-label="Search" style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 34, height: 34, margin: "3px 3px 3px 0",
            border: "none", borderRadius: 999,
            background: accent, cursor: "pointer",
          }}>
            <Icon.Search size={15} stroke={pickAccentText(accent)} />
          </button>
        </div>

        <a href="#" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "9px 16px", borderRadius: 100,
          color: "#ffffff", textDecoration: "none",
          fontSize: 13, fontWeight: 600,
          border: "1px solid rgba(255,255,255,0.22)",
          fontFamily: theme.font,
        }}>
          <Icon.User size={16} stroke="#ffffff" />
          Account
        </a>
      </div>

      {/* Row 2: nav links */}
      <div style={{
        background: SHELL_NAV_BG,
        padding: "0 36px",
        display: "flex", alignItems: "stretch",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        position: "relative",
        minHeight: 48,
      }}>
        <nav style={{ display: "flex", alignItems: "stretch", gap: 4 }}>
          {SHELL_NAV_LINKS.map((item) => {
            const isProducts = item.hasMenu;
            const active = isProducts ? open : hoverKey === item.key;
            return (
              <div
                key={item.key}
                style={{ position: "relative", display: "flex" }}
                onMouseEnter={() => {
                  if (isProducts) setOpen(true);
                  else { setOpen(false); setHoverKey(item.key); }
                }}
                onMouseLeave={() => {
                  if (!isProducts) setHoverKey(null);
                }}
              >
                <a href="#" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "0 22px",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontSize: 12.5, fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  fontFamily: theme.font,
                  background: active ? SHELL_NAV_ACTIVE : "transparent",
                  boxShadow: active ? `inset 0 -3px 0 ${accent}` : "inset 0 -3px 0 transparent",
                  transition: "background 140ms ease, box-shadow 140ms ease",
                }}
                  onMouseOver={(e) => { if (!active) e.currentTarget.style.background = SHELL_NAV_HOVER; }}
                  onMouseOut={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
                >
                  {item.label}
                  {item.hasMenu && <Icon.Chevron size={11} stroke="#ffffff" dir={open ? "down" : "right"} />}
                </a>

                {isProducts && (
                  <MegaMenuHorizontal
                    open={open}
                    theme={theme}
                    showFeatured={true}
                    onClose={() => setOpen(false)}
                  />
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

// ── Sidebar — partner-portal navigation ───────────────────────────
function PortalSidebar({ active, partnerName = "Mobility Company name", partnerInitials = "MC" }) {
  return (
    <aside style={{
      width: 260, flex: "0 0 260px",
      background: "#f3f6f8",
      borderRight: `1px solid ${SHELL_DIVIDER}`,
      padding: "32px 0 24px",
      display: "flex", flexDirection: "column",
      fontFamily: "'Goldplay', system-ui, sans-serif",
    }}>
      {/* Partner block — centered avatar + name only */}
      <div style={{
        padding: "0 28px 28px",
        borderBottom: `1px solid ${SHELL_DIVIDER}`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 999,
          background: `linear-gradient(135deg, ${SHELL_NAV_BG}, ${SHELL_NAV_HOVER})`,
          color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, fontWeight: 700, letterSpacing: "0.04em",
        }}>{partnerInitials}</div>
        <div style={{
          fontSize: 16, fontWeight: 600, color: SHELL_INK,
          lineHeight: 1.25, textAlign: "center",
        }}>
          {partnerName}
        </div>
      </div>

      <nav style={{ padding: "18px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
        {PORTAL_NAV_ITEMS.map((item) => {
          const on = active === item.key;
          const IconCmp = PortalIcon[item.icon];
          return (
            <a key={item.key} href={`${item.key}.html`}
              style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "11px 16px",
                borderRadius: 8,
                textDecoration: "none",
                fontSize: 13.5, fontWeight: on ? 600 : 500,
                color: on ? "#ffffff" : SHELL_INK,
                background: on ? SHELL_NAV_BG : "transparent",
                position: "relative",
                transition: "background 120ms, color 120ms",
              }}
              onMouseOver={(e) => { if (!on) e.currentTarget.style.background = "#f3f6f8"; }}
              onMouseOut={(e)  => { if (!on) e.currentTarget.style.background = "transparent"; }}
            >
              {on && (
                <span style={{
                  position: "absolute", left: -12, top: 8, bottom: 8, width: 3,
                  background: SHELL_ACCENT, borderRadius: 4,
                }} />
              )}
              <span style={{ display: "inline-flex", color: on ? "#ffffff" : SHELL_NAV_BG }}>
                {IconCmp ? IconCmp(18) : null}
              </span>
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div style={{ marginTop: "auto", padding: "12px 12px 0", borderTop: `1px solid ${SHELL_DIVIDER}` }}>
        <a href="#" style={{
          display: "flex", alignItems: "center", gap: 14,
          padding: "11px 16px", borderRadius: 8,
          textDecoration: "none", fontSize: 13.5, fontWeight: 500, color: SHELL_MUTED,
        }}>
          <span style={{ display: "inline-flex" }}>{PortalIcon.logout(18)}</span>
          Logout
        </a>
      </div>
    </aside>
  );
}

// ── PageShell ─────────────────────────────────────────────────────
function PageShell({
  active = "dashboard",
  sidebar = true,
  accent = SHELL_ACCENT,
  children,
}) {
  return (
    <div style={{
      width: "100%", minHeight: "100%",
      background: SHELL_BODY_BG,
      fontFamily: "'Goldplay', system-ui, sans-serif",
      color: SHELL_INK,
      display: "flex", flexDirection: "column",
    }}>
      <NRSNavBar accent={accent} />
      <div style={{
        flex: 1, display: "flex", alignItems: "stretch",
        minHeight: 0,
      }}>
        {sidebar && <PortalSidebar active={active} />}
        <main style={{
          flex: 1, minWidth: 0,
          padding: sidebar ? "32px 40px 48px" : "0",
          background: "#ffffff",
        }}>
          {children}
        </main>
      </div>
    </div>
  );
}

// ── Tiny shared building blocks ───────────────────────────────────
function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-end", justifyContent: "space-between",
      gap: 24, marginBottom: 24, flexWrap: "wrap",
    }}>
      <div>
        {eyebrow && (
          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: "0.16em",
            textTransform: "uppercase", color: SHELL_MUTED, marginBottom: 6,
          }}>{eyebrow}</div>
        )}
        <h1 style={{
          margin: 0, fontSize: 30, fontWeight: 700,
          letterSpacing: "-0.01em", color: SHELL_INK, lineHeight: 1.15,
        }}>{title}</h1>
        {subtitle && (
          <div style={{
            marginTop: 8, fontSize: 14, color: SHELL_MUTED, maxWidth: 720, lineHeight: 1.5,
          }}>{subtitle}</div>
        )}
      </div>
      {actions && <div style={{ display: "flex", gap: 10, alignItems: "center" }}>{actions}</div>}
    </div>
  );
}

function Card({ children, style, padding = 24 }) {
  return (
    <div style={{
      background: SHELL_PANEL_BG,
      border: `1px solid ${SHELL_DIVIDER}`,
      borderRadius: 12,
      padding,
      ...style,
    }}>{children}</div>
  );
}

function PillButton({ children, kind = "primary", icon, onClick, as = "button", href, style }) {
  const palettes = {
    primary:   { bg: SHELL_NAV_BG, fg: "#ffffff",   border: SHELL_NAV_BG },
    accent:    { bg: SHELL_ACCENT, fg: pickAccentText(SHELL_ACCENT), border: SHELL_ACCENT },
    ghost:     { bg: "transparent", fg: SHELL_INK, border: SHELL_DIVIDER },
    ghostDark: { bg: "transparent", fg: SHELL_NAV_BG, border: SHELL_NAV_BG },
  };
  const p = palettes[kind] || palettes.primary;
  const props = {
    onClick,
    style: {
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "10px 16px", borderRadius: 999,
      background: p.bg, color: p.fg, border: `1px solid ${p.border}`,
      fontSize: 13, fontWeight: 600, fontFamily: "'Goldplay', sans-serif",
      cursor: "pointer", textDecoration: "none",
      ...style,
    },
  };
  if (as === "a") return <a href={href} {...props}>{icon}{children}</a>;
  return <button {...props}>{icon}{children}</button>;
}

function StatusPill({ status }) {
  const map = {
    Delivered:  { bg: "#e3f1ea", fg: "#1f6e4a", dot: "#2f9c6a" },
    Shipped:    { bg: "#e6eff7", fg: "#1d4f8a", dot: "#3a7dd1" },
    Processing: { bg: "#fff5e1", fg: "#8a5d12", dot: "#d99014" },
    Backorder:  { bg: "#fbe7e0", fg: "#9a3920", dot: "#d35a31" },
    Open:       { bg: "#eaf2f2", fg: "#13525a", dot: "#1f8a8a" },
    Draft:      { bg: "#eef0f3", fg: "#4a5868", dot: "#7d8a99" },
    Cancelled:  { bg: "#f1e7e7", fg: "#7d4444", dot: "#a76060" },
  };
  const s = map[status] || map.Open;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 10px", borderRadius: 999,
      background: s.bg, color: s.fg,
      fontSize: 12, fontWeight: 600,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot }} />
      {status}
    </span>
  );
}

Object.assign(window, {
  PageShell, PageHeader, Card, PillButton, StatusPill,
  PortalIcon, NRSNavBar,
  SHELL_NAV_BG, SHELL_BODY_BG, SHELL_DIVIDER, SHELL_INK, SHELL_MUTED, SHELL_ACCENT, SHELL_PANEL_BG,
});
