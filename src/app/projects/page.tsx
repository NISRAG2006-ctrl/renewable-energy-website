"use client";

import React, { useState } from "react";
import { Search, Globe, Activity, ArrowRight } from "lucide-react";
import Link from "next/link";

const projectList = [
  {
    title: "Mojave Solar Oasis",
    category: "solar",
    location: "California, USA",
    capacity: "280 MW PV + 50 MW Storage",
    status: "Operational",
    year: "2024",
    highlights: "Featuring 600,000 bifacial solar tracker modules providing clean energy to the Southern California grid.",
  },
  {
    title: "Columbia Gorge Winds",
    category: "wind",
    location: "Oregon, USA",
    capacity: "420 MW Onshore Wind",
    status: "Operational",
    year: "2023",
    highlights: "Equipped with 140 intelligent wind turbines connected to VestaOrchestrator for autonomous blade pitch adaptation.",
  },
  {
    title: "North Sea Winds (Offshore)",
    category: "wind",
    location: "German Bight, Germany",
    capacity: "600 MW Offshore Wind",
    status: "In Development",
    year: "2027",
    highlights: "Deepwater monopile project engineering utilizing sub-sea transmission lines to feed northern European industry nodes.",
  },
  {
    title: "West Texas Storage Hub (BESS)",
    category: "battery",
    location: "Texas, USA",
    capacity: "150 MW / 600 MWh BESS",
    status: "Operational",
    year: "2025",
    highlights: "Modular lithium battery bank providing instantaneous frequency response dispatch for ERCOT grid stabilization.",
  },
  {
    title: "Great Plains Hybrid",
    category: "hybrid",
    location: "Iowa, USA",
    capacity: "300 MW Solar + 100 MW BESS",
    status: "Operational",
    year: "2025",
    highlights: "A co-located hybrid asset integrating solar arrays with storage cells to deliver consistent base-load output.",
  },
  {
    title: "Bavarian Forest Biomass & Battery",
    category: "battery",
    location: "Bavaria, Germany",
    capacity: "40 MW Battery Dispatch",
    status: "Operational",
    year: "2024",
    highlights: "A quick-response substation backup pack stabilizing distribution networks in the German forestry sector.",
  },
];

const categories = [
  { id: "all", name: "All Projects" },
  { id: "wind", name: "Wind Energy" },
  { id: "solar", name: "Solar PV" },
  { id: "battery", name: "Battery (BESS)" },
  { id: "hybrid", name: "Hybrids" },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projectList.filter((project) => {
    const matchesCategory = activeCategory === "all" || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.highlights.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// PORTFOLIO</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Active Generation Assets
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Discover VestaEnergy&apos;s clean energy portfolio. From deepwater offshore turbines to high-capacity battery vaults, we design assets that perform.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar controls */}
      <section className="py-8 bg-brand-charcoal/50 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 relative z-10">
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-mono font-bold rounded-lg transition-all duration-200 border uppercase tracking-wider ${
                  activeCategory === cat.id
                    ? "bg-brand-green border-brand-green text-black shadow-sm"
                    : "bg-black border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="SEARCH_ASSET_DATABASE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-transparent"
            />
          </div>

        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <div
                  key={idx}
                  className="border border-white/5 bg-brand-charcoal/30 hover:border-brand-green/20 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-xl hover:bg-brand-charcoal/60 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    {/* Status Badge */}
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-brand-green bg-brand-green/10 px-2 py-0.5 rounded">
                        {project.category}
                      </span>
                      <span
                        className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                          project.status === "Operational"
                            ? "bg-white/5 text-slate-400 border border-white/10"
                            : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-brand-green transition-colors mt-2">
                      {project.title}
                    </h3>

                    {/* Stats details */}
                    <div className="space-y-2 pt-2 border-t border-white/5 font-mono text-[10px] text-slate-450">
                      <div className="flex justify-between">
                        <span>LOCATION</span>
                        <span className="text-white flex items-center font-bold">
                          <Globe className="w-3.5 h-3.5 mr-1 text-slate-500" /> {project.location}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>CAPACITY</span>
                        <span className="text-white font-bold">{project.capacity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>YEAR</span>
                        <span className="text-white font-bold">{project.year}</span>
                      </div>
                    </div>

                    <p className="text-slate-405 text-xs leading-relaxed pt-2 text-slate-400">
                      {project.highlights}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/5 mt-6 flex justify-between items-center">
                    <span className="text-[10px] font-mono font-bold text-slate-400 flex items-center">
                      <Activity className="w-3.5 h-3.5 text-brand-green mr-1.5 glow-green" /> TELEMETRY_STREAM
                    </span>
                    <Link
                      href="/contact"
                      className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:border-brand-green/30 hover:text-brand-green transition-all"
                      title="Request site case study"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl max-w-xl mx-auto space-y-4 font-mono">
              <p className="text-white font-bold text-base">NO_ASSETS_FOUND_MATCHING_FILTER</p>
              <p className="text-slate-500 text-xs max-w-md mx-auto leading-relaxed">
                Clear filters or simplify search terms. Newly commissioned substation feeds register dynamically.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="px-4 py-2 bg-brand-green text-black rounded-lg text-xs font-bold hover:bg-brand-green-hover transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
