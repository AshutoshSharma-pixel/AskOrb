// Client-side checkout. payFetch runs a report request; if the server says
// payment is required it opens Razorpay (India) or PayPal (everywhere else),
// confirms the payment, then repeats the request once.

type Order =
  | { provider: "razorpay"; orderId: string; amount: number; currency: string; display: string; keyId: string; name: string }
  | { provider: "paypal"; orderId: string; amount: number; currency: string; display: string; clientId: string; name: string };

const loaded: Record<string, Promise<void>> = {};
function loadScript(src: string): Promise<void> {
  if (!loaded[src]) {
    loaded[src] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src; s.async = true;
      s.onload = () => res();
      s.onerror = () => { delete loaded[src]; rej(new Error("Could not load the payment window. Check your connection and try again.")); };
      document.head.appendChild(s);
    });
  }
  return loaded[src];
}

async function verify(product: string, body: Record<string, unknown>) {
  const r = await fetch("/api/pay/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product, ...body }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Payment could not be confirmed.");
  try { localStorage.removeItem("orb_pending"); } catch {}
}

/** If the last checkout finished at the provider but this browser never got the confirmation, unlock it now. */
export async function recoverPending(product: string): Promise<boolean> {
  try {
    const p = JSON.parse(localStorage.getItem("orb_pending") || "null");
    if (!p || p.product !== product || Date.now() - p.t > 3 * 86400000) return false;
    const r = await fetch("/api/pay/recover", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) });
    if (r.ok) return true;
    if (r.status !== 404 || Date.now() - p.t > 86400000) localStorage.removeItem("orb_pending");
  } catch {}
  return false;
}

function razorpay(product: string, o: Extract<Order, { provider: "razorpay" }>): Promise<void> {
  return loadScript("https://checkout.razorpay.com/v1/checkout.js").then(() => new Promise<void>((resolve, reject) => {
    const R = (window as any).Razorpay;
    if (!R) return reject(new Error("Payment window did not load."));
    const rzp = new R({
      key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency, name: "AskOrb", description: o.name,
      theme: { color: "#6d4df0" },
      handler: (resp: any) => verify(product, { provider: "razorpay", orderId: resp.razorpay_order_id, paymentId: resp.razorpay_payment_id, signature: resp.razorpay_signature }).then(resolve, reject),
      modal: { ondismiss: () => reject(new Error("Payment cancelled.")) },
    });
    rzp.on("payment.failed", (e: any) => reject(new Error(e?.error?.description || "Payment failed. You have not been charged.")));
    rzp.open();
  }));
}

function paypal(product: string, o: Extract<Order, { provider: "paypal" }>): Promise<void> {
  const src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(o.clientId)}&currency=${o.currency}&intent=capture&disable-funding=credit`;
  return loadScript(src).then(() => new Promise<void>((resolve, reject) => {
    const pp = (window as any).paypal;
    if (!pp?.Buttons) return reject(new Error("PayPal did not load."));
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;background:rgba(5,4,12,.78);padding:16px";
    wrap.innerHTML = `<div style="width:100%;max-width:400px;border-radius:24px;border:1px solid rgba(255,255,255,.14);background:#0d0b18;padding:28px;color:#f2eefc;font-family:inherit"><p style="font-size:20px;margin:0">${o.name}</p><p style="margin:6px 0 20px;color:#a39dbb;font-size:14px">Total ${o.display}. Pay securely with PayPal or a card.</p><div id="orb-pp"></div><button id="orb-pp-x" style="margin-top:16px;width:100%;background:none;border:0;color:#a39dbb;font-size:13px;cursor:pointer">Cancel</button></div>`;
    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    wrap.querySelector("#orb-pp-x")!.addEventListener("click", () => { close(); reject(new Error("Payment cancelled.")); });
    pp.Buttons({
      style: { layout: "vertical", shape: "pill", label: "pay" },
      createOrder: () => o.orderId,
      onApprove: async () => { try { await verify(product, { provider: "paypal", orderId: o.orderId }); close(); resolve(); } catch (e) { close(); reject(e); } },
      onCancel: () => { close(); reject(new Error("Payment cancelled.")); },
      onError: () => { close(); reject(new Error("PayPal ran into a problem. You have not been charged.")); },
    }).render("#orb-pp");
  }));
}

export async function pay(product: string): Promise<void> {
  const r = await fetch("/api/pay/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Checkout is not available right now.");
  const o = j as Order;
  try { localStorage.setItem("orb_pending", JSON.stringify({ product, provider: o.provider, orderId: o.orderId, t: Date.now() })); } catch {}
  return o.provider === "razorpay" ? razorpay(product, o) : paypal(product, o);
}

export async function payFetch(product: string, url: string, init: RequestInit): Promise<Response> {
  let r = await fetch(url, init);
  if (r.status === 402) {
    await pay(product);
    r = await fetch(url, init);
  }
  return r;
}
