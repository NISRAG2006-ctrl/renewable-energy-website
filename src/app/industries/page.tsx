import React from "react";
import { Landmark, Server, Factory, Building, Award, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

const sectors = [
  {
    icon: Landmark,
    title: "Municipal Utilities & Co-ops",
    tagline: "Stabilizing regional networks with utility solar and wind",
    challenge: "Utilities face strict regulatory decarbonization rules and grid volatility from aging distribution networks.",
    solution: "We construct large-scale wind, solar, and battery networks under long-term PPAs, ensuring stable pricing and zero-carbon compliance.",
  },
  {
    icon: Server,
    title: "Hyperscale Data Centers",
    tagline: "24/7 carbon-free energy matching for critical loads",
    challenge: "Modern AI and cloud workloads require continuous, high-draw electrical power without interruption.",
    solution: "We deploy co-located solar + storage networks behind the meter, using predictive telemetry to match server load with real-time green dispatch.",
  },
  {
    icon: Factory,
    title: "Heavy Manufacturing & Chemical",
    tagline: "Preventing costly outages with solid-state backup power",
    challenge: "A 50ms grid voltage sag can trip industrial boilers, causing millions in manufacturing losses.",
    solution: "High-capacity battery installations (BESS) isolate manufacturing machinery from utility fluctuations, functioning as a grid-level UPS.",
  },
  {
    icon: Building,
    title: "Commercial & Industrial Real Estate",
    tagline: "Turning expansive rooftop real estate into clean assets",
    challenge: "Real estate owners face rising tenant energy costs and vacant structural space (rooftops).",
    solution: "We install custom structural solar arrays and smart storage vaults, reducing property energy cost and earning secondary feed-in tariff income.",
  },
];

export default function IndustriesPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// SECTORS</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Industrial Load Solutions
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            VestaEnergy designs tailored renewable generation and telemetry solutions optimized for the unique requirements of utilities, heavy industry, real estate, and data centers.
          </p>
        </div>
      </section>

      {/* Sectors list */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sectors.map((sector, idx) => (
              <div
                key={idx}
                className="bg-brand-charcoal/40 border border-white/5 hover:border-brand-green/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:bg-brand-charcoal/80 transition-all duration-300 group"
              >
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-brand-green flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <sector.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-brand-green transition-colors">
                        {sector.title}
                      </h3>
                      <p className="text-slate-500 text-[10px] font-mono font-bold uppercase tracking-wider mt-0.5">{sector.tagline}</p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <p className="text-xs sm:text-sm">
                      <strong className="text-slate-500 font-bold block text-[10px] font-mono tracking-wider uppercase mb-1">OPERATIONAL_CHALLENGE</strong>
                      <span className="text-slate-400 leading-relaxed">{sector.challenge}</span>
                    </p>
                    <p className="text-xs sm:text-sm">
                      <strong className="text-brand-green font-bold block text-[10px] font-mono tracking-wider uppercase mb-1">VESTA_SOLUTION</strong>
                      <span className="text-white leading-relaxed">{sector.solution}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-8 text-right">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-brand-green transition-colors font-mono"
                  >
                    DISCUSS_SECTOR_PLAN
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies/PPA details */}
      <section className="py-20 bg-brand-charcoal border-y border-white/5 relative">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left text */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// CAPITAL_FINANCING</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Energy Procurement Models
              </h2>
              <p className="text-slate-455 leading-relaxed text-sm text-slate-400">
                VestaEnergy provides custom financing vehicles to make clean transition budgets predictable. We structure both physical and virtual Power Purchase Agreements (PPA) tailored to your accounting structure.
              </p>
              
              <ul className="space-y-3 font-semibold text-slate-300 text-xs sm:text-sm">
                <li className="flex items-center">
                  <FileText className="w-4 h-4 text-brand-green mr-2 shrink-0" />
                  <span>Virtual PPAs (VPPA) for corporate carbon balancing</span>
                </li>
                <li className="flex items-center">
                  <FileText className="w-4 h-4 text-brand-green mr-2 shrink-0" />
                  <span>Physical energy supply agreements directly tied to grid nodes</span>
                </li>
                <li className="flex items-center">
                  <FileText className="w-4 h-4 text-brand-green mr-2 shrink-0" />
                  <span>On-site asset leasing and third-party operating models</span>
                </li>
              </ul>
            </div>

            {/* Right illustration / quote */}
            <div className="lg:col-span-7 bg-black border border-white/5 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full blur-xl" />
              <div className="flex items-center space-x-2 text-brand-green font-bold text-xs uppercase tracking-wider font-mono">
                <Award className="w-4 h-4" />
                <span>// INTEGRATION_SPOTLIGHT</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
                &ldquo;By partnering with VestaEnergy, our manufacturing facilities installed a 12MW battery array that absorbs regional grid voltage drops. VestaOrchestrator saved us over $1.2M in annual downtime losses within the first six months of operation.&rdquo;
              </p>
              <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
                <div>
                  <span className="block font-bold text-white text-xs sm:text-sm">Thomas Richter</span>
                  <span className="block text-[10px] text-slate-500 font-mono">VP OF INFRASTRUCTURE, RICHTER GMBH</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
