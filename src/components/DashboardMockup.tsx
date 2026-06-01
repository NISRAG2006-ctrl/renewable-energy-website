"use client";

import React, { useState, useEffect } from "react";
import { Play, RotateCcw, Battery, Sun, Wind, Activity, TrendingUp, Cpu } from "lucide-react";

export default function DashboardMockup() {
  const [metrics, setMetrics] = useState({
    wind: 642,
    solar: 418,
    storage: 87.4,
    frequency: 60.02,
    carbonOffset: 124095.3,
  });

  const [logs, setLogs] = useState<string[]>([
    "System initialized. Connection to utility grid secure.",
    "Array 4B tilt optimization complete: solar output up 4.2%",
    "Wind Turbine 12 entered active pitch adjustment.",
    "Battery Bank C completed discharge cycle to secondary grid.",
  ]);

  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setMetrics((prev) => {
        const dWind = (Math.random() - 0.5) * 8;
        const dSolar = (Math.random() - 0.5) * 6;
        const dStorage = (Math.random() - 0.5) * 0.15;
        const dFreq = (Math.random() - 0.5) * 0.02;
        const dCarbon = 0.045;

        return {
          wind: Math.max(500, Math.min(800, +(prev.wind + dWind).toFixed(1))),
          solar: Math.max(300, Math.min(600, +(prev.solar + dSolar).toFixed(1))),
          storage: Math.max(10, Math.min(100, +(prev.storage + dStorage).toFixed(2))),
          frequency: Math.max(59.95, Math.min(60.05, +(prev.frequency + dFreq).toFixed(3))),
          carbonOffset: +(prev.carbonOffset + dCarbon).toFixed(2),
        };
      });

      if (Math.random() > 0.7) {
        const events = [
          "Microgrid sub-station 3 balanced successfully.",
          "Wind Turbine 7 reporting peak wind velocities at hub: 14.5 m/s",
          "Battery block temp nominal: 22.8°C",
          "Frequency balancer activated for regional sub-segment D.",
          "Clean Energy Index rating improved by +0.3%",
        ];
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        const time = new Date().toLocaleTimeString();
        setLogs((prev) => [`[${time}] ${randomEvent}`, ...prev.slice(0, 3)]);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="bg-[#080808]/85 backdrop-blur-xl text-white rounded-2xl border border-white/5 shadow-2xl p-6 overflow-hidden max-w-4xl mx-auto relative">
      {/* Dynamic scanlines for retro-futuristic CRT screen effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.005)_50%,rgba(0,0,0,0.05)_50%)] bg-[length:100%_4px] pointer-events-none" />

      {/* Top bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-4 mb-6 gap-4 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse glow-green" />
          <div>
            <h3 className="font-mono text-xs font-bold tracking-widest text-slate-300">
              TELEMETRY_STREAM // VESTA_ORCHESTRATOR
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">NODE_US_WEST_02 // COMPLIANT</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-mono transition-colors"
          >
            {isPlaying ? (
              <>
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-sm mr-2 animate-ping" /> Pause Stream
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-brand-green mr-2" /> Resume Stream
              </>
            )}
          </button>
          <button
            onClick={() => {
              setMetrics({
                wind: 642,
                solar: 418,
                storage: 87.4,
                frequency: 60.02,
                carbonOffset: 124095.3,
              });
              setLogs(["Telemetry logs reset.", "Orchestrator active."]);
            }}
            className="p-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-xs transition-colors"
            title="Reset metrics"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-450" />
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {/* Metric Cards Left */}
        <div className="md:col-span-1 space-y-4">
          {/* Card 1: Wind */}
          <div className="bg-black/55 border border-white/5 rounded-xl p-4 flex items-center justify-between transition-colors hover:border-brand-green/20">
            <div>
              <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Wind Power</p>
              <h4 className="text-xl font-black text-white mt-1 font-mono">
                {metrics.wind} <span className="text-xs font-normal text-slate-500">MW</span>
              </h4>
            </div>
            <div className="p-2.5 bg-brand-green/10 text-brand-green rounded-lg glow-green">
              <Wind className="w-4 h-4 animate-spin-slow" />
            </div>
          </div>

          {/* Card 2: Solar */}
          <div className="bg-black/55 border border-white/5 rounded-xl p-4 flex items-center justify-between transition-colors hover:border-brand-green/20">
            <div>
              <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Solar Power</p>
              <h4 className="text-xl font-black text-white mt-1 font-mono">
                {metrics.solar} <span className="text-xs font-normal text-slate-500">MW</span>
              </h4>
            </div>
            <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg">
              <Sun className="w-4 h-4" />
            </div>
          </div>

          {/* Card 3: Storage */}
          <div className="bg-black/55 border border-white/5 rounded-xl p-4 flex items-center justify-between transition-colors hover:border-brand-green/20">
            <div>
              <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Storage Reserve</p>
              <h4 className="text-xl font-black text-white mt-1 font-mono">
                {metrics.storage}%
              </h4>
            </div>
            <div className="p-2.5 bg-brand-cyan/10 text-brand-cyan rounded-lg glow-cyan">
              <Battery className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Center Graphs Column */}
        <div className="md:col-span-2 space-y-4">
          {/* Main SVG Chart */}
          <div className="bg-black/55 border border-white/5 rounded-xl p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-slate-400 flex items-center uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5 text-brand-green mr-1.5 glow-green" /> Grid Frequency Stability
              </span>
              <span className="text-xs font-mono text-brand-green font-bold glow-green">{metrics.frequency} Hz</span>
            </div>
            <div className="h-32 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 3" />
                {/* Wave Line */}
                <path
                  d={`M 0 ${50 + Math.sin(0) * 10} 
                     Q 37.5 ${50 + Math.cos(2) * 15}, 75 ${50 + Math.sin(4) * 8} 
                     T 150 ${50 + Math.cos(6) * 12} 
                     T 225 ${50 + Math.sin(8) * 14} 
                     T 300 ${50 + Math.cos(10) * 10}`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  className="transition-all duration-1000 glow-green"
                />
                {/* Fill Area */}
                <path
                  d={`M 0 ${50 + Math.sin(0) * 10} 
                     Q 37.5 ${50 + Math.cos(2) * 15}, 75 ${50 + Math.sin(4) * 8} 
                     T 150 ${50 + Math.cos(6) * 12} 
                     T 225 ${50 + Math.sin(8) * 14} 
                     T 300 ${50 + Math.cos(10) * 10}
                     L 300 100 L 0 100 Z`}
                  fill="url(#chartGradient)"
                />
              </svg>
            </div>
            <div className="flex justify-between text-[8px] text-slate-600 font-mono mt-2 uppercase tracking-widest">
              <span>-60S</span>
              <span>-30S</span>
              <span>LIVE</span>
            </div>
          </div>

          {/* Bottom Data Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/55 border border-white/5 rounded-xl p-4">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">TOTAL_CARBON_SAVED</span>
              <span className="text-base font-bold text-white mt-1 block font-mono">
                {metrics.carbonOffset.toLocaleString()} <span className="text-[10px] font-normal text-slate-500">mT</span>
              </span>
              <span className="text-[9px] text-brand-green font-mono flex items-center mt-1 font-bold uppercase tracking-wider">
                <TrendingUp className="w-3 h-3 mr-1 glow-green" /> +14.8 mT/hr
              </span>
            </div>

            <div className="bg-black/55 border border-white/5 rounded-xl p-4">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Grid Load Balance</span>
              <span className="text-base font-bold text-white mt-1 block font-mono">
                99.98%
              </span>
              <span className="text-[9px] text-brand-cyan font-mono flex items-center mt-1 uppercase tracking-wider font-bold">
                <Cpu className="w-3 h-3 mr-1 glow-cyan" /> Autonomous
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Log Console */}
      <div className="mt-6 bg-black border border-white/5 rounded-xl p-4 relative z-10">
        <span className="text-[10px] font-mono text-slate-400 block mb-2 font-bold">// SYSTEM_LOGS</span>
        <div className="space-y-1 h-[80px] overflow-y-auto font-mono text-[11px] text-slate-400">
          {logs.map((log, idx) => (
            <div key={idx} className="flex">
              <span className="text-brand-green mr-2">&gt;</span>
              <span className="truncate">{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
