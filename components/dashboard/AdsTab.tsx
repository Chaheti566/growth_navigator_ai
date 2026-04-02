import { Card } from "@/components/ui/card";

export function AdsTab({ campaigns, adStrategy }: { campaigns: any[], adStrategy: any }) {
  if (!campaigns || campaigns.length === 0) return <p>No ad strategy generated.</p>;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold mb-6">Upcoming Campaigns</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((camp, idx) => (
            <Card key={idx} className="glass-card p-6 border-l-4 border-l-accent hover-lift relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h4 className="font-bold text-lg mb-2">{camp.name}</h4>
              <p className="text-sm mb-4 text-foreground/80 leading-relaxed">{camp.concept}</p>
              <div className="flex flex-col gap-2 mt-auto">
                <span className="text-xs bg-background/50 px-3 py-1.5 rounded-md border border-white/5 flex items-center justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-semibold">{camp.duration}</span>
                </span>
                <span className="text-xs bg-background/50 px-3 py-1.5 rounded-md border border-white/5 flex items-center justify-between">
                  <span className="text-muted-foreground">Outcome</span>
                  <span className="font-semibold text-primary">{camp.expectedOutcome}</span>
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary/10 via-background to-accent/10 p-8 rounded-2xl border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
        <h3 className="text-xl font-semibold mb-6">Paid Ads Strategy</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="glass-card p-4 space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Platform</p>
            <p className="text-lg font-bold">{adStrategy?.platform}</p>
          </Card>
          <Card className="glass-card p-4 space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Format</p>
            <p className="text-lg font-bold">{adStrategy?.format}</p>
          </Card>
          <Card className="glass-card p-4 space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Budget</p>
            <p className="text-lg font-bold text-accent">{adStrategy?.budget}</p>
          </Card>
          <Card className="glass-card p-4 space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Goal</p>
            <p className="text-lg font-bold text-primary">{adStrategy?.goal}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
