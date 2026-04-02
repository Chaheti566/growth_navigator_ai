import { Card } from "@/components/ui/card";
import { Sparkles, Hash, Lightbulb, Copy, Image as ImageIcon } from "lucide-react";

export function ContentTab({ 
    captions, 
    postIdeas, 
    imageUrl,
    hashtags 
}: { 
    captions: any[], 
    postIdeas?: any[], 
    imageUrl?: string,
    hashtags?: string[] 
}) {
  if (!captions || captions.length === 0) return <p>No content generated.</p>;

  return (
    <div className="space-y-16">
      {/* SECTION 1: POST PREVIEWS */}
      <div className="space-y-8">
        <div className="flex items-center justify-between border-l-4 border-primary pl-4">
            <div className="space-y-1">
                <h3 className="text-2xl font-black tracking-tighter text-white">READY-TO-POST ASSETS</h3>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Optimized for Instagram & LinkedIn</p>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {captions.map((cap, idx) => (
            <div key={idx} className="group space-y-4">
              <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Asset #{idx + 1}</span>
                  <button 
                    onClick={() => {
                        navigator.clipboard.writeText(`${cap.hook}\n\n${cap.body}`);
                    }}
                    className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground hover:text-white transition-colors uppercase tracking-widest bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5"
                  >
                      <Copy className="w-3 h-3" />
                      Copy Sync
                  </button>
              </div>
              <Card className="glass-card overflow-hidden border-white/10 hover:border-primary/30 transition-all duration-700 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] group-hover:-translate-y-2">
                <div className="p-4 flex items-center gap-3 border-b border-white/5 bg-white/[0.03]">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-accent border border-white/10 flex items-center justify-center text-[10px] font-bold text-white uppercase">AI</div>
                  <div className="flex flex-col">
                      <span className="text-xs font-black text-white tracking-tight">your_brand</span>
                      <span className="text-[9px] text-primary font-bold tracking-widest uppercase">Sponsored</span>
                  </div>
                </div>
                
                <div className="aspect-square bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center">
                   {imageUrl ? (
                       <img src={imageUrl} alt="Brand" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-90 group-hover:opacity-100" />
                   ) : (
                       <div className="w-full h-full bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
                           <ImageIcon className="w-12 h-12 text-white/5" />
                       </div>
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                   <div className="absolute top-4 right-4 flex gap-2">
                        <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                            <Sparkles className="w-3 h-3" />
                        </div>
                   </div>
                </div>

                <div className="p-4 space-y-4">
                  <div className="flex items-center gap-4 text-white/40">
                    <div className="w-5 h-5 rounded-md border-2 border-current" />
                    <div className="w-5 h-5 rounded-full border-2 border-current" />
                    <div className="w-5 h-5 border-2 border-current rotate-45" />
                    <div className="ml-auto w-5 h-5 border-2 border-current rounded-sm" />
                  </div>

                  <div className="space-y-3">
                    <div className="text-xs text-white leading-relaxed">
                      <span className="font-black mr-2">your_brand</span>
                      <span className="font-bold text-primary italic leading-relaxed decoration-primary/30">"{cap.hook}"</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
                      {cap.body}
                    </p>
                  </div>
                  
                  <div className="pt-2">
                      <div className="w-full py-2.5 bg-primary/10 border border-primary/20 rounded-xl text-center text-[10px] font-black text-primary uppercase tracking-[0.2em] group-hover:bg-primary group-hover:text-white transition-all duration-300">
                          {cap.cta || "View Impact"}
                      </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: HASHTAG VAULT */}
      {hashtags && hashtags.length > 0 && (
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-between border-l-4 border-accent pl-4">
              <div className="space-y-1">
                  <h3 className="text-2xl font-black tracking-tighter text-white uppercase">Hashtag Vault</h3>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">AI-Curated Tags for Maximum Reach</p>
              </div>
              <button 
                onClick={() => {
                    navigator.clipboard.writeText(hashtags.join(" "));
                }}
                className="flex items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                  <Copy className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors" />
                  <span className="text-[10px] font-bold text-muted-foreground group-hover:text-white transition-colors uppercase tracking-widest">Copy All</span>
              </button>
          </div>

          <Card className="glass-card p-8 border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-40 h-40 bg-accent/5 blur-3xl -ml-20 -mt-20" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary/5 blur-3xl -mr-20 -mb-20" />
              <div className="relative flex flex-wrap gap-3">
                  {hashtags.map((tag, i) => (
                      <button
                          key={i}
                          onClick={() => navigator.clipboard.writeText(tag)}
                          className="group flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/40 hover:bg-primary/10 transition-all duration-300 hover:scale-105 active:scale-95"
                      >
                          <Hash className="w-3 h-3 text-primary/60 group-hover:text-primary transition-colors" />
                          <span className="text-xs font-bold text-white/70 group-hover:text-white transition-colors tracking-tight">
                              {tag.startsWith("#") ? tag.slice(1) : tag}
                          </span>
                      </button>
                  ))}
              </div>
              <p className="text-[10px] text-muted-foreground mt-6 tracking-widest uppercase text-center">Click any tag to copy • Click "Copy All" for the full set</p>
          </Card>
        </div>
      )}

      {/* SECTION 3: CREATIVE POST IDEAS */}
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="flex items-center justify-between border-l-4 border-primary pl-4">
            <div className="space-y-1">
                <h3 className="text-2xl font-black tracking-tighter text-white uppercase">Creative Post Concepts</h3>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Visual & Narrative Ideas</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <Lightbulb className="w-5 h-5 text-primary" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {postIdeas && postIdeas.length > 0 ? (
                postIdeas.map((idea, i) => (
                    <Card key={i} className="glass-card p-6 border-white/5 hover:border-primary/20 transition-all group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl -mr-12 -mt-12 group-hover:bg-primary/10 transition-colors" />
                        <div className="relative space-y-3">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black text-primary uppercase bg-primary/10 px-2 py-1 rounded-lg">Idea {i+1}</span>
                            </div>
                            <h4 className="text-base font-black text-white tracking-tight leading-tight">{idea.title}</h4>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">{idea.description}</p>
                        </div>
                    </Card>
                ))
            ) : (
                <Card className="glass-card p-6 border-dashed border-white/10 text-center col-span-full">
                    <p className="text-xs text-muted-foreground italic tracking-widest">Generating new creative pathways...</p>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
