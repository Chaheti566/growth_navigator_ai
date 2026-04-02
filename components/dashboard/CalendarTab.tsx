import { Card } from "@/components/ui/card";

export function CalendarTab({ calendar }: { calendar: any[] }) {
  if (!calendar || calendar.length === 0) return <p>No calendar generated.</p>;

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">7-Day Content Plan</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {calendar.map((item, idx) => (
          <Card key={idx} className="glass-card p-5 relative overflow-hidden group hover-lift">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary group-hover:bg-accent transition-colors" />
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold px-2 py-1 rounded bg-secondary">Day {item.day}</span>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
            <h4 className="font-semibold text-lg leading-tight mb-2">{item.topic}</h4>
            <span className="inline-block text-xs px-2 py-1 border border-white/10 rounded-md bg-background/50">
              Format: {item.format}
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
}
