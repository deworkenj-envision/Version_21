import Link from "next/link";

const features = [
  "Premium storefront with polished product and pricing flow",
  "Local quote saving and cart simulation for rapid demos",
  "Customer dashboard with orders, artwork, and billing snapshot",
  "Checkout experience with shipping, payment, and order summary",
  "Admin operations view with queue, revenue, and fulfillment states",
  "AI-style design brief generator for mock creative workflows"
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container heroGrid">
          <div>
            <div className="eyebrow">V21 premium SaaS prototype</div>
            <h1 className="headline">A fuller print platform with quoting, checkout, dashboard, design tools, and admin controls.</h1>
            <p className="lead">
              V21 upgrades the V20 shell into a much more complete product demo. It now includes a richer quote system,
              local saved quotes, a customer dashboard, a checkout journey, a mock design studio, and an admin operations view.
            </p>
            <div className="ctaRow" style={{ marginTop: 22 }}>
              <Link href="/pricing" className="btn">Build a quote</Link>
              <Link href="/designer" className="btnGhost">Open designer</Link>
              <Link href="/dashboard" className="btnGhost">Customer dashboard</Link>
            </div>
            <div className="stats">
              <div className="stat"><strong>6</strong><span className="muted">Core flows</span></div>
              <div className="stat"><strong>1</strong><span className="muted">Unified experience</span></div>
              <div className="stat"><strong>V21</strong><span className="muted">SaaS upgrade delivered</span></div>
            </div>
          </div>
          <div className="glass heroCard">
            <div className="kicker">What changed from V20</div>
            <h3>From shell to interactive product demo</h3>
            <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
              {features.map((feature) => (<div className="card" key={feature}><p style={{ margin: 0 }}>{feature}</p></div>))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid3">
          <div className="card"><div className="kicker">Storefront</div><h3>Luxury UI and clearer conversion path</h3><p>Products, pricing, and conversion pages feel much closer to a premium VistaPrint-style experience.</p></div>
          <div className="card"><div className="kicker">Accounts</div><h3>Dashboard and order visibility</h3><p>Customers can review mock orders, billing, stored artwork, and saved quotes in one place.</p></div>
          <div className="card"><div className="kicker">Operations</div><h3>Admin and fulfillment workflow</h3><p>Admins can review queue state, revenue cards, and approval bottlenecks for a more complete SaaS story.</p></div>
        </div>
      </section>
    </main>
  );
}
