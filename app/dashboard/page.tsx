import { DashboardShell } from "@/components/DashboardShell";

export default function DashboardPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Dashboard</div>
        <h1 className="pageTitle">Customer account center.</h1>
        <p className="lead">V21 expands the dashboard into saved quotes, artwork storage, billing details, and richer order visibility.</p>
      </section>
      <section className="section">
        <DashboardShell />
      </section>
    </main>
  );
}
