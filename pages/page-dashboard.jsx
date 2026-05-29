// Dashboard — partner-portal landing.
// Structure (post-revision):
//   • Title only ("Dashboard")
//   • Banner image (1280 × 180)
//   • Quick Links — 4 tiles (PO / PO History / Downloads / My Account)
//   • Top Categories — 12 image+title tiles
//   • Meet the team — 5 contact cards

const QUICK_LINKS = [
{ l: "Purchase Order", k: "po", href: "po.html", icon: "cart" },
{ l: "PO History", k: "history", href: "history.html", icon: "doc" },
{ l: "Downloads", k: "downloads", href: "downloads.html", icon: "cloud" },
{ l: "My Account", k: "account", href: "account.html", icon: "user" }];


const TOP_CATEGORIES = [
"Bathroom",
"Bedroom",
"Furniture",
"Incontinence",
"Living Aids",
"Mobility Scooters",
"Moving & Handling",
"Paediatrics",
"Powerchairs",
"Pressure Area Care",
"Walking Aids",
"Wheelchairs"];


const TEAM_MEMBERS = Array.from({ length: 5 }, (_, i) => ({
  name: `Team member ${i + 1}`,
  role: "Sales Manager",
  phone: "07123456789",
  email: "member@nrs-uk.com",
  initials: `T${i + 1}`
}));

function PageDashboard() {
  return (
    <PageShell active="dashboard">
      {/* Just a plain title — no eyebrow, no subtitle, no actions */}
      <h1 style={{
        margin: "0 0 22px", fontSize: 30, fontWeight: 700,
        letterSpacing: "-0.01em", color: SHELL_INK, lineHeight: 1.15
      }}>Dashboard</h1>

      {/* Banner — full width of content area, 180px high */}
      <DashBanner />

      {/* Second banner — same width, 2.5× the height */}
      <DashBanner height={450} />

      {/* Featured products */}
      <FeaturedProducts />

      {/* Top categories */}
      <DashSection title="Categories">
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14
        }}>
          {TOP_CATEGORIES.map((c) => <CategoryTile key={c} name={c} />)}
        </div>
      </DashSection>

      {/* Meet the team */}
      <DashSection
        title="Meet the team"
        subtitle="Please contact the team below who will be happy to help you with any orders or enquiries.">
        
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16
        }}>
          {TEAM_MEMBERS.map((m) => <TeamCard key={m.name} {...m} />)}
        </div>
      </DashSection>

      {/* Quick links — moved to the bottom */}
      <DashSection title="Quick Links">
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16
        }}>
          {QUICK_LINKS.map((q) => <QuickLinkTile key={q.k} {...q} />)}
          <ContactQuickLink />
        </div>
      </DashSection>
    </PageShell>);

}

// ── Banner ─────────────────────────────────────────────────────────
// 1280×180 hero by default. Pass `height` to resize (e.g. 450 for the
// taller second banner). Uses a placeholder until real artwork is supplied.
function DashBanner({ height = 180 }) {
  return (
    <div style={{
      width: "100%", maxWidth: 1280, height,
      marginBottom: 36,
      borderRadius: 12, overflow: "hidden",
      background: `linear-gradient(110deg, ${SHELL_NAV_BG} 0%, #1f4f5e 55%, #2a6a78 100%)`,
      position: "relative",
      display: "flex", alignItems: "center", padding: "0 40px",
      color: "#fff"
    }}>
      {/* Decorative stripes — placeholder for a real campaign image */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "repeating-linear-gradient(120deg, rgba(255,255,255,0.05) 0 16px, rgba(255,255,255,0) 16px 80px)",
        pointerEvents: "none"
      }} />
      <div style={{ position: "relative", maxWidth: 620 }}>
        <div style={{
          fontSize: 11, fontWeight: 700, letterSpacing: "0.18em",
          textTransform: "uppercase", color: SHELL_ACCENT
        }}>Banner placeholder · 1280 × {height}</div>
        <div style={{
          fontSize: 24, fontWeight: 700, marginTop: 6,
          letterSpacing: "-0.01em", lineHeight: 1.2
        }}>Drop your campaign or partner-exclusive promo here.</div>
      </div>
      <div style={{
        position: "absolute", right: 24, top: 16,
        fontSize: 10, fontFamily: "'JetBrains Mono', monospace",
        color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em"
      }}></div>
    </div>);

}

