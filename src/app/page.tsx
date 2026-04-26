"use client";

import { useState } from "react";

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function Home() {
  const [loading, setLoading] = useState<string | null>(null);

  async function checkout(priceId: string) {
    setLoading(priceId);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else alert(data.error || "Checkout failed");
    } catch {
      alert("Network error");
    } finally {
      setLoading(null);
    }
  }

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-[#252a33] bg-[#0f1115]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <ShieldIcon className="w-5 h-5 text-[#6366f1]" />
            TradeGuard
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="https://github.com/codedbybencorp/tradeguard" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-white transition">
              GitHub
            </a>
            <a href="#pricing" className="px-4 py-1.5 rounded-lg bg-[#6366f1] text-white font-medium hover:bg-[#5558e0] transition">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#6366f1]/10 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6366f1]/10 text-[#6366f1] text-sm font-medium mb-6 border border-[#6366f1]/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6366f1] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6366f1]" />
            </span>
            Now available — v0.1.0
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            A+ setups only.
            <br />
            <span className="text-[#6366f1]">Everything else is noise.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed">
            TradeGuard validates every setup against your risk rules <em>before</em> you enter.
            It calculates position size, checks daily limits, and only lets A+ setups through.
            Your account will thank you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#pricing" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#6366f1] text-white font-semibold hover:bg-[#5558e0] transition">
              Start Free
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a href="https://github.com/codedbybencorp/tradeguard" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#252a33] text-[#e2e8f0] font-semibold hover:border-[#6366f1]/50 hover:bg-[#6366f1]/5 transition">
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Problem / Demo */}
      <section className="py-20 px-4 border-t border-[#252a33]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Don't trade your P&L. Trade your plan.</h2>
          <p className="text-[#94a3b8] text-center max-w-xl mx-auto mb-16">
            Most traders don't blow up from one bad trade. They bleed out from dozens of mediocre ones taken on impulse.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* FAIL card */}
            <div className="rounded-2xl border border-red-500/20 bg-[#181b21] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                  <XIcon className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="font-semibold">Emotional Entry — Rejected</div>
                  <div className="text-sm text-[#94a3b8]">TSLA Long @ $245</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#94a3b8]">Trend</span><span className="text-red-400">8/25</span></div>
                <div className="flex justify-between"><span className="text-[#94a3b8]">S/R</span><span className="text-red-400">7/25</span></div>
                <div className="flex justify-between"><span className="text-[#94a3b8]">Confluence</span><span className="text-red-400">5/25</span></div>
                <div className="flex justify-between"><span className="text-[#94a3b8]">Timing</span><span className="text-red-400">6/25</span></div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-red-500/10 text-red-400 text-sm font-medium">
                ❌ Grade F (26/100) — Below minimum A. No trade.
              </div>
            </div>

            {/* PASS card */}
            <div className="rounded-2xl border border-[#22c55e]/20 bg-[#181b21] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#22c55e]/10 flex items-center justify-center">
                  <CheckIcon className="w-5 h-5 text-[#22c55e]" />
                </div>
                <div>
                  <div className="font-semibold">Validated Setup — Approved</div>
                  <div className="text-sm text-[#94a3b8]">NVDA Long @ $128.50</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#94a3b8]">Trend</span><span className="text-[#22c55e]">23/25</span></div>
                <div className="flex justify-between"><span className="text-[#94a3b8]">S/R</span><span className="text-[#22c55e]">22/25</span></div>
                <div className="flex justify-between"><span className="text-[#94a3b8]">Confluence</span><span className="text-[#22c55e]">20/25</span></div>
                <div className="flex justify-between"><span className="text-[#94a3b8]">Timing</span><span className="text-[#22c55e]">21/25</span></div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-[#22c55e]/10 text-[#22c55e] text-sm font-medium">
                ✅ Grade A (86/100) — Position: 22.2 shares. Risk: $100.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 border-t border-[#252a33]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What TradeGuard does</h2>
          <p className="text-[#94a3b8] text-center max-w-xl mx-auto mb-14">
            Mechanical discipline. No feelings. No FOMO. Just math.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Setup Scoring", desc: "4 dimensions scored 0-25: trend, S/R, confluence, timing. Total 0-100." },
              { title: "Grade Gating", desc: "Only A and A+ setups pass by default. No more B- trades 'just to be in the market.'" },
              { title: "Auto Position Sizing", desc: "Calculates exact share size from your stop distance and dollar risk limit." },
              { title: "Daily Budget Tracker", desc: "Tracks cumulative risk used today. Rejects trades that would push you over." },
              { title: "Correlated Exposure", desc: "Warns when you're over-exposed to related symbols. No hidden stacking." },
              { title: "Persistent History", desc: "Review all validations and plans. Know your pass rate, average score, best/worst." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-[#252a33] bg-[#181b21] p-5 hover:border-[#6366f1]/30 transition">
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 border-t border-[#252a33]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">How it works</h2>
          <div className="space-y-8">
            {[
              { step: "01", title: "Set your risk profile", desc: "Account size, max risk per trade, daily budget, minimum grade, minimum R:R." },
              { step: "02", title: "Score your setup", desc: "Rate trend alignment, S/R quality, confluence, and timing. Be honest — your account depends on it." },
              { step: "03", title: "Get the verdict", desc: "TradeGuard computes the grade, checks all risk gates, and gives you PASS or FAIL." },
              { step: "04", title: "Execute the plan", desc: "If it passes, you get exact position size, dollar risk, and daily budget impact." },
            ].map((s) => (
              <div key={s.step} className="flex gap-5 items-start">
                <div className="text-2xl font-bold text-[#6366f1]/40 shrink-0 w-10">{s.step}</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
                  <p className="text-[#94a3b8]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 border-t border-[#252a33]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Simple pricing</h2>
          <p className="text-[#94a3b8] text-center max-w-xl mx-auto mb-14">
            Start free. Upgrade when you're ready to protect your account.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free */}
            <div className="rounded-2xl border border-[#252a33] bg-[#181b21] p-8">
              <div className="text-sm font-medium text-[#94a3b8] mb-2">CLI</div>
              <div className="text-4xl font-bold mb-1">Free</div>
              <div className="text-sm text-[#94a3b8] mb-6">Forever</div>
              <ul className="space-y-3 text-sm mb-8">
                {["Full CLI with all commands", "Local JSON storage", "Setup validation & scoring", "Risk profile & budget tracking"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="https://github.com/codedbybencorp/tradeguard" target="_blank" rel="noreferrer" className="block w-full text-center py-2.5 rounded-xl border border-[#252a33] font-semibold hover:border-[#6366f1]/50 hover:bg-[#6366f1]/5 transition">
                Download on GitHub
              </a>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border border-[#6366f1]/30 bg-[#181b21] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-[#6366f1] text-white text-xs font-medium rounded-bl-lg">
                Popular
              </div>
              <div className="text-sm font-medium text-[#6366f1] mb-2">Web Dashboard</div>
              <div className="text-4xl font-bold mb-1">$29<span className="text-lg text-[#94a3b8] font-normal">/mo</span></div>
              <div className="text-sm text-[#94a3b8] mb-6">Or $199 lifetime</div>
              <ul className="space-y-3 text-sm mb-8">
                {["Everything in Free", "Hosted web dashboard", "Browser-based validation", "Cloud-synced history", "Priority support"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => checkout("price_monthly")}
                disabled={loading === "price_monthly"}
                className="block w-full text-center py-2.5 rounded-xl bg-[#6366f1] text-white font-semibold hover:bg-[#5558e0] transition disabled:opacity-50"
              >
                {loading === "price_monthly" ? "Loading..." : "Subscribe Monthly"}
              </button>
              <button
                onClick={() => checkout("price_lifetime")}
                disabled={loading === "price_lifetime"}
                className="block w-full text-center py-2.5 mt-3 rounded-xl border border-[#6366f1]/30 text-[#e2e8f0] font-semibold hover:bg-[#6366f1]/10 transition disabled:opacity-50"
              >
                {loading === "price_lifetime" ? "Loading..." : "Buy Lifetime — $199"}
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-[#94a3b8] mt-8">
            Stripe checkout. Cancel anytime. Lifetime = one-time payment, forever access.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 border-t border-[#252a33]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Every blown account starts with a skipped checklist.</h2>
          <p className="text-[#94a3b8] mb-8">
            TradeGuard is that checklist. Built by traders who got tired of watching good accounts die from bad discipline.
          </p>
          <a href="#pricing" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#6366f1] text-white font-semibold text-lg hover:bg-[#5558e0] transition">
            Get TradeGuard
            <ArrowRightIcon className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-[#252a33]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#94a3b8]">
          <div className="flex items-center gap-2">
            <ShieldIcon className="w-4 h-4" />
            <span className="font-semibold text-[#e2e8f0]">TradeGuard</span>
            <span>© 2026</span>
          </div>
          <div className="flex gap-6">
            <a href="https://github.com/codedbybencorp/tradeguard" target="_blank" rel="noreferrer" className="hover:text-white transition">GitHub</a>
            <a href="https://github.com/codedbybencorp/tradeguard/issues" target="_blank" rel="noreferrer" className="hover:text-white transition">Issues</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
