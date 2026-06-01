import React from "react";
import { Cpu, Terminal, ArrowRight, Layers, RefreshCw, BarChart2, Radio, Server, Code } from "lucide-react";
import Link from "next/link";

const techBlocks = [
  {
    icon: RefreshCw,
    title: "Predictive Pitch & Yaw Control",
    description: "Built-in microcontrollers gather ahead-of-time wind vectors from LiDAR. The controller adjusts pitch dynamics in real-time, preventing rotor fatigue and increasing yield by 8.4%.",
    protocol: "DNP3 / CAN Bus",
  },
  {
    icon: BarChart2,
    title: "BESS State-of-Charge Orchestration",
    description: "Monitors electrolyte temperature and internal resistance across thousands of cells. Our balancing algorithms protect lithium cells, extending utility battery life by up to 25%.",
    protocol: "Modbus TCP / RTU",
  },
  {
    icon: Radio,
    title: "Sub-Second Microgrid Balancing",
    description: "Dispatches virtual inertia dynamically when main transmission networks drop frequency below 59.95Hz, preventing local rolling brownouts.",
    protocol: "IEC 61850 / GOOSE",
  },
];

const apiEndPoints = [
  {
    method: "GET",
    path: "/v1/telemetry/grid-node-status",
    desc: "Retrieves active power factors, frequency drift, and temperature readings from specific substation nodes.",
  },
  {
    method: "POST",
    path: "/v1/dispatch/battery-bank-load",
    desc: "Triggers millisecond discharge rates to inject power under peak load schedules.",
  },
  {
    method: "GET",
    path: "/v1/analytics/co2-reduction-stream",
    desc: "Streams carbon offset indexes calculated in compliance with Greenhouse Gas Protocol rules.",
  },
];

export default function TechnologyPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// TELEMETRY_PLATFORM</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            VestaOrchestrator™ Architecture
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Decarbonizing distribution loops requires high-velocity edge processing. We design the controllers and cloud tools that connect grid assets to utility markets.
          </p>
        </div>
      </section>

      {/* Tech Breakdown Grid */}
      <section className="py-20 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// EDGE_CONTROLLERS</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Micro-second adjustments at the inverter bay
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {techBlocks.map((block, idx) => (
              <div key={idx} className="bg-brand-charcoal/50 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-brand-green/20 transition-all duration-300 group">
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-brand-green flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <block.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">{block.title}</h3>
                    <p className="text-slate-450 text-xs sm:text-sm leading-relaxed">{block.description}</p>
                  </div>
                </div>
                <div className="pt-8 border-t border-white/5 mt-6 flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-500">PROTOCOL_STANDARD</span>
                  <span className="font-bold text-brand-green bg-brand-green/10 px-2 py-0.5 rounded text-[10px]">{block.protocol}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Layout section */}
      <section className="py-20 bg-brand-charcoal border-y border-white/5 relative">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Diagram content */}
            <div className="lg:col-span-6 space-y-8">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// SECURITY_COMPLIANCE</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                NERC CIP Compliant Orchestration
              </h2>
              <p className="text-slate-450 text-sm sm:text-base leading-relaxed">
                VestaOrchestrator acts as a secure, cyber-compliant communication layer. Telemetry feeds from on-site edge hubs are encrypted and synchronized using industry-standard DNP3 or MQTT over secure VPNs.
              </p>
              
              {/* Bullets */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="p-1 rounded-full bg-brand-green/10 text-brand-green shrink-0 mt-1">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs sm:text-sm font-bold">Hardened Edge Enclosures</strong>
                    <span className="text-slate-450 text-xs">Meets North American grid safety rules for critical infrastructure protection.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-1 rounded-full bg-brand-green/10 text-brand-green shrink-0 mt-1">
                    <Server className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs sm:text-sm font-bold">Redundant Multi-Region Cloud Sync</strong>
                    <span className="text-slate-450 text-xs">Synchronized across three low-latency cloud sectors to guarantee command delivery.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Server/Sub-station Architecture GUI */}
            <div className="lg:col-span-6 bg-black rounded-2xl p-6 text-slate-200 border border-white/5 shadow-xl font-mono text-xs space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="text-slate-500 font-bold">// SECURE_NODE_TELEMETRY</span>
                <span className="px-2 py-0.5 rounded bg-brand-green/20 text-brand-green text-[10px] uppercase font-bold tracking-wider">Online</span>
              </div>
              
              <div className="space-y-2 text-[10px] text-slate-400">
                <p className="text-slate-600"># vesta-edge-cli --verify-network</p>
                <p>&gt; Authenticating TLS certificate... OK</p>
                <p>&gt; Registering device DNP3 address [10.42.0.8]... OK</p>
                <p>&gt; Encrypting telemetry payload stream [AES-256]... OK</p>
              </div>

              <div className="bg-brand-charcoal rounded-lg p-3 border border-white/5 space-y-2">
                <span className="text-brand-green font-bold block text-[9px] tracking-wider uppercase">Active Inverter Array Status</span>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                  <div className="p-1.5 bg-black rounded border border-white/5">
                    <span className="block text-slate-500">INV_1</span>
                    <span className="font-bold text-white">4.8 MW</span>
                  </div>
                  <div className="p-1.5 bg-black rounded border border-white/5">
                    <span className="block text-slate-500">INV_2</span>
                    <span className="font-bold text-white">4.9 MW</span>
                  </div>
                  <div className="p-1.5 bg-black rounded border border-white/5">
                    <span className="block text-slate-500">INV_3</span>
                    <span className="font-bold text-brand-green glow-green">5.1 MW</span>
                  </div>
                </div>
              </div>

              <div className="text-[9px] text-slate-600 flex justify-between">
                <span>ENCRYPTION: SECURE_TLS_1.3</span>
                <span>LATENCY: 14ms</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Developer API Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Developer copy */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// API_ACCESS</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Designed for systems engineers
              </h2>
              <p className="text-slate-455 text-sm sm:text-base leading-relaxed text-slate-400">
                Connect your legacy energy management systems (EMS) directly to VestaOrchestrator using our REST API or WebSocket connections. Integrate live capacity indexes straight into energy trading desks.
              </p>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-brand-green hover:text-white transition-colors"
                >
                  Request API keys & credentials
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>

            {/* REST Endpoints Listing */}
            <div className="lg:col-span-7 space-y-4">
              {apiEndPoints.map((endpoint, idx) => (
                <div key={idx} className="bg-brand-charcoal/40 border border-white/5 rounded-xl p-4 flex items-start space-x-4">
                  <div className="shrink-0 font-mono text-[9px] font-bold text-black bg-brand-green px-2.5 py-1 rounded">
                    {endpoint.method}
                  </div>
                  <div>
                    <code className="font-mono text-xs text-brand-cyan font-bold block mb-1">
                      {endpoint.path}
                    </code>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {endpoint.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
