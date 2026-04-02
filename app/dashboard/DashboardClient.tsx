"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Sparkles, Printer } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { StrategyTab } from "@/components/dashboard/StrategyTab";
import { CalendarTab } from "@/components/dashboard/CalendarTab";
import { ContentTab } from "@/components/dashboard/ContentTab";
import { AdsTab } from "@/components/dashboard/AdsTab";
import { AnalyticsTab } from "@/components/dashboard/AnalyticsTab";

export default function DashboardClient() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(`/api/business/${id}`);
        const json = await res.json();
        
        if (json.success && json.data) {
          setData(json.data);
        } else {
          setError(json.error || "Failed to load strategy");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Connection lost. Please refresh.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  const handleRegenerate = async () => {
    try {
      setRegenerating(true);
      const res = await fetch(`/api/business/${id}/regenerate`, { method: "POST" });
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      } else {
        alert("Regeneration failed: " + json.error);
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to AI node.");
    } finally {
      setRegenerating(false);
    }
  };
  const handleDownloadPDF = async () => {
    if (!dashboardRef.current) return;
    try {
      setDownloading(true);
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).jsPDF;
      
      const element = dashboardRef.current;
      const canvas = await html2canvas(element, {
        backgroundColor: "#030303",
        scale: 2, 
        useCORS: true,
        logging: false,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      // If content is longer than one page, we could split it, 
      // but for a dashboard report, often a single long page or 
      // scaling to fit width is acceptable. 
      // Here we add it to the first page.
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      
      pdf.save(`executive-report-${id}.pdf`);
    } catch (err) {
      console.error("PDF Error:", err);
      alert("Precision rendering failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
//... (keep loading UI)
    return (
      <div className="flex flex-col gap-4 items-center justify-center h-[80vh] animate-pulse">
        <div className="relative">
            <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-primary font-bold text-xs">AI</div>
        </div>
        <div className="flex flex-col items-center">
            <p className="text-white font-bold tracking-widest uppercase text-xs">Synchronizing Intelligence</p>
            <p className="text-[10px] text-muted-foreground mt-1">Retrieving brand assets...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive text-4xl shadow-2xl">⚠️</div>
        <div className="space-y-2">
            <h2 className="text-2xl font-black tracking-tighter text-white">SYNC FAILED</h2>
            <p className="text-muted-foreground max-w-sm text-sm">{error}</p>
        </div>
        <button onClick={() => window.location.reload()} className="px-8 py-3 rounded-2xl bg-gradient-to-tr from-primary to-accent text-white font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-primary/20 active:scale-95">Re-establish Connection</button>
      </div>
    );
  }

  const s = data?.strategy;

  return (
    <div className="min-h-screen bg-[#030303] pb-20">
      <main className="container mx-auto px-6 pt-10">
        <div ref={dashboardRef} className="max-w-5xl mx-auto space-y-24 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-10 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                 <span className="text-[10px] font-bold text-primary tracking-[0.3em] uppercase underline underline-offset-4 decoration-primary/50">Master Growth Node</span>
                 <span className="w-1 h-1 rounded-full bg-white/20" />
                 <span className="text-[10px] font-bold text-muted-foreground tracking-[0.3em] uppercase">Executive Report</span>
              </div>
              <h1 className="text-5xl font-black tracking-tighter text-white leading-none">
                {s?.profile?.summary ? s.profile.summary.split('.')[0] : "GROWTH STRATEGY"}
              </h1>
              <p className="text-muted-foreground text-sm font-medium tracking-tight">Full-stack automated social media scaling plan.</p>
            </div>
            
            <div className="flex gap-4">
                <button 
                  onClick={handleDownloadPDF}
                  disabled={downloading}
                  className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest hover:bg-white/10 transition-all disabled:opacity-50"
                >
                  {downloading ? "Exporting..." : "Download PDF"}
                </button>
                <button 
                  onClick={handleRegenerate}
                  disabled={regenerating}
                  className="flex-1 md:flex-none px-6 py-3 rounded-2xl bg-primary text-[10px] font-bold text-white uppercase tracking-widest hover:scale-110 transition-all shadow-2xl shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {regenerating ? "Regenerating..." : "Regenerate Strategy"}
                </button>
            </div>
          </div>

          {regenerating && (
             <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-500">
                <div className="relative mb-6">
                    <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary animate-pulse" />
                </div>
                <h2 className="text-2xl font-black tracking-tighter text-white uppercase">AI is Re-imaging...</h2>
                <p className="text-muted-foreground text-xs mt-2 font-bold tracking-widest">Optimizing new growth pathways</p>
             </div>
          )}

          {/* Section 1: Strategy & Identity */}
          <div className="space-y-10 group">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white/5 group-hover:text-primary/20 transition-colors">01</span>
              <h2 className="text-3xl font-black tracking-tighter text-white group-hover:translate-x-2 transition-transform">STRATEGY & IDENTITY</h2>
            </div>
            <StrategyTab strategy={s} />
          </div>

          {/* Section 2: Content Calendar */}
          <div className="space-y-10 group">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white/5 group-hover:text-accent/20 transition-colors">02</span>
              <h2 className="text-3xl font-black tracking-tighter text-white group-hover:translate-x-2 transition-transform">CONTENT CALENDAR</h2>
            </div>
            <CalendarTab calendar={s?.calendar || []} />
          </div>

          {/* Section 3: Post Assets */}
          <div className="space-y-10 group">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white/5 group-hover:text-primary/20 transition-colors">03</span>
              <h2 className="text-3xl font-black tracking-tighter text-white group-hover:translate-x-2 transition-transform">SOCIAL ASSETS</h2>
            </div>
            <ContentTab 
              captions={s?.captions || []} 
              postIdeas={s?.postIdeas} 
              imageUrl={s?.imageUrl}
              hashtags={s?.hashtags}
            />
          </div>

          {/* Section 4: Advertising */}
          <div className="space-y-10 group">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white/5 group-hover:text-accent/20 transition-colors">04</span>
              <h2 className="text-3xl font-black tracking-tighter text-white group-hover:translate-x-2 transition-transform">AD CAMPAIGNS</h2>
            </div>
            <AdsTab campaigns={s?.campaigns || []} adStrategy={s?.adStrategy} />
          </div>

          {/* Section 5: Performance Projections */}
          <div className="space-y-10 group pb-20">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white/5 group-hover:text-primary/20 transition-colors">05</span>
              <h2 className="text-3xl font-black tracking-tighter text-white group-hover:translate-x-2 transition-transform">ANALYTICS PROJECTIONS</h2>
            </div>
            <AnalyticsTab metrics={s?.metrics} />
          </div>

        </div>
      </main>
    </div>
  );
}
