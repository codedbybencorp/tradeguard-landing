"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[#0f1115] text-[#e2e8f0]">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-[#22c55e]/10 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-[#22c55e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-3">Welcome to TradeGuard</h1>
        <p className="text-[#94a3b8] mb-6">
          Your payment was successful. You now have access to the TradeGuard web dashboard.
        </p>
        <div className="p-4 rounded-xl bg-[#181b21] border border-[#252a33] text-sm mb-6">
          <div className="text-[#94a3b8] mb-1">Session ID</div>
          <div className="font-mono text-xs break-all">{sessionId || "N/A"}</div>
        </div>
        <a
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#6366f1] text-white font-semibold hover:bg-[#5558e0] transition"
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#0f1115] text-[#e2e8f0]">
        <div className="text-[#94a3b8]">Loading...</div>
      </main>
    }>
      <SuccessContent />
    </Suspense>
  );
}
