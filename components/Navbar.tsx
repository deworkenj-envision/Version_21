import Link from "next/link";

export function Navbar() {
  return (
    <div className="nav">
      <div className="container navInner">
        <Link href="/" className="brand">
          <span className="brandDot" />
          <span>PRINTLUXE V21</span>
        </Link>
        <div className="navLinks">
          <Link href="/products">Products</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/designer">Designer</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/admin">Admin</Link>
        </div>
        <div className="ctaRow">
          <Link href="/login" className="btnGhost">Sign in</Link>
          <Link href="/pricing" className="btn">Start order</Link>
        </div>
      </div>
    </div>
  );
}
