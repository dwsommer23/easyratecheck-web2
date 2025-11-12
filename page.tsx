export default function RatesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Today's Rates (Sample)</h1>
      <p className="text-slate-300 text-sm">
        These are illustrative sample APRs for demo purposes only. Request a quote for personalized pricing.
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { program: "30-yr Fixed", rate: "6.375%", apr: "6.58%", points: "0.625" },
          { program: "15-yr Fixed", rate: "5.875%", apr: "6.02%", points: "0.375" },
          { program: "FHA 30-yr", rate: "5.99%", apr: "6.46%", points: "0.875" },
        ].map((r) => (
          <div key={r.program} className="rounded-2xl border border-white/10 p-5 bg-slate-900/40">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{r.program}</h3>
              <span className="text-lg font-mono">{r.rate}</span>
            </div>
            <div className="text-xs text-slate-400 mt-2">APR {r.apr} • Points {r.points}</div>
          </div>
        ))}
      </div>
    </div>
  );
}