export default function LoginPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Sign in</div>
        <h1 className="pageTitle">Access your PrintLuxe workspace.</h1>
        <p className="lead">This is still a front-end auth screen. The production pass can connect real auth providers next.</p>
      </section>
      <section className="section">
        <div className="glass authCard">
          <div className="formGrid">
            <label className="field"><span>Email</span><input className="input" type="email" placeholder="name@company.com" /></label>
            <label className="field"><span>Password</span><input className="input" type="password" placeholder="••••••••" /></label>
          </div>
          <div className="ctaRow" style={{ marginTop: 16 }}>
            <button className="btn">Sign in</button>
            <button className="btnGhost">Create account</button>
          </div>
        </div>
      </section>
    </main>
  );
}
