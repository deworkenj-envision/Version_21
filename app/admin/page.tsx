import { AdminConsole } from "@/components/AdminConsole";

export default function AdminPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Admin</div>
        <h1 className="pageTitle">Operations and fulfillment console.</h1>
        <p className="lead">A V21 admin view for queue monitoring, blocked approvals, and order visibility.</p>
      </section>
      <section className="section">
        <AdminConsole />
      </section>
    </main>
  );
}
