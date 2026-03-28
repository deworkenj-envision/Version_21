"use client";

import { useEffect, useMemo, useState } from "react";
import { getArtwork, getOrders, getQuotes } from "@/lib/store";

type Tab = "overview" | "orders" | "quotes" | "artwork" | "billing";

export function DashboardShell() {
  const [tab, setTab] = useState<Tab>("overview");
  const [orders, setOrders] = useState(getOrders());
  const [quotes, setQuotes] = useState(getQuotes());
  const [artwork, setArtwork] = useState(getArtwork());

  useEffect(() => {
    setOrders(getOrders());
    setQuotes(getQuotes());
    setArtwork(getArtwork());
  }, []);

  const revenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);

  return (
    <div className="dashboardGrid">
      <aside className="glass sidebar">
        <strong>Customer dashboard</strong>
        <div style={{ marginTop: 14 }}>
          {[
            ["overview", "Overview"],
            ["orders", "Orders"],
            ["quotes", "Saved Quotes"],
            ["artwork", "Artwork"],
            ["billing", "Billing"]
          ].map(([value, label]) => (
            <button key={value} className={`sideLink ${tab === value ? "active" : ""}`} onClick={() => setTab(value as Tab)}>
              {label}
            </button>
          ))}
        </div>
      </aside>

      <div style={{ display: "grid", gap: 18 }}>
        <div className="glass" style={{ padding: 22 }}>
          <div className="kicker">Account snapshot</div>
          <h2 style={{ marginBottom: 6 }}>Welcome back, John</h2>
          <p className="muted">V21 adds more realistic customer views, locally saved quotes, stored artwork, and a checkout handoff.</p>
          <div className="stats">
            <div className="stat"><strong>{orders.length}</strong><span className="muted">Orders</span></div>
            <div className="stat"><strong>{quotes.length}</strong><span className="muted">Saved quotes</span></div>
            <div className="stat"><strong>${revenue.toFixed(2)}</strong><span className="muted">Lifetime value</span></div>
          </div>
        </div>

        {tab === "overview" && (
          <div className="glass" style={{ padding: 22 }}>
            <div className="notice">Next best action: upload artwork for orders that are blocked in prepress review.</div>
            <div className="grid2" style={{ marginTop: 16 }}>
              <div className="card"><h3>Production health</h3><p>{orders.filter((order) => order.status === "In Production").length} orders are currently on press and 1 needs artwork approval.</p></div>
              <div className="card"><h3>Customer value</h3><p>Your strongest repeat demand is premium paper goods, especially cards and flyers.</p></div>
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="glass" style={{ padding: 22 }}>
            <h3>Recent orders</h3>
            <table className="table">
              <thead><tr><th>Order</th><th>Product</th><th>Status</th><th>ETA</th><th>Total</th></tr></thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}><td>{order.id}</td><td>{order.product}</td><td>{order.status}</td><td>{order.eta}</td><td>${order.total.toFixed(2)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "quotes" && (
          <div className="glass" style={{ padding: 22 }}>
            <h3>Saved quotes</h3>
            {quotes.length === 0 ? <p className="muted">No quotes saved yet. Use the pricing page to create one.</p> : (
              <div style={{ display: "grid", gap: 12 }}>
                {quotes.map((quote) => (
                  <div key={quote.id} className="card compactCard">
                    <div className="productMeta">
                      <div><strong>{quote.product}</strong><p className="muted" style={{ margin: "6px 0 0" }}>{quote.quantity} units • {quote.turnaround}</p></div>
                      <strong>${quote.total.toFixed(2)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "artwork" && (
          <div className="glass" style={{ padding: 22 }}>
            <h3>Artwork library</h3>
            <div style={{ display: "grid", gap: 12 }}>
              {artwork.map((item) => (
                <div key={item} className="card compactCard"><div className="productMeta"><span>{item}</span><span className="muted">Ready for proofing</span></div></div>
              ))}
            </div>
          </div>
        )}

        {tab === "billing" && (
          <div className="glass" style={{ padding: 22 }}>
            <h3>Billing profile</h3>
            <div className="grid2">
              <div className="card"><strong>Primary payment method</strong><p className="muted">Visa ending in 2048</p></div>
              <div className="card"><strong>Default shipping</strong><p className="muted">Lake Elsinore, CA • Ground</p></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
