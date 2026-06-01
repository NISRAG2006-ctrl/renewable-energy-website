"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Wind, Sun, BatteryCharging, Shield, Zap, Globe, Cpu, Server } from "lucide-react";
import TurbineHero from "@/components/TurbineHero";
import DashboardMockup from "@/components/DashboardMockup";

const coreCapabilities = [
  {
    icon: Wind,
    title: "Aerodynamic Wind Generation",
    description: "Utility-scale onshore and offshore wind networks featuring dynamic rotor load compensation controls.",
    href: "/services#wind",
    borderGlow: "group-hover:border-brand-cyan/40",
  },
  {
    icon: Sun,
    title: "Smart Solar Photovoltaic",
    description: "High-voltage dual-axis solar trackers with integrated sub-second inverter telemetry.",
    href: "/services#solar",
    borderGlow: "group-hover:border-amber-500/40",
  },
  {
    icon: BatteryCharging,
    title: "Grid-Scale Energy Storage",
    description: "Modular lithium-ion BESS arrays designed for millisecond autonomous load injection.",
    href: "/services#storage",
    borderGlow: "group-hover:border-brand-green/40",
  },
];

const stats = [
  { value: "4.8 GW", label: "Global Generation Capacity" },
  { value: "320K", label: "Annual Homes Clean-Powered" },
  { value: "1.2M mT", label: "Carbon Offsets Enabled" },
  { value: "18", label: "Active Project Jurisdictions" },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"stream" | "dashboard">("stream");

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <TurbineHero />

      {/* Trust Grid */}
      <section className="bg-brand-charcoal border-y border-white/5 py-12 relative">
        <div className="absolute inset-0 tech-grid-pattern pointer-events-none opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-center text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-6">
            GRID INTEGRATED WITH LEADING TRANSMISSION UTILITIES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            <span className="font-extrabold text-xs sm:text-sm tracking-widest text-slate-400 uppercase font-mono">PACIFIC_GRID</span>
            <span className="font-extrabold text-xs sm:text-sm tracking-widest text-slate-400 uppercase font-mono">EURONORDIC_POWER</span>
            <span className="font-extrabold text-xs sm:text-sm tracking-widest text-slate-400 uppercase font-mono">CALI_ISO</span>
            <span className="font-extrabold text-xs sm:text-sm tracking-widest text-slate-400 uppercase font-mono">APEX_INFRASTRUCTURE</span>
            <span className="font-extrabold text-xs sm:text-sm tracking-widest text-slate-400 uppercase font-mono">SOLANET_SYS</span>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 lg:py-28 bg-black relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-green/5 blur-[160px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// CAPABILITIES</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 leading-tight">
              Grid-scale generation infrastructure
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              VestaEnergy builds resilient physical power systems and equips them with low-latency automation software to secure global electrical grids.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreCapabilities.map((capability, idx) => (
              <div
                key={idx}
                className={`bg-brand-charcoal/40 backdrop-blur-md border border-white/5 rounded-2xl p-8 flex flex-col justify-between hover:bg-brand-charcoal/80 transition-all duration-300 group ${capability.borderGlow}`}
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-brand-green flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <capability.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white tracking-tight">{capability.title}</h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{capability.description}</p>
                  </div>
                </div>
                <div className="pt-8 border-t border-white/5 mt-6">
                  <Link
                    href={capability.href}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-brand-green group-hover:text-white transition-colors"
                  >
                    View Specs
                    <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software telemetry showcase */}
      <section className="py-20 lg:py-28 bg-brand-charcoal border-y border-white/5 relative">
        <div className="absolute inset-0 tech-grid-pattern pointer-events-none opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Text details */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// SOFTWARE_PLATFORM</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                VestaOrchestrator™ Telemetry
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Clean energy output is intermittent by nature. VestaOrchestrator acts as a secure, real-time control system, running sub-second telemetry loops to balance grids under NERC CIP cyber compliance rules.
              </p>
              
              <ul className="space-y-4 pt-2">
                <li className="flex items-start">
                  <div className="p-1 rounded-full bg-brand-green/10 text-brand-green mr-3 mt-1 shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-sm font-bold">Encrypted Telemetry Channels</strong>
                    <span className="text-slate-400 text-xs">Direct SCADA integrations using DNP3 and TLS 1.3 encryption.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="p-1 rounded-full bg-brand-green/10 text-brand-green mr-3 mt-1 shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-sm font-bold">Sub-Second Discharge response</strong>
                    <span className="text-slate-400 text-xs">Automated battery balancing to arrest grid frequency drops in milliseconds.</span>
                  </div>
                </li>
              </ul>
              
              <div className="pt-4">
                <Link
                  href="/technology"
                  className="inline-flex items-center justify-center px-5 py-3 font-bold uppercase tracking-wider text-black bg-brand-green hover:bg-brand-green-hover rounded-lg text-xs transition-colors"
                >
                  Explore Technology
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>

            {/* Dashboard and Analytics visual toggle */}
            <div className="lg:col-span-7 space-y-4">
              {/* Tab headers */}
              <div className="flex border-b border-white/5">
                <button
                  onClick={() => setActiveTab("stream")}
                  className={`flex items-center px-4 py-2 text-xs font-mono font-bold border-b-2 transition-all ${
                    activeTab === "stream"
                      ? "border-brand-green text-brand-green"
                      : "border-transparent text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5 mr-1.5" />
                  LIVE_FEED
                </button>
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`flex items-center px-4 py-2 text-xs font-mono font-bold border-b-2 transition-all ${
                    activeTab === "dashboard"
                      ? "border-brand-green text-brand-green"
                      : "border-transparent text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <Server className="w-3.5 h-3.5 mr-1.5" />
                  ANALYTICS_GUI
                </button>
              </div>

              {/* Toggle panels */}
              <div className="transition-all duration-300">
                {activeTab === "stream" ? (
                  <DashboardMockup />
                ) : (
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-brand-charcoal p-1">
                    <img
                      src="/dashboard-dark.png"
                      alt="VestaOrchestrator SaaS Analytics UI screenshot"
                      className="w-full h-auto rounded-xl object-cover opacity-90"
                    />
                    <div className="absolute inset-0 border border-white/5 rounded-xl pointer-events-none" />
                  </div>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Global Impact Stats */}
      <section className="py-20 lg:py-28 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// IMPACT_METRICS</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Scaling infrastructure globally
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              VestaEnergy builds long-term utility assets designed to remain productive through climate shifts.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center p-6 bg-brand-charcoal/40 border border-white/5 rounded-2xl relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-green scale-x-0 group-hover:scale-x-100 transition-transform duration-350 glow-green" />
                <p className="text-3xl sm:text-5xl font-black text-brand-green font-mono glow-green">{stat.value}</p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider mt-3 font-mono">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive CTA */}
      <section className="py-24 bg-black relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-brand-charcoal border border-white/5 rounded-3xl p-8 sm:p-16 text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-green/5 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-cyan/5 rounded-full blur-[80px]" />
            
            <div className="inline-flex p-3 bg-white/5 border border-white/10 text-brand-green rounded-2xl glow-green relative z-10">
              <Globe className="w-8 h-8" />
            </div>
            
            <div className="space-y-4 max-w-2xl mx-auto relative z-10">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Secure autonomous power autonomy
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Whether you coordinate regional grids or develop manufacturing substations, VestaEnergy provides scalable energy controls.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Link
                href="/contact"
                className="px-6 py-3.5 font-bold uppercase tracking-wider text-black bg-brand-green hover:bg-brand-green-hover rounded-xl text-xs transition-all duration-300 shadow-md hover:shadow-brand-green/20"
              >
                Arrange Systems Consult
              </Link>
              <Link
                href="/projects"
                className="px-6 py-3.5 font-bold uppercase tracking-wider text-white bg-transparent border border-white/10 hover:border-white/20 rounded-xl text-xs transition-colors"
              >
                Explore Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