// ── Featured product block ─────────────────────────────────────────
const FEATURED_PRODUCTS = Array.from({ length: 10 }, (_, i) => ({
  name: `Featured product ${i + 1}`,
  blurb: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  price: "£64.00",
}));

// ── Featured products carousel (header + arrow buttons + scroll row) ─
function FeaturedProducts() {
  const scrollRef = React.useRef(null);
  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (el) el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };
  const arrowBtn = {
    width: 38, height: 38, borderRadius: 999,
    background: "#fff", border: `1px solid ${SHELL_DIVIDER}`,
    color: SHELL_NAV_BG, cursor: "pointer",
    display: "inline-flex", alignItems: "center", justifyContent: "center"
  };
  return (
    <section style={{ marginBottom: 40 }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12
      }}>
        <h2 style={{
          margin: 0, fontSize: 20, fontWeight: 600,
          letterSpacing: "-0.005em", color: SHELL_INK, lineHeight: 1.2
        }}>Featured products</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <button aria-label="Scroll left"  style={arrowBtn} onClick={() => scrollBy(-1)}>
            <Icon.Chevron size={13} stroke={SHELL_NAV_BG} dir="left" />
          </button>
          <button aria-label="Scroll right" style={arrowBtn} onClick={() => scrollBy(1)}>
            <Icon.Chevron size={13} stroke={SHELL_NAV_BG} dir="right" />
          </button>
        </div>
      </div>
      <div ref={scrollRef} style={{
        marginTop: 18,
        display: "flex", gap: 20,
        overflowX: "auto", paddingBottom: 12,
        scrollSnapType: "x proximity"
      }}>
        {FEATURED_PRODUCTS.map((p) =>
        <div key={p.name} style={{ scrollSnapAlign: "start" }}>
          <ProductBlock {...p} />
        </div>
        )}
      </div>
    </section>);

}

function ProductBlock({ name, blurb, price }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      flex: "0 0 320px", width: 320,
      borderRadius: 12, overflow: "hidden",
      background: "#fff",
      border: `1px solid ${SHELL_DIVIDER}`
    }}>
      <ImagePlaceholder label="product shot" tone="neutral" aspect="4 / 3" radius={0} />
      <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: SHELL_INK, lineHeight: 1.3 }}>{name}</div>
        <div style={{ fontSize: 13, color: SHELL_MUTED, lineHeight: 1.45 }}>{blurb}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: SHELL_INK, marginTop: 4 }}>{price}</div>
        <div style={{ display: "flex", gap: 10, marginTop: "auto", paddingTop: 12 }}>
          <PillButton kind="primary" style={{ flex: 1, justifyContent: "center" }}>Add to cart</PillButton>
          <PillButton kind="ghost" style={{ flex: 1, justifyContent: "center" }}>See more</PillButton>
        </div>
      </div>
    </div>);

}

// ── Section wrapper ────────────────────────────────────────────────
function DashSection({ title, subtitle, children }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{
        margin: 0, fontSize: 20, fontWeight: 600,
        letterSpacing: "-0.005em", color: SHELL_INK, lineHeight: 1.2
      }}>{title}</h2>
      {subtitle &&
      <div style={{
        marginTop: 6, fontSize: 13.5, color: SHELL_MUTED, lineHeight: 1.5,
        maxWidth: 720
      }}>{subtitle}</div>
      }
      <div style={{ marginTop: 18 }}>{children}</div>
    </section>);

}

