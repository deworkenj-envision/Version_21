"use client";

import { useEffect, useMemo, useState } from "react";
import { addOrder, clearCart, getCart } from "@/lib/store";

export function CheckoutExperience() {
  const [cart, setCart] = useState(getCart());
  const [shipping, setShipping] = useState("Ground");
  const [payment, setPayment] = useState("Card");
  const [placed, setPlaced] = useState(false);

  useEffect(() => { setCart(getCart()); }, []);

  const fees = useMemo(() => {
    const subtotal = cart?.total ?? 0;
    const processing = subtotal * 0.029;
    return { processing, final: subtotal + processing };
  }, [cart]);

  const placeOrder = () => {
    if (!cart) return;
    addOrder({
      id: `PLX-${Date.now().toString().slice(-4)}`,
      product: cart.product,
      total: Number(fees.final.toFixed(2)),
      status: "Pending Payment",
      eta: "Apr 4"
    });
    clearCart();
    setCart(null);
    setPlaced(true);
  };

  return (
    <div className="calculator">
      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">Checkout</div>
        <h2>Finish your order</h2>
        <p className="muted">This V21 checkout is a front-end payment flow prototype. It simulates the experience without a live Stripe connection yet.</p>

        <div className="formGrid" style={{ marginTop: 18 }}>
          <label className="field"><span>Full name</span><input className="input" defaultValue="John DeWorken" /></label>
          <label className="field"><span>Email</span><input className="input" defaultValue="john@example.com" /></label>
          <label className="field"><span>Shipping speed</span><select className="select" value={shipping} onChange={(e) => setShipping(e.target.value)}><option>Ground</option><option>Express</option></select></label>
          <label className="field"><span>Payment method</span><select className="select" value={payment} onChange={(e) => setPayment(e.target.value)}><option>Card</option><option>Apple Pay</option><option>Invoice</option></select></label>
        </div>

        {placed ? <p className="notice" style={{ marginTop: 16 }}>Order placed into the demo queue. Check the dashboard to see it appear.</p> : null}
      </div>

      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">Order summary</div>
        {!cart ? (
          <p className="muted">No quote has been sent to checkout yet. Start on the pricing page and click Continue to checkout.</p>
        ) : (
          <>
            <h2>{cart.product}</h2>
            <div className="summaryItem"><span className="muted">Quantity</span><strong>{cart.quantity}</strong></div>
            <div className="summaryItem"><span className="muted">Quote total</span><strong>${cart.total.toFixed(2)}</strong></div>
            <div className="summaryItem"><span className="muted">Processing</span><strong>${fees.processing.toFixed(2)}</strong></div>
            <div className="summaryItem"><span className="muted">Shipping method</span><strong>{shipping}</strong></div>
            <div className="summaryItem" style={{ borderBottom: 0 }}><span className="muted">Amount due</span><strong>${fees.final.toFixed(2)}</strong></div>
            <div className="ctaRow" style={{ marginTop: 16 }}><button className="btn" onClick={placeOrder}>Place order</button></div>
          </>
        )}
      </div>
    </div>
  );
}
