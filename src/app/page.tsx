"use client";

import { useState } from "react";

export default function InvestmentThesisPage() {
  const [ticker, setTicker] = useState("");
  const [style, setStyle] = useState("growth");
  const [horizon, setHorizon] = useState("3-5 years");
  const [metrics, setMetrics] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticker, style, horizon, metrics }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-violet-500/20 bg-black/20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-xl">📊</div>
            <h1 className="text-3xl font-bold tracking-tight">AI Investment Thesis Generator</h1>
          </div>
          <p className="text-gray-400 text-sm">Generate professional equity research reports with bull/bear cases, SWOT, DCF summary, and recommendations.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Company Ticker / Name</label>
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                placeholder="e.g. AAPL, Tesla Inc, MSFT"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Investment Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm"
              >
                <option value="growth">Growth</option>
                <option value="value">Value</option>
                <option value="blend">Blend (Growth & Value)</option>
                <option value="income">Income / Dividend</option>
                <option value="speculative">Speculative</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Time Horizon</label>
              <select
                value={horizon}
                onChange={(e) => setHorizon(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm"
              >
                <option value="1 year">1 Year</option>
                <option value="2-3 years">2–3 Years</option>
                <option value="3-5 years">3–5 Years</option>
                <option value="5-10 years">5–10 Years</option>
                <option value="10+ years">10+ Years</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Key Metrics / Notes</label>
              <textarea
                value={metrics}
                onChange={(e) => setMetrics(e.target.value)}
                placeholder="P/E ratio, revenue growth, debt levels, competitive position..."
                rows={4}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !ticker.trim()}
              className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin">⚙️</span>
                  Generating Report...
                </>
              ) : (
                "🚀 Generate Investment Thesis"
              )}
            </button>
          </form>
        </div>

        {/* Output */}
        <div className="lg:col-span-2">
          {loading && (
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-12 flex flex-col items-center justify-center text-gray-400">
              <div className="text-5xl mb-4 animate-pulse">📊</div>
              <p className="text-lg font-medium">Analyzing {ticker}...</p>
              <p className="text-sm text-gray-500 mt-1">Building your investment thesis</p>
            </div>
          )}

          {error && (
            <div className="bg-red-900/20 border border-red-800 rounded-2xl p-6 text-red-300 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}

          {result && !loading && (
            <div className="bg-gray-900/60 border border-violet-500/30 rounded-2xl p-6 lg:p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-violet-300">📋 Investment Thesis Report</h2>
                <span className="text-xs text-gray-500">{ticker} · {style} · {horizon}</span>
              </div>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">
                {result}
              </div>
            </div>
          )}

          {!result && !loading && !error && (
            <div className="bg-gray-900/40 border border-dashed border-gray-700 rounded-2xl p-12 flex flex-col items-center justify-center text-gray-500">
              <div className="text-5xl mb-4">📈</div>
              <p className="text-lg">Enter company details to generate</p>
              <p className="text-sm mt-1">Your investment thesis will appear here</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