// ── Quick link tile ────────────────────────────────────────────────
function QuickLinkTile({ l, href, icon }) {
  const Cmp = PortalIcon[icon];
  return (
    <a href={href} style={{
      display: "flex", flexDirection: "column", gap: 14,
      padding: "22px 22px 24px",
      borderRadius: 12,
      background: "#fff",
      border: `1px solid ${SHELL_DIVIDER}`,
      textDecoration: "none", color: SHELL_INK,
      transition: "border-color 140ms, transform 140ms"
    }}
    onMouseOver={(e) => {e.currentTarget.style.borderColor = SHELL_NAV_BG;}}
    onMouseOut={(e) => {e.currentTarget.style.borderColor = SHELL_DIVIDER;}}>
      
      <span style={{
        width: 44, height: 44, borderRadius: 10,
        background: "rgba(24,62,75,0.06)",
        color: SHELL_NAV_BG,
        display: "inline-flex", alignItems: "center", justifyContent: "center"
      }}>{Cmp && Cmp(22)}</span>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8
      }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>{l}</span>
        <Icon.Chevron size={12} stroke={SHELL_NAV_BG} />
      </div>
    </a>);

}

// ── Contact quick link (dark blue CTA tile) ────────────────────────
function ContactQuickLink() {
  return (
    <a href="#" style={{
      display: "flex", flexDirection: "column", justifyContent: "center", gap: 8,
      padding: "22px 22px 24px",
      borderRadius: 12,
      background: SHELL_NAV_BG,
      border: `1px solid ${SHELL_NAV_BG}`,
      textDecoration: "none", color: "#fff"
    }}>
      <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.35 }}>
        Can't find what you're looking for?
      </span>
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        fontSize: 14, fontWeight: 600, color: SHELL_ACCENT
      }}>
        Contact us now
        <Icon.Chevron size={12} stroke={SHELL_ACCENT} />
      </span>
    </a>);

}

// ── Category tile (image + title only) ─────────────────────────────
function CategoryTile({ name }) {
  return (
    <a href="product.html" style={{
      display: "flex", flexDirection: "column", gap: 10,
      padding: 10,
      borderRadius: 12,
      background: "#fff",
      border: `1px solid ${SHELL_DIVIDER}`,
      textDecoration: "none", color: SHELL_INK
    }}>
      <ImagePlaceholder label={name.toLowerCase()} tone="teal" aspect="4 / 3" radius={8} />
      <div style={{
        fontSize: 13.5, fontWeight: 600, lineHeight: 1.25,
        padding: "0 4px 4px", textAlign: "center"
      }}>{name}</div>
    </a>);

}

// ── Team card ──────────────────────────────────────────────────────
function TeamCard({ name, role, phone, email, initials }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "22px 16px 20px",
      borderRadius: 12,
      background: "#fff",
      border: `1px solid ${SHELL_DIVIDER}`,
      textAlign: "center"
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 999,
        background: `linear-gradient(135deg, ${SHELL_NAV_BG}, ${SHELL_NAV_HOVER || "#22525f"})`,
        color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, fontWeight: 700, letterSpacing: "0.04em"
      }}>{initials}</div>

      <div style={{ marginTop: 12, fontSize: 14.5, fontWeight: 600, color: SHELL_INK }}>
        {name}
      </div>
      <div style={{ marginTop: 2, fontSize: 12.5, color: SHELL_MUTED }}>
        {role}
      </div>

      <div style={{
        marginTop: 14, width: "100%",
        display: "flex", flexDirection: "column", gap: 6,
        fontSize: 12.5, color: SHELL_INK
      }}>
        <a href={`tel:${phone}`} style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          padding: "7px 10px", borderRadius: 6,
          color: SHELL_INK, textDecoration: "none"
        }}>
          <Icon.Phone size={13} stroke={SHELL_NAV_BG} />
          {phone}
        </a>
        <a href={`mailto:${email}`} style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          padding: "7px 10px", borderRadius: 6,
          color: SHELL_INK, textDecoration: "none",
          wordBreak: "break-all"
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={SHELL_NAV_BG}
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          {email}
        </a>
      </div>
    </div>);

}

Object.assign(window, { PageDashboard });