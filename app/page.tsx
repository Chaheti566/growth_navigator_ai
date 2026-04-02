"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    website: "",
    type: "",
    audience: "",
    location: "",
    products: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (json.success && json.data) {
        // Redirection to dashboard with the ID
        router.push(`/dashboard?id=${json.data._id}`);
      } else {
        alert("Failed to generate strategy. Check console.");
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert("Error generating strategy.");
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white via-white/90 to-white/50 bg-clip-text text-transparent">
            Your AI Social Agency
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Input once. Let Aura handle your entire social media strategy, content, and ads.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6 hover-lift border-white/10 hover:border-primary/50 relative overflow-hidden">
          {loading && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center shimmer">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-lg font-medium text-white w-3/4 text-center animate-pulse">
                Aura is analyzing your business and generating a comprehensive marketing strategy...
              </p>
            </div>
          )}

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="website">Website / Instagram URL</Label>
                <Input required id="website" name="website" placeholder="https://example.com" value={formData.website} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Business Type</Label>
                <Input required id="type" name="type" placeholder="e.g. Coffee Shop, SaaS" value={formData.type} onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="audience">Target Audience</Label>
                <Input required id="audience" name="audience" placeholder="e.g. Gen-Z students" value={formData.audience} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input required id="location" name="location" placeholder="e.g. New York, USA" value={formData.location} onChange={handleChange} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="products">Core Products / Services</Label>
              <Textarea required id="products" name="products" placeholder="e.g. Artisanal drip coffee, vegan pastries." value={formData.products} onChange={handleChange} />
            </div>
          </div>

          <Button type="submit" className="w-full text-lg h-12 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity font-bold">
            Generate My Strategy Automatically
          </Button>
        </form>
      </div>
    </div>
  );
}
