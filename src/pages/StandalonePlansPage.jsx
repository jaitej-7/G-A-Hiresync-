import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const ADDON_CATALOG = [
  { id: 'credits-1k', title: '1,000 AI Credits', unitPrice: 200, unitSize: 1000, unitName: 'credits', unitLabel: '₹200 / 1,000', desc: '₹2 per 10 credits • Sprint burst top-up' },
  { id: 'recruiter', title: 'Extra Recruiter Seat', unitPrice: 50, unitSize: 1, unitName: 'recruiters', unitLabel: '₹50 / recruiter', desc: 'Add extra recruiter seats on demand' },
  { id: 'job', title: 'Active Job Slot', unitPrice: 30, unitSize: 1, unitName: 'jobs', unitLabel: '₹30 / job', desc: 'Expand active job slots beyond your base tier limit' },
  { id: 'linkedin', title: 'LinkedIn Post', unitPrice: 5, unitSize: 1, unitName: 'posts', unitLabel: '₹5 / post', desc: 'Expand monthly LinkedIn job postings' },
  { id: 'email', title: 'Commercial Mail Pack', unitPrice: 200, unitSize: 100, unitName: 'emails', unitLabel: '₹200 / 100 emails', desc: '₹2 per email • Candidate & client outreach' },
  { id: 'whatsapp', title: 'WhatsApp Message Pack', unitPrice: 150, unitSize: 100, unitName: 'msgs', unitLabel: '₹150 / 100 msgs', desc: '₹1.50 per msg • Automated WhatsApp messaging' },
  { id: 'sms', title: 'SMS Message Pack', unitPrice: 150, unitSize: 100, unitName: 'msgs', unitLabel: '₹150 / 100 msgs', desc: '₹1.50 per msg • Automated SMS alerts' },
  { id: 'storage', title: 'Resume Storage Pack', unitPrice: 50, unitSize: 5, unitName: 'GB', unitLabel: '₹50 / 5 GB', desc: '₹10 per GB • Expand your private agency vault' }
];

