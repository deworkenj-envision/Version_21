import { DesignerStudio } from "@/components/DesignerStudio";

export default function DesignerPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Designer</div>
        <h1 className="pageTitle">Creative studio and artwork handoff.</h1>
        <p className="lead">Generate premium print concepts, save artwork, and simulate a customer design workflow.</p>
      </section>
      <section className="section">
        <DesignerStudio />
      </section>
    </main>
  );
}
