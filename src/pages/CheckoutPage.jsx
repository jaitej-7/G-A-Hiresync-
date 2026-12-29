import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { SEOHead } from "../components/common/SEOHead";

const CheckoutPage = () => {
  const location = useLocation();
  const saved = (() => {
    try {
      return JSON.parse(sessionStorage.getItem("hiresync_checkout") || "null");
    } catch {
      return null;
    }
  })();

  const [order, setOrder] = useState(
    location.state ||
      saved || {
        planName: "Standard",
        billingCycle: "Monthly",
        planPrice: 2999,
        addons: []
      }
  );

  const updateAddonQty = (id, delta) => {
    setOrder((prev) => {
      const nextAddons = (prev.addons || [])
        .map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0);
      const next = { ...prev, addons: nextAddons };
      try {
        sessionStorage.setItem("hiresync_checkout", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    gstin: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const isAuthenticated = Boolean(
    localStorage.getItem("token") ||
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("token")
  );

  const addonsTotal = (order.addons || []).reduce(
    (sum, item) => sum + item.qty * item.unitPrice,
    0
  );
  const grandTotal = (order.planPrice || 0) + addonsTotal;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen">
      <SEOHead
        title="Checkout | G A Hiresync"
        description="Complete your G A Hiresync plan and custom add-ons checkout."
        canonicalPath="/checkout"
      />

      <div className="mb-8">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 mb-4"
        >
          <Icon icon="solar:arrow-left-linear" aria-hidden="true" className="text-base" />
          Back to Pricing
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
          Checkout
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          Review your selected plan and custom add-ons before completing setup.
        </p>
      </div>

      {!isAuthenticated ? (
        <div className="bg-white rounded-2xl border border-neutral-200/80 p-8 sm:p-10 text-center shadow-2xs max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-800 flex items-center justify-center mx-auto mb-4">
            <Icon icon="solar:lock-password-bold-duotone" aria-hidden="true" className="text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-neutral-900 mb-2">
            Sign in to continue to Checkout
          </h2>
          <p className="text-sm text-neutral-600 mb-6">
            Please log in or create your workspace account so your {order.planName} plan and add-ons are linked to your account.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/app#login?redirect=/checkout"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-accent-10 hover:bg-accent-hover-10 text-white text-sm font-bold transition-colors"
            >
              Log in
            </a>
            <a
              href="/app#signup?redirect=/checkout"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-sm font-semibold transition-colors"
            >
              Create Account
            </a>
          </div>
        </div>
      ) : submitted ? (
        <div className="bg-white rounded-2xl border border-emerald-200 p-8 text-center shadow-2xs">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <Icon icon="solar:check-circle-bold" aria-hidden="true" className="text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-neutral-900 mb-2">
            Order Summary Confirmed
          </h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6">
            Thank you, {form.name || "there"}. Your {order.planName} plan
            {order.addons?.length ? ` with ${order.addons.length} custom add-on(s)` : ""} (₹{grandTotal.toLocaleString("en-IN")}) is ready. Our team will activate your workspace and send payment details to {form.email || "your email"}.
          </p>
          <Link
            to="/app#signup"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-accent-10 hover:bg-accent-hover-10 text-white text-sm font-bold transition-colors"
          >
            Go to Workspace Signup
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200/80 p-6 sm:p-8 shadow-2xs space-y-5"
          >
            <h2 className="text-lg font-bold text-neutral-900">
              Billing &amp; Workspace Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-neutral-700">
                Full Name *
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Priya Sharma"
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent-10/30"
                />
              </label>
              <label className="block text-xs font-semibold text-neutral-700">
                Work Email *
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="priya@agency.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent-10/30"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-neutral-700">
                Company / Agency Name *
                <input
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Apex Talent Partners"
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent-10/30"
                />
              </label>
              <label className="block text-xs font-semibold text-neutral-700">
                Phone Number *
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent-10/30"
                />
              </label>
            </div>
            <label className="block text-xs font-semibold text-neutral-700">
              GSTIN (Optional)
              <input
                type="text"
                value={form.gstin}
                onChange={(e) => setForm({ ...form, gstin: e.target.value })}
                placeholder="22AAAAA0000A1Z5"
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent-10/30"
              />
            </label>
            {!isAuthenticated && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-amber-900">Sign in required to complete payment</p>
                  <p className="text-xs text-amber-800 mt-0.5">
                    Log in or create your workspace account so your plan and add-ons are linked to your account.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="/app#login?redirect=/checkout"
                    className="px-3.5 py-2 rounded-lg bg-neutral-900 text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    Log in
                  </a>
                  <a
                    href="/app#signup?redirect=/checkout"
                    className="px-3.5 py-2 rounded-lg border border-neutral-300 bg-white text-neutral-800 text-xs font-semibold hover:bg-neutral-50 transition-colors"
                  >
                    Sign up
                  </a>
                </div>
              </div>
            )}
            <button
              type="submit"
              disabled={!isAuthenticated}
              className="w-full py-3.5 rounded-xl bg-accent-10 hover:bg-accent-hover-10 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Pay with Razorpay (₹{grandTotal.toLocaleString("en-IN")})
            </button>
          </form>

          <div className="lg:col-span-5 bg-neutral-50 rounded-2xl border border-neutral-200/80 p-6 h-fit">
            <h2 className="text-lg font-bold text-neutral-900 mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm border-b border-neutral-200 pb-4 mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-semibold text-neutral-900">{order.planName} Plan</span>
                  <span className="block text-xs text-neutral-500">{order.billingCycle}</span>
                </div>
                <span className="font-semibold text-neutral-900">
                  ₹{(order.planPrice || 0).toLocaleString("en-IN")}
                </span>
              </div>

              {(order.addons || []).map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-2 text-neutral-700">
                  <div className="min-w-0">
                    <span className="block truncate font-medium text-neutral-800">{item.title}</span>
                    <div className="inline-flex items-center gap-1.5 mt-1">
                      <button
                        type="button"
                        onClick={() => updateAddonQty(item.id, -1)}
                        aria-label={`Decrease ${item.title}`}
                        className="w-6 h-6 rounded border border-neutral-200 bg-white text-xs font-bold hover:bg-neutral-100 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-xs font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateAddonQty(item.id, 1)}
                        aria-label={`Increase ${item.title}`}
                        className="w-6 h-6 rounded border border-neutral-200 bg-white text-xs font-bold hover:bg-neutral-100 cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => updateAddonQty(item.id, -item.qty)}
                        aria-label={`Remove ${item.title}`}
                        title={`Remove ${item.title}`}
                        className="ml-1 p-1 rounded text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Icon icon="solar:trash-bin-trash-linear" aria-hidden="true" className="text-sm" />
                      </button>
                    </div>
                  </div>
                  <span className="font-medium shrink-0">
                    ₹{(item.qty * item.unitPrice).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-base font-bold text-neutral-900">
              <span>Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
            <p className="text-xs text-neutral-500 mt-2">
              Applicable taxes (GST) calculated at invoicing. Top-ups are additive and never reset existing data.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