const StandalonePlansPage = ({ onPlanActivated, onBack, activePlanName } = {}) => {
  const currentPlan = activePlanName || sessionStorage.getItem('activePlanName') || null;
  const [isYearly, setIsYearly] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('Standard');
  const [planInCart, setPlanInCart] = useState(false);
  const [addonQty, setAddonQty] = useState({});
  const [isCheckout, setIsCheckout] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paidAmount, setPaidAmount] = useState(0);
  const [paidMessage, setPaidMessage] = useState('');

  const plans = [
    {
      name: 'Freemium',
      price: '₹0',
      sub: 'Monthly only • 1,000 AI credits',
      features: ['All 6 Role Portals', '2 Active Jobs • 2 Recruiters', '512 MB Storage']
    },
    {
      name: 'Standard',
      price: isYearly ? '₹2,875' : '₹2,999',
      sub: isYearly ? 'billed ₹34,499/yr • 7,500 AI credits' : 'billed monthly • 7,500 AI credits',
      features: ['All 6 Role Portals', '15 Active Jobs • 5 Recruiters', '10 GB Storage • Gatherly & LinkedIn']
    },
    {
      name: 'Business',
      price: isYearly ? '₹4,750' : '₹4,999',
      sub: isYearly ? 'billed ₹56,999/yr • 12,500 AI credits' : 'billed monthly • 12,500 AI credits',
      features: ['All 6 Role Portals', '30 Active Jobs • 10 Recruiters', '20 GB Storage • Higher Messaging Quotas'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      sub: 'Annual contract • Custom AI credit pools',
      features: ['All 6 Role Portals + Custom RBAC', 'Custom Jobs, Recruiters & Storage', 'SSO/SAML & Dedicated Support']
    }
  ];

  const updateQty = (id, delta) => {
    setAddonQty((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const selectedAddons = ADDON_CATALOG.filter((a) => (addonQty[a.id] || 0) > 0).map((a) => ({
    ...a,
    qty: addonQty[a.id]
  }));
  const addonsTotal = selectedAddons.reduce((s, a) => s + a.qty * a.unitPrice, 0);
  const planTotal = !planInCart
    ? 0
    : selectedPlan === 'Standard'
      ? isYearly ? 34499 : 2999
      : selectedPlan === 'Business'
        ? isYearly ? 56999 : 4999
        : 0;
  const grandTotal = planTotal + addonsTotal;

  if (isCheckout) {
    const gstAmount = Math.round(grandTotal * 0.18);
    const payableTotal = grandTotal + gstAmount;
    return (
      <div style={{ marginLeft: 'auto', marginRight: 'auto' }} className="w-full min-w-0 p-6 sm:p-8 pb-24 max-w-6xl space-y-6">
        <button
          type="button"
          onClick={() => setIsCheckout(false)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          ← Back to Plans &amp; Add-Ons
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Checkout</h1>
          <p className="text-sm text-slate-500 mt-1">
            Review your cart items and GST breakdown before completing payment.
          </p>
        </div>
        {currentPlan && (
        <div className="bg-white rounded-xl border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              Active Plan
            </span>
            <span className="text-sm font-bold text-slate-900">{currentPlan} Plan</span>
          </div>
          <span className="text-xs text-slate-500">
            Upgrade your plan below or add custom add-ons anytime.
          </span>
        </div>
      )}

      {paidMessage && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 font-medium">
            {paidMessage}
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Cart Summary */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Cart Summary</h2>
            <div className="divide-y divide-slate-100 text-sm">
              {planInCart && (
                <div className="py-3.5 flex justify-between items-center gap-3">
                  <div>
                    <span className="font-semibold text-slate-900">{selectedPlan} Plan</span>
                    <span className="block text-xs text-slate-500">
                      {isYearly ? 'Annual (one-time)' : 'Monthly'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-slate-900">₹{planTotal.toLocaleString('en-IN')}</span>
                    <button
                      type="button"
                      onClick={() => setPlanInCart(false)}
                      aria-label="Remove plan"
                      className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Icon icon="solar:trash-bin-trash-linear" aria-hidden="true" className="text-sm" />
                    </button>
                  </div>
                </div>
              )}
              {selectedAddons.map((item) => (
                <div key={item.id} className="py-3.5 flex justify-between items-center gap-3">
                  <div>
                    <span className="font-medium text-slate-900">{item.title}</span>
                    <span className="block text-xs text-slate-500">
                      {(item.qty * item.unitSize).toLocaleString('en-IN')} {item.unitName}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="w-6 h-6 rounded border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-xs font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="w-6 h-6 rounded border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-semibold text-slate-900 w-16 text-right">
                      ₹{(item.qty * item.unitPrice).toLocaleString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -item.qty)}
                      aria-label={`Remove ${item.title}`}
                      className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Icon icon="solar:trash-bin-trash-linear" aria-hidden="true" className="text-sm" />
                    </button>
                  </div>
                </div>
              ))}
              {!planInCart && selectedAddons.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-500">
                  Your cart is empty. Go back to add a plan or add-ons.
                </p>
              )}
            </div>
          </div>

          {/* Right: Pricing Breakdown & Payment */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">Payment Summary</h2>
            <div className="space-y-2.5 text-sm text-slate-700 border-b border-slate-100 pb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span className="font-medium text-slate-900">₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-base font-bold text-slate-900">
              <span>Total Payable</span>
              <span>₹{payableTotal.toLocaleString('en-IN')}</span>
            </div>
            <button
              type="button"
              disabled={grandTotal === 0}
              onClick={() => {
                setPaidAmount(payableTotal);
                setShowSuccessModal(true);
              }}
              className="w-full py-3 rounded-lg bg-[#002266] hover:bg-[#001a4d] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Pay with Razorpay (₹{payableTotal.toLocaleString('en-IN')})
            </button>
            <p className="text-[11px] text-slate-500 text-center">
              All add-ons remain active until your active base plan expires.
            </p>
          </div>
        </div>

        {/* Recommended Add-Ons */}
        <div className="pt-4 w-full min-w-0 overflow-hidden">
          <h2 className="text-base font-bold text-slate-900 mb-3">Recommended Add-Ons</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 w-full">
            {ADDON_CATALOG.map((addon) => (
              <div
                key={addon.id}
                className="min-w-[240px] max-w-[260px] shrink-0 bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{addon.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{addon.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs font-semibold text-blue-700">{addon.unitLabel}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(addon.id, 1)}
                    className="px-3 py-1 rounded-lg bg-[#002266] hover:bg-[#001a4d] text-white text-xs font-semibold cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {showSuccessModal && createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <Icon icon="solar:check-circle-bold" aria-hidden="true" className="text-3xl" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Payment Successful!</h2>
              <p className="text-sm text-slate-600">
                Your payment of <strong>₹{paidAmount.toLocaleString('en-IN')}</strong> (incl. 18% GST) has been received and your {planInCart ? `${selectedPlan} Plan` : 'add-ons'} will be activated shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowSuccessModal(false);
                  setIsCheckout(false);
                  setPlanInCart(false);
                  setAddonQty({});
                  if (planInCart) {
                    sessionStorage.setItem('activePlanName', selectedPlan);
                  }
                  if (onPlanActivated) onPlanActivated();
                }}
                className="w-full py-2.5 rounded-lg bg-[#002266] hover:bg-[#001a4d] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>,
          document.body
        )}
      </div>
    );
  }

  return (
    <div style={{ marginLeft: 'auto', marginRight: 'auto' }} className="w-full min-w-0 p-6 sm:p-8 pb-32 max-w-6xl space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <Icon icon="solar:arrow-left-linear" aria-hidden="true" className="text-sm" /> Back
            </button>
          ) : (
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <Icon icon="solar:arrow-left-linear" aria-hidden="true" className="text-sm" /> Back to Pricing
            </Link>
          )}
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Plans &amp; Add-Ons</h1>
          <p className="text-sm text-slate-500 mt-1">
            Upgrade your agency plan or purchase additive top-up packs. Add-ons remain active until your base plan expires.
          </p>
        </div>
        <div className="flex justify-center">
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${!isYearly ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${isYearly ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
            >
              Yearly
            </button>
          </div>
        </div>
      </div>

      {currentPlan && (
        <div className="bg-white rounded-xl border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              Active Plan
            </span>
            <span className="text-sm font-bold text-slate-900">{currentPlan} Plan</span>
          </div>
          <span className="text-xs text-slate-500">
            Upgrade your plan below or add custom add-ons anytime.
          </span>
        </div>
      )}

      {paidMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 font-medium">
          {paidMessage}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {(isYearly ? plans.filter((p) => p.name !== 'Freemium') : plans.filter((p) => p.name !== 'Enterprise')).map((plan) => (
          <div
            key={plan.name}
            className={`bg-white rounded-xl border p-5 flex flex-col justify-between ${plan.popular ? 'border-blue-600 ring-1 ring-blue-600/20' : 'border-slate-200'}`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>
                {plan.popular && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    Popular
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold text-slate-900">
                {plan.price}
                {plan.price !== 'Custom' && <span className="text-xs font-normal text-slate-500"> /mo</span>}
              </div>
              <p className="text-xs text-slate-500 mt-1 mb-4">{plan.sub}</p>
              <ul className="space-y-2 text-xs text-slate-700 mb-5">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {plan.name === 'Standard' || plan.name === 'Business' ? (
              <button
                type="button"
                onClick={() => {
                  if (planInCart && selectedPlan === plan.name) {
                    setPlanInCart(false);
                  } else {
                    setSelectedPlan(plan.name);
                    setPlanInCart(true);
                  }
                }}
                className={`w-full py-2.5 rounded-lg text-white text-xs font-semibold transition-colors cursor-pointer ${
                  planInCart && selectedPlan === plan.name
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                {planInCart && selectedPlan === plan.name ? 'Selected ✓' : `Select ${plan.name}`}
              </button>
            ) : (
              <a
                href={plan.name === 'Enterprise' ? '/contact-us' : '#'}
                className="w-full py-2.5 rounded-lg border border-slate-300 text-center text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Current Free Tier'}
              </a>
            )}
          </div>
        ))}
      </div>

      <div>
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">Compare Plans &amp; Capabilities</h2>
          <p className="text-xs text-slate-500 mt-1">
            Side-by-side breakdown of limits, AI credits, and platform modules across all 4 tiers.
          </p>
        </div>
        <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">Feature</th>
                <th className="py-3.5 px-4 text-center">Freemium</th>
                <th className="py-3.5 px-4 text-center">Standard</th>
                <th className="py-3.5 px-4 text-center text-blue-700">Business</th>
                <th className="py-3.5 px-4 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {[
                {
                  category: 'Workspace & Quotas',
                  rows: [
                    ['Role Access', 'All 6 Role Portals', 'All 6 Role Portals', 'All 6 Role Portals', 'All 6 + Custom RBAC'],
                    ['AI Credits', '1,000', '7,500', '12,500', 'Custom'],
                    ['Active Jobs', '2', '15', '30', 'Custom'],
                    ['Team Recruiters', '2', '5', '10', 'Custom'],
                    ['Storage', '512 MB', '10,240 MB (10 GB)', '20,480 MB (20 GB)', 'Custom']
                  ]
                },
                {
                  category: 'Sourcing & Talent',
                  rows: [
                    ['Job Board Posting Access', '✓', '✓', '✓', '✓'],
                    ['Resume Bank', '✓', '✓', '✓', '✓'],
                    ['LinkedIn Posts', '—', '100', '250', 'Custom']
                  ]
                },
                {
                  category: 'Collaboration & Interviews',
                  rows: [
                    ['In-App Chat', '✓', '✓', '✓', '✓'],
                    ['Meeting (Gatherly)', '—', '✓', '✓', '✓']
                  ]
                },
                {
                  category: 'Outreach & Messaging',
                  rows: [
                    ['Commercial Mails (Notify Candidate)', '—', '1,500', '2,500', 'Custom'],
                    ['WhatsApp Messages', '—', '100', '150', 'Custom'],
                    ['SMS Messages', '—', '50', '100', 'Custom']
                  ]
                }
              ].flatMap((group) => [
                <tr key={group.category} className="bg-slate-50/90">
                  <td colSpan={5} className="py-2 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {group.category}
                  </td>
                </tr>,
                ...group.rows.map(([label, f, s, p, e], idx) => (
                  <tr key={`${group.category}-${idx}`} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{label}</td>
                    {[f, s, p, e].map((val, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3.5 px-4 text-center ${
                          val === '✓' ? 'text-emerald-600 font-bold text-base' : val === '—' ? 'text-slate-300' : 'text-slate-700 font-medium'
                        } ${cIdx === 2 ? 'bg-blue-50/30' : ''}`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))
              ])}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">Custom Add-Ons</h2>
        <p className="text-xs font-semibold text-blue-700 mb-4">
          Note: All add-ons remain active until your active base plan expires.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ADDON_CATALOG.map((addon) => {
            const qty = addonQty[addon.id] || 0;
  return (
              <div
                key={addon.id}
                className={`bg-white rounded-xl border p-4 flex flex-col justify-between ${qty > 0 ? 'border-blue-600 ring-1 ring-blue-600/20' : 'border-slate-200'}`}
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{addon.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-3">{addon.desc}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-blue-700">
                    {qty > 0 ? (
                      <>
                        ₹{(qty * addon.unitPrice).toLocaleString('en-IN')}
                        <span className="block text-[10px] font-medium text-slate-500">
                          {(qty * addon.unitSize).toLocaleString('en-IN')} {qty * addon.unitSize === 1 ? addon.unitName.replace(/s$/, '') : addon.unitName}
                        </span>
                      </>
                    ) : (
                      addon.unitLabel
                    )}
                  </span>
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => updateQty(addon.id, -1)}
                      disabled={qty === 0}
                      aria-label={`Decrease ${addon.title}`}
                      className="w-7 h-7 rounded border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 text-xs font-bold disabled:text-slate-400 disabled:border-slate-200 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002266]/40"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={0}
                      value={qty}
                      onChange={(e) =>
                        setAddonQty((prev) => ({
                          ...prev,
                          [addon.id]: Math.max(0, parseInt(e.target.value || '0', 10) || 0)
                        }))
                      }
                      aria-label={`${addon.title} quantity`}
                      className="w-10 h-7 text-center text-xs font-bold text-slate-900 border border-slate-300 rounded py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002266]/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateQty(addon.id, 1)}
                      aria-label={`Increase ${addon.title}`}
                      className="w-7 h-7 rounded bg-[#002266] hover:bg-[#001a4d] text-white text-xs font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002266]/40"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {(planInCart || selectedAddons.length > 0) && (
        <div role="region" aria-label="Shopping cart summary" style={{ marginLeft: 'auto', marginRight: 'auto' }} className="sticky bottom-5 z-40 mt-6 w-fit max-w-[calc(100%-2rem)] bg-white rounded-full px-5 py-2.5 border border-slate-300 shadow-xl flex items-center gap-4">
          <div aria-live="polite" className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap">
            <span className="font-semibold text-slate-900">
              {planInCart ? `${selectedPlan} Plan` : 'Add-ons'}
            </span>
            {selectedAddons.length > 0 && (
              <span className="text-slate-500">+{selectedAddons.length} add-on{selectedAddons.length > 1 ? 's' : ''}</span>
            )}
            <span className="text-slate-300">•</span>
            <span className="font-bold text-slate-900">₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsCheckout(true)}
            className="px-4 py-1.5 rounded-full bg-[#002266] hover:bg-[#001a4d] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002266]/40 focus-visible:ring-offset-2"
          >
            <Icon icon="solar:cart-large-minimalistic-linear" aria-hidden="true" className="mr-1.5 text-sm inline-block align-middle" />
            Checkout →
          </button>
        </div>
      )}
    </div>
  );
};

export default StandalonePlansPage;
