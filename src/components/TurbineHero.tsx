"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Activity, ShieldCheck, CornerDownRight } from "lucide-react";

export default function TurbineHero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Parallax Image */}
      <div 
        className="absolute inset-0 w-full h-[110%] transition-transform duration-75 ease-out pointer-events-none"
        style={{
          transform: `translateY(${scrollY * 0.12}px)`,
        }}
      >
        <img
          src="/wind-turbine-dark.png"
          alt="Cinematic Wind Turbines at Dusk"
          className="w-full h-full object-cover opacity-50"
        />
        {/* Dark Overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(0,0,0,0.85)_80%)]" />
      </div>

      {/* Tech Grid Overlays */}
      <div className="absolute inset-0 tech-grid-pattern pointer-events-none opacity-20" />
      
      {/* Dynamic Glowing Dots in Background */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />

      {/* Hero content container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text block */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-green">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping glow-green" />
              <span className="text-[10px] font-bold uppercase tracking-widest font-mono">VESTA_TELEMETRY // VER_4.12</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.05] bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-100 to-slate-500">
              AUTONOMOUS<br />
              GRID-SCALE<br />
              <span className="text-brand-green glow-green">ENERGY FLUX</span>.
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
              We engineer deep-water wind arrays, utility trackers, and solid-state energy storage vaults. Our edge telemetry synchronizes power distribution to match grid consumption dynamically.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black bg-brand-green hover:bg-brand-green-hover rounded-lg shadow-lg hover:shadow-brand-green/30 transition-all duration-300"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-transparent border border-white/10 hover:border-brand-green/40 hover:bg-white/5 rounded-lg transition-all duration-300"
              >
                Contact Systems Engineers
              </Link>
            </div>

            {/* Micro specs indicators */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5 max-w-lg">
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Grid Stability</span>
                <span className="font-bold text-sm text-white flex items-center">
                  <span className="w-2 h-2 rounded-full bg-brand-green mr-2 glow-green" />
                  99.99% Uptime
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">SCADA Telemetry</span>
                <span className="font-bold text-sm text-white flex items-center">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan mr-2 glow-cyan" />
                  &lt;12ms Latency
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Asset Rating</span>
                <span className="font-bold text-sm text-white flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
                  Tier 1 Secure
                </span>
              </div>
            </div>
          </div>

          {/* Glassmorphic Live Indicator Block */}
          <div className="lg:col-span-5 flex justify-center items-center w-full">
            <div className="glass-panel rounded-2xl p-6 w-full max-w-[400px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full blur-xl" />
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono text-slate-400 font-bold flex items-center">
                  <Activity className="w-3.5 h-3.5 text-brand-green mr-1.5 glow-green" /> ORCHESTRATOR_FEED
                </span>
                <span className="px-2 py-0.5 rounded bg-brand-green/10 text-brand-green text-[9px] font-mono uppercase tracking-wider">Active</span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-white/5 pb-2.5">
                  <span className="text-slate-400 text-xs font-mono">ASSET_ID</span>
                  <span className="text-white text-xs font-bold font-mono">NODE_PACIFIC_W4</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/5 pb-2.5">
                  <span className="text-slate-400 text-xs font-mono">GENERATION_OUTPUT</span>
                  <span className="text-white text-xs font-bold font-mono">4.18 MW</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/5 pb-2.5">
                  <span className="text-slate-400 text-xs font-mono">FREQUENCY_DRIFT</span>
                  <span className="text-brand-green text-xs font-bold font-mono glow-green">+0.012 Hz</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-400 text-xs font-mono">YAW_COMPENSATION</span>
                  <span className="text-white text-xs font-bold font-mono">14.8° NNE</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                <span>DNP3 COMPLIANT</span>
                <span className="flex items-center text-brand-cyan">
                  CELL_BALANCE_OK <CornerDownRight className="w-3 h-3 ml-1" />
                </span>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 pointer-events-none opacity-40">
        <span className="text-[9px] uppercase font-mono tracking-widest text-slate-450">Scroll to Telemetry</span>
        <div className="w-5 h-8 border-2 border-slate-500 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-brand-green rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
