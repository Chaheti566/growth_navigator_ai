import { Card } from "@/components/ui/card";

export function StrategyTab({ strategy }: { strategy: any }) {
  if (!strategy) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {strategy.imageUrl && (
        <Card className="glass-card md:col-span-2 relative h-48 sm:h-64 overflow-hidden rounded-2xl group flex items-end">
          <img src={strategy.imageUrl} alt="Brand Banner" className="absolute inset-0 w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-[10s]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
          <div className="relative z-10 p-6 w-full">
            <h2 className="text-3xl font-extrabold text-white filter drop-shadow">Brand Identity Board</h2>
          </div>
        </Card>
      )}

      <Card className="glass-card p-6 space-y-4">
        <h3 className="text-xl font-semibold text-primary">Business Profile</h3>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Summary</p>
          <p className="text-sm">{strategy.profile?.summary}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Mission</p>
          <p className="text-sm">{strategy.profile?.mission}</p>
        </div>
      </Card>

      <Card className="glass-card p-6 space-y-4">
        <h3 className="text-xl font-semibold text-accent">Target Persona</h3>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center font-bold text-xl text-accent">
            {strategy.persona?.name?.[0] || "P"}
          </div>
          <div>
            <p className="font-semibold text-lg">{strategy.persona?.name}, {strategy.persona?.age}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="text-sm text-muted-foreground">Interests</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {strategy.persona?.interests?.map((i: string) => (
                <span key={i} className="text-xs px-2 py-1 rounded bg-secondary">{i}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pain Points</p>
            <ul className="text-sm mt-2 space-y-1 list-disc list-inside">
              {strategy.persona?.painPoints?.map((p: string) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6 md:col-span-2 space-y-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -mr-16 -mt-16 rounded-full" />
        
        <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Brand Identity System
            </h3>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest border border-white/10 px-2 py-1 rounded-md">AI Generated</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Color Palette</p>
            <div className="flex items-center gap-3">
                {[
                  { name: "Primary", hex: "#7C3AED", bg: "bg-[#7C3AED]" },
                  { name: "Accent", hex: "#DB2777", bg: "bg-[#DB2777]" },
                  { name: "Secondary", hex: "#1F2937", bg: "bg-[#1F2937]" },
                ].map((color) => (
                    <div key={color.name} className="group cursor-pointer">
                        <div className={`w-12 h-12 rounded-2xl ${color.bg} shadow-lg group-hover:scale-110 transition-transform border border-white/10`} />
                        <p className="text-[10px] text-center mt-2 font-mono text-muted-foreground">{color.hex}</p>
                    </div>
                ))}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-dashed border-white/20 flex items-center justify-center text-muted-foreground text-xs font-bold">+</div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Typography Mood</p>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">Heading</span>
                    <span className="text-[10px] font-bold text-primary italic">Inter Bold</span>
                </div>
                <h4 className="text-xl font-bold tracking-tighter text-white">The Future is Aura</h4>
                <div className="h-[1px] bg-white/5 w-full" />
                <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">Body</span>
                    <span className="text-[10px] font-bold text-primary italic">Inter Regular</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Intelligence that scales with your ambition.</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Brand Voice</p>
            <div className="space-y-3">
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[85%] rounded-full" />
                    </div>
                    <span className="text-[10px] font-bold text-white uppercase w-20 text-right">Professional</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-accent w-[65%] rounded-full" />
                    </div>
                    <span className="text-[10px] font-bold text-white uppercase w-20 text-right">Witty</span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-white/20 w-[95%] rounded-full" />
                    </div>
                    <span className="text-[10px] font-bold text-white uppercase w-20 text-right">Ambitious</span>
                </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
