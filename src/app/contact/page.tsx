"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, Send } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    sector: "utility",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-charcoal text-white pt-36 pb-20 border-b border-white/5">
        <div className="absolute inset-0 tech-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-green">// CONNECT</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Connect with our systems engineers
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Inquire about grid installations, software licensing, PPA pricing, or career applications. Our team typically responds within 1 business day.
          </p>
        </div>
      </section>

      {/* Main Grid Contact Section */}
      <section className="py-20 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Information & Office Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                  Office Hubs
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  VestaEnergy maintains engineering and project coordination nodes across major energy distribution grids.
                </p>
              </div>

              {/* Location Cards */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-charcoal border border-white/5 text-brand-green rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-white">San Francisco Headquarters</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      100 Renewable Way, Suite 400<br />
                      San Francisco, CA 94105<br />
                      <a href="tel:+18005550190" className="hover:text-brand-green font-semibold text-white font-mono">+1 (800) 555-0190</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-charcoal border border-white/5 text-brand-green rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-white">Texas Grid Integration Hub</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      808 Megawatt Ave, Block D<br />
                      Austin, TX 78701<br />
                      <a href="tel:+18005550191" className="hover:text-brand-green font-semibold text-white font-mono">+1 (800) 555-0191</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-brand-charcoal border border-white/5 text-brand-green rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-white">European Operations</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      Friedrichstraße 95, 10117<br />
                      Berlin, Germany<br />
                      <a href="tel:+49305550192" className="hover:text-brand-green font-semibold text-white font-mono">+49 30 555-0192</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Mail */}
              <div className="bg-brand-charcoal/50 border border-white/5 rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-[10px] text-slate-500 font-mono uppercase tracking-wider">// COMMS_ROUTING</h4>
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-slate-450">
                  <Mail className="w-4 h-4 text-brand-green shrink-0" />
                  <a href="mailto:info@vestaenergy.com" className="hover:text-brand-green font-semibold text-white font-mono">info@vestaenergy.com</a>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-slate-450">
                  <Phone className="w-4 h-4 text-brand-green shrink-0" />
                  <a href="mailto:media@vestaenergy.com" className="hover:text-brand-green font-semibold text-white font-mono">media@vestaenergy.com</a>
                </div>
              </div>
            </div>

            {/* Contact Form Container */}
            <div className="lg:col-span-7 bg-brand-charcoal/30 border border-white/5 rounded-3xl p-6 sm:p-8 shadow-inner relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 rounded-full blur-2xl pointer-events-none" />
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">RFQ / System Parameters</h2>
                    <p className="text-slate-550 text-xs font-mono text-slate-500">
                      // COMPLETE_ALL_REQUIRED_NODES
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-lg text-xs font-mono text-white focus:ring-1 focus:ring-brand-green focus:outline-none"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-lg text-xs font-mono text-white focus:ring-1 focus:ring-brand-green focus:outline-none"
                        placeholder="j.doe@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Company */}
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="block text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        required
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-lg text-xs font-mono text-white focus:ring-1 focus:ring-brand-green focus:outline-none"
                        placeholder="Enterprise Infrastructure Corp"
                      />
                    </div>

                    {/* Sector */}
                    <div className="space-y-1.5">
                      <label htmlFor="sector" className="block text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">
                        Sector
                      </label>
                      <select
                        id="sector"
                        value={formState.sector}
                        onChange={(e) => setFormState({ ...formState, sector: e.target.value })}
                        className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-lg text-xs font-mono text-slate-400 focus:ring-1 focus:ring-brand-green focus:outline-none"
                      >
                        <option value="utility">Municipal Utility / Grid Operator</option>
                        <option value="datacenter">Hyperscale Data Center</option>
                        <option value="manufacturing">Industrial Manufacturing</option>
                        <option value="realestate">C&I Real Estate</option>
                        <option value="carrier">Employment Candidate</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-[10px] font-mono font-bold text-slate-450 tracking-wider uppercase">
                      Project parameters / message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-lg text-xs font-mono text-white focus:ring-1 focus:ring-brand-green focus:outline-none"
                      placeholder="Specify desired grid connection capacity (e.g. 50MW Solar, 100MWh battery storage), target state or country, and commissioning timelines."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-6 py-3 bg-brand-green hover:bg-brand-green-hover text-black font-bold uppercase tracking-wider text-xs rounded-lg transition-colors shadow-md"
                  >
                    Submit RFQ Parameter Feed
                    <Send className="w-3.5 h-3.5 ml-2" />
                  </button>
                </form>
              ) : (
                <div className="py-16 text-center space-y-6 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center glow-green">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold">Inquiry queued successfully</h3>
                    <p className="text-slate-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you, {formState.name}. Your parameter feed has been registered. An engineer will follow up shortly to arrange a telemetry dashboard demonstration.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: "", email: "", company: "", sector: "utility", message: "" });
                    }}
                    className="px-4 py-2 bg-white hover:bg-brand-green hover:text-black text-black rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Send another parameter feed
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Geolocations node map */}
      <section className="bg-brand-charcoal border-t border-white/5 py-12 relative overflow-hidden flex justify-center">
        <div className="max-w-4xl w-full px-4 text-center space-y-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">// WORLD_INTERTIE_COORDINATES</span>
          <div className="h-48 border border-white/5 bg-black rounded-xl shadow-inner relative flex justify-center items-center overflow-hidden">
            <div className="absolute inset-0 tech-grid-pattern pointer-events-none opacity-20" />
            
            {/* Vector dots */}
            <div className="absolute top-1/4 left-1/4 w-3.5 h-3.5 rounded-full bg-brand-green/20 flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-green glow-green" />
            </div>
            <span className="absolute top-[28%] left-[27%] text-[9px] font-mono text-slate-650">San Francisco Node</span>

            <div className="absolute top-[48%] left-[45%] w-3.5 h-3.5 rounded-full bg-brand-green/20 flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-green glow-green" />
            </div>
            <span className="absolute top-[51%] left-[47%] text-[9px] font-mono text-slate-650">Texas Node</span>

            <div className="absolute top-[22%] left-[68%] w-3.5 h-3.5 rounded-full bg-brand-green/20 flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-green glow-green" />
            </div>
            <span className="absolute top-[25%] left-[70%] text-[9px] font-mono text-slate-650">Berlin Node</span>

            <span className="text-slate-800 font-mono text-[9px] uppercase tracking-widest pointer-events-none">Vector Coordinate Sync Active</span>
          </div>
        </div>
      </section>
    </div>
  );
}
