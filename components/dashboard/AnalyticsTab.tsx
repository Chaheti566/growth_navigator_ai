import { Card } from "@/components/ui/card";

export function AnalyticsTab({ metrics }: { metrics: any }) {
  if (!metrics) return <p>No metrics generated.</p>;

  const stats = [
    { label: "Click-Through Rate", value: metrics.ctr, color: "text-primary" },
    { label: "Cost Per Click", value: metrics.cpc, color: "text-accent" },
    { label: "Return on Ad Spend", value: metrics.roas, color: "text-green-400" },
    { label: "Est. Conversions", value: metrics.conversions, color: "text-white" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold mb-6">Projected AI Performance</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className="glass-card p-6 flex flex-col justify-center items-center text-center hover:scale-105 transition-transform cursor-pointer">
              <p className="text-sm font-medium text-muted-foreground mb-4">{stat.label}</p>
              <h4 className={`text-4xl font-extrabold ${stat.color} filter drop-shadow-[0_0_10px_currentColor]`}>
                {stat.value}
              </h4>
            </Card>
          ))}
        </div>
      </div>

      <Card className="glass-card p-6 border-white/10 mt-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          {/* A simple mock icon for AI insights */}
          <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zm0 18l-10-5v-5l10 5 10-5v5l-10 5z"/>
          </svg>
        </div>
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <span className="text-accent">✨</span> Aura Insights
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-3xl">
          {metrics.insights}
        </p>
      </Card>
    </div>
  );
}
