import React from "react";
import { Briefcase, MapPin, DollarSign, Clock, ArrowRight, ShieldCheck, Heart, Award } from "lucide-react";
import Link from "next/link";

const openRoles = [
  {
    title: "Principal Telemetry Software Engineer",
    department: "Software & Grid Controls",
    location: "Remote (US / Europe)",
    type: "Full-Time",
    comp: "$170k - $220k + Equity",
    desc: "Architect the low-latency message queue telemetry streams processing millisecond battery dispatch decisions.",
  },
  {
    title: "Senior Turbine Aerodynamics Engineer",
    department: "Wind Assets Development",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-Time",
    comp: "$150k - $190k + Equity",
    desc: "Model rotor shear stress and blade-pitch control parameters to maximize energy yields in high-turbulence zones.",
  },
  {
    title: "Grid-Tie Substation Civil Designer",
    department: "Substations & EPC",
    location: "Austin, TX (On-site)",
    type: "Full-Time",
    comp: "$120k - $160k",
    desc: "Draft structural bay schematics for 230kV step-up transformer enclosures in compliance with utility standards.",
  },
  {
    title: "Battery Chemistry R&D Director",
    department: "Storage Systems (BESS)",
    location: "San Francisco, CA (On-site)",
    type: "Full-Time",
    comp: "$190k - $240k + Equity",
    desc: "Oversee research on solid-state battery thermal dynamics and cell cycle degradation to prolong grid-scale packs.",
  },
];

const perks = [
  {
    icon: ShieldCheck,
    title: "Premium Health & Security",
    desc: "Comprehensive health, dental, and vision insurance alongside 401(k) matching with ESG-focused funds.",
  },
  {
    icon: Heart,
    title: "Impact-Driven Mission",
    desc: "Every line of code and turbine bolt you design directly reduces carbon offsets and reinforces public grids.",
  },
  {
    icon: Award,
    title: "Learning & Development",
    desc: "Annual training budgets for industry certifications (IEEE, NERC, etc.) and attendance at global clean tech symposiums.",
  },
];

export default function CareersPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// CAREERS</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Build Grid Autonomy
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We look for developers, researchers, and project coordinators who thrive at the intersection of heavy infrastructure engineering and sub-second control loops.
          </p>
        </div>
      </section>

      {/* Perks and Culture */}
      <section className="py-20 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// BENEFITS</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Supported to perform your best work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {perks.map((perk, idx) => (
              <div key={idx} className="bg-brand-charcoal/50 border border-white/5 rounded-2xl p-8 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-brand-green flex items-center justify-center shadow-sm">
                  <perk.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-white">{perk.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles Listing */}
      <section className="py-20 bg-brand-charcoal border-y border-white/5 relative">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// OPEN_ROLES</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Active engineering opportunities
            </h2>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {openRoles.map((role, idx) => (
              <div
                key={idx}
                className="bg-black border border-white/5 hover:border-brand-green/20 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:bg-brand-charcoal/40 transition-all duration-305"
              >
                <div className="space-y-3 max-w-xl">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider bg-white/5 text-slate-400 border border-white/10">
                    {role.department}
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-brand-green transition-colors">
                    {role.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {role.desc}
                  </p>
                  
                  {/* Info Tags */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[10px] font-mono text-slate-500">
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-slate-500" /> {role.location}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-slate-500" /> {role.type}
                    </span>
                    <span className="flex items-center font-bold text-white">
                      <DollarSign className="w-3.5 h-3.5 mr-0.5 text-brand-green glow-green" /> {role.comp}
                    </span>
                  </div>
                </div>

                <div className="w-full md:w-auto self-stretch flex items-end md:items-center">
                  <Link
                    href="/contact"
                    className="w-full md:w-auto inline-flex items-center justify-center px-4 py-2.5 bg-brand-green hover:bg-brand-green-hover text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
                  >
                    Apply Now
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
