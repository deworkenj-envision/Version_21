export function AdminConsole() {
  const jobs = [
    { id: "PLX-2091", customer: "Lakeview Realty", product: "Flyers", stage: "Proof approval", value: "$348" },
    { id: "PLX-2092", customer: "Northshore Coffee", product: "Sticker Pack", stage: "Printing", value: "$126" },
    { id: "PLX-2093", customer: "Elsinore Events", product: "Banner", stage: "Packaging", value: "$214" },
    { id: "PLX-2094", customer: "Apex Legal", product: "Business Cards", stage: "Awaiting payment", value: "$98" }
  ];

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="grid3">
        <div className="glass panelStat"><div className="muted">Today revenue</div><strong>$3,482</strong></div>
        <div className="glass panelStat"><div className="muted">Orders in production</div><strong>18</strong></div>
        <div className="glass panelStat"><div className="muted">Approvals blocked</div><strong>4</strong></div>
      </div>

      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">Operations queue</div>
        <h2>Admin workflow</h2>
        <table className="table">
          <thead><tr><th>Order</th><th>Customer</th><th>Product</th><th>Stage</th><th>Value</th></tr></thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}><td>{job.id}</td><td>{job.customer}</td><td>{job.product}</td><td>{job.stage}</td><td>{job.value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
