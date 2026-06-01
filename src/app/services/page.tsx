import React from "react";
import { Wind, Sun, Battery, Landmark, Cpu, Hammer, ShieldAlert, Zap } from "lucide-react";
import Link from "next/link";

const serviceDetails = [
  {
    id: "wind",
    icon: Wind,
    title: "Onshore & Offshore Wind Power",
    tagline: "Aerodynamic grid-scale turbine installations",
    description: "We orchestrate complete wind assets, conducting LiDAR micro-siting analyses, tower anchoring, sub-sea cables connection, and autonomous blade pitch telemetry adjustments.",
    features: [
      "LIDAR wind resource assessments and aerodynamic simulation",
      "Turbine procurement (2MW to 15MW offshore ratings)",
      "Adaptive rotor pitch system integration",
      "Foundation civil engineering (monopile, jacket, floating foundations)",
    ],
  },
  {
    id: "solar",
    icon: Sun,
    title: "Utility-Scale Solar PV Farms",
    tagline: "Irradiance tracking arrays with smart inverter telemetry",
    description: "We deploy string inverters, dual-axis tracking rigs, and bifacial cells to deliver highest energy density inputs directly to substations.",
    features: [
      "Soil resistivity and land topographical drone surveys",
      "Bifacial solar module deployment and smart string inverters",
      "SCADA controller integration for telemetry analysis",
      "Underground grid cabling and high-tension substation hookups",
    ],
  },
  {
    id: "storage",
    icon: Battery,
    title: "Battery Energy Storage Systems (BESS)",
    tagline: "Sub-second battery cell balancing for frequency arrest",
    description: "We build BESS containers containing liquid-cooled cells that inject active load in milliseconds when grid frequency fluctuates.",
    features: [
      "Modular energy storage enclosure integration",
      "Bidirectional smart inverter configurations",
      "Thermal safety monitoring systems (Class-1 Div-2 safety compliance)",
      "Telemetry integration for direct merchant power dispatch",
    ],
  },
  {
    id: "grid",
    icon: Landmark,
    title: "Substations & Grid Tie-Ins",
    tagline: "High-voltage interconnections built to utility standards",
    description: "Our high-voltage transmission developers design substations, switchgear bays, and capacitor systems to protect assets during tie-in.",
    features: [
      "High-voltage transformer rating analysis (115kV - 500kV setups)",
      "Static VAR Compensator and capacitor bank deployments",
      "Utility grid interconnection agreement (GIA) consulting",
      "Automatic circuit breaker protections",
    ],
  },
];

const lifecycleSteps = [
  {
    icon: Cpu,
    title: "1. Feasibility & Sim",
    desc: "LIDAR metrics and terrain drone mappings to predict energy index models.",
  },
  {
    icon: Hammer,
    title: "2. EPC Construction",
    desc: "Engineering and procurement managed strictly under safety thresholds.",
  },
  {
    icon: ShieldAlert,
    title: "3. Commissioning Test",
    desc: "Substation load checks and control telemetry loops configuration.",
  },
  {
    icon: Zap,
    title: "4. Asset Balancing",
    desc: "Real-time performance tracking using VestaOrchestrator edge models.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// SERVICES</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Utility-Scale Clean Assets
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We deliver Engineering, Procurement, Construction (EPC), and long-term asset management services for solar, wind, and storage projects globally.
          </p>
        </div>
      </section>

      {/* Steps bar */}
      <section className="py-12 bg-brand-charcoal/40 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifecycleSteps.map((step, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <div className="p-2 bg-white/5 border border-white/10 text-brand-green rounded-lg shrink-0">
                  <step.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-white">{step.title}</h4>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {serviceDetails.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-white/5 pb-16 last:border-0 last:pb-0 scroll-mt-24`}
              >
                {/* Content */}
                <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="inline-flex p-3 bg-white/5 border border-white/10 text-brand-green rounded-xl">
                    <service.icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-brand-green text-[10px] font-mono font-bold tracking-wider uppercase">
                      {service.tagline}
                    </p>
                  </div>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-[11px] text-slate-350">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green mt-1.5 mr-2 shrink-0 glow-green" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Blueprint card mock */}
                <div className={`lg:col-span-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="bg-brand-charcoal/50 border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full blur-xl" />
                    <h3 className="font-bold text-[10px] tracking-wider text-slate-500 uppercase font-mono">
                      ENGINEERING_PARAMETERS
                    </h3>
                    <div className="space-y-4 font-mono text-[11px] text-slate-400">
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>ASSET_CLASS</span>
                        <span className="font-bold text-brand-green uppercase">{service.id}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>DISTRIBUTION_LIMIT</span>
                        <span>34.5 kV Intertie</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>GRID_CODE_SPEC</span>
                        <span>IEEE Compliant</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>COMMAND_INTEGRATION</span>
                        <span>DNP3 / IEC 61850</span>
                      </div>
                      <div className="flex justify-between pb-2">
                        <span>EST_YIELD_FACTOR</span>
                        <span className="text-white font-bold">96.8% Efficiency</span>
                      </div>
                    </div>
                    <div className="pt-4">
                      <Link
                        href="/contact"
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-white hover:bg-brand-green hover:text-black text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
                      >
                        Request Parameters spec
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-charcoal py-20 border-t border-white/5 relative">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to design your clean energy intertie?
          </h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto">
            Contact VestaEnergy’s developers. We coordinate grid connection agreements, power contracts, and telemetry configurations.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              href="/contact"
              className="px-6 py-3 font-bold uppercase tracking-wider text-black bg-brand-green hover:bg-brand-green-hover rounded-xl text-xs transition-colors"
            >
              Contact Project Developers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
