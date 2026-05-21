"use client";

import { AnalysisFlowProvider } from "@/context/analysis-flow";
import { AnalysisResultSection } from "@/components/AnalysisResultSection";
import { Background } from "@/components/Background";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { TracklistPreview } from "@/components/TracklistPreview";

function HomeShellContent() {
  return (
    <main className="relative min-h-screen">
      <Background />
      <Navigation />
      <Hero />
      <AnalysisResultSection />
      <TracklistPreview />

      <footer className="border-t border-white/[0.04] px-6 py-10 text-center text-[11px] text-ghost">
        <p>QueMind — Set intelligence for selectors and curators.</p>
      </footer>
    </main>
  );
}

export function HomeShell() {
  return (
    <AnalysisFlowProvider>
      <HomeShellContent />
    </AnalysisFlowProvider>
  );
}
