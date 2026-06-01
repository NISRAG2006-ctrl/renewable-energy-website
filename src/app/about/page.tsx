import React from "react";
import { Users, Shield, Target, Award, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";

const coreValues = [
  {
    icon: Target,
    title: "Grid-First Resilience",
    description: "Every energy asset we deploy must strengthen the resilience of the grid, ensuring load balance during peak disruptions.",
  },
  {
    icon: Shield,
    title: "Safety & Integrity",
    description: "We hold ourselves to absolute safety and compliance rules across our wind and solar construction sites.",
  },
  {
    icon: Users,
    title: "Community Partnerships",
    description: "We work directly with native communities, agricultural developers, and local workers to share regional wealth.",
  },
  {
    icon: Award,
    title: "Technical Excellence",
    description: "We employ engineers pushing boundaries in fluid aerodynamics, solid-state battery chemistry, and telemetry control.",
  },
];

const teamMembers = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Chief Executive Officer",
    bio: "Former Grid Operations Director at Pacific Power, Dr. Jenkins holds a PhD in Aerodynamic Design from Stanford University.",
    dept: "EXECUTIVE_LEAD",
  },
  {
    name: "Marcus Chen",
    role: "VP of Telemetry & Software",
    bio: "Marcus lead IoT grid-integration teams at Siemens and specializes in machine learning load balancing.",
    dept: "ENGINEERING",
  },
  {
    name: "Elena Rostova",
    role: "Chief Projects Officer",
    bio: "Elena has oversaw the successful installation of over 2.4 GW of offshore wind assets in the North Sea.",
    dept: "OPERATIONS",
  },
  {
    name: "David Vance",
    role: "Director of Battery Systems",
    bio: "David is a battery chemistry specialist who worked on solid-state energy cells at Tesla Energy division.",
    dept: "RESEARCH_DEV",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-brand-green/5 blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// OUR_VISION</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Accelerating localized grid stability
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Founded in 2018, VestaEnergy believes that true decarbonization requires blending utility-scale generation assets with sub-second intelligent software orchestration.
          </p>
        </div>
      </section>

      {/* Corporate Objectives */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Assets designed to outlast climate shifts
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                As global temperatures fluctuate and legacy coal infrastructure reaches decommission status, power grids face unprecedented frequency variations. Traditional clean power often increases volatility.
              </p>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                VestaEnergy addresses grid challenges by pairing wind, solar, and hybrid infrastructure with modular battery storage vaults. We build assets designed to perform for 30+ years under heavy grid loads.
              </p>
            </div>

            <div className="lg:col-span-6 bg-brand-charcoal/50 border border-white/5 rounded-3xl p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full blur-xl" />
              <div className="flex items-center space-x-2 text-brand-green font-bold text-sm">
                <Heart className="w-5 h-5 fill-current" />
                <span className="font-mono text-xs uppercase tracking-wider">// MISSION_CORE</span>
              </div>
              <blockquote className="text-base sm:text-lg font-semibold text-white italic leading-relaxed">
                &ldquo;We don&apos;t just build generation units; we stabilize distribution systems so hospitals, businesses, and neighborhoods maintain energy safety.&rdquo;
              </blockquote>
              <div className="pt-4 border-t border-white/5 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center font-bold text-white text-xs border border-white/10">
                  SJ
                </div>
                <div>
                  <span className="block font-bold text-white text-sm">Dr. Sarah Jenkins</span>
                  <span className="block text-[10px] text-slate-500 font-mono">CEO, VESTAENERGY</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-brand-charcoal border-y border-white/5 relative">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// PRINCIPLES</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Operational compliance guidelines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => (
              <div key={idx} className="bg-black/55 border border-white/5 rounded-2xl p-6 hover:border-brand-green/20 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-brand-green flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                  <value.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-white mb-2">{value.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Leaders */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// TEAM_LEADERS</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Supported by energy veterans
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-brand-charcoal/40 border border-white/5 rounded-2xl overflow-hidden hover:bg-brand-charcoal/80 hover:border-brand-green/20 transition-all duration-300 flex flex-col justify-between h-full">
                <div className="p-6 space-y-4">
                  <span className="inline-block px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider bg-white/5 text-slate-400 border border-white/10">
                    {member.dept}
                  </span>
                  <div>
                    <h3 className="font-bold text-base text-white">{member.name}</h3>
                    <p className="text-brand-green text-xs font-mono font-bold">{member.role}</p>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{member.bio}</p>
                </div>
                <div className="bg-black/40 px-6 py-4 border-t border-white/5 text-right">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 group-hover:text-white transition-colors">
                    VIEW_BIO
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work With Us CTA */}
      <section className="bg-brand-charcoal py-16 text-white border-t border-white/5 text-center relative">
        <div className="max-w-4xl mx-auto px-4 space-y-6 relative z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Achieve cleaner grid parameters together</h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            We are hiring civil engineers, telemetry software developers, and battery cell R&D specialists.
          </p>
          <div className="pt-4">
            <Link
              href="/careers"
              className="inline-flex items-center justify-center px-6 py-3 font-bold uppercase tracking-wider text-black bg-brand-green hover:bg-brand-green-hover rounded-lg text-xs transition-colors"
            >
              Browse Open Positions
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
