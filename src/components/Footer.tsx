"use client";

import React from "react";
import Link from "next/link";
import { Leaf, Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Subscribed to VestaEnergy updates!");
  };

  return (
    <footer className="bg-black text-white border-t border-white/5 relative z-10">
      {/* Upper Footer / CTA / Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center border-b border-white/5 pb-16">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Subscribe to Vesta Intelligence
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Receive updates on telemetry controls, grid security updates, and utility-scale installations.
            </p>
          </div>
          <div>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter corporate email"
                className="flex-grow px-4 py-3 rounded-lg bg-brand-charcoal border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-transparent text-xs font-mono"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-brand-green hover:bg-brand-green-hover text-black font-bold uppercase tracking-wider text-xs rounded-lg transition-colors duration-205 shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-lg bg-brand-green flex items-center justify-center text-black">
                <Leaf className="w-5 h-5 fill-current" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                VESTA<span className="text-brand-green">ENERGY</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Leading the global transition to clean, self-healing, and decentralized power grids through advanced aerodynamics and smart telemetry.
            </p>
            {/* Social SVGs */}
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.67c0-.25.02-.5.1-.68a1.14 1.14 0 0 1 1-.77c.76 0 1 .58 1 1.42v4.7h2.8M6.5 8.37a1.37 1.37 0 1 0 0-2.75 1.37 1.37 0 0 0 0 2.75M8 18.5V10.13H5v8.37h3z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-6 font-mono">
              Solutions
            </h3>
            <ul className="space-y-4 text-slate-400 text-xs sm:text-sm">
              <li>
                <Link href="/services#wind" className="hover:text-white transition-colors">
                  Onshore & Offshore Wind
                </Link>
              </li>
              <li>
                <Link href="/services#solar" className="hover:text-white transition-colors">
                  Commercial Solar PV
                </Link>
              </li>
              <li>
                <Link href="/services#storage" className="hover:text-white transition-colors">
                  Battery Storage Systems
                </Link>
              </li>
              <li>
                <Link href="/services#grid" className="hover:text-white transition-colors">
                  Microgrid Orchestration
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-6 font-mono">
              Company
            </h3>
            <ul className="space-y-4 text-slate-400 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Vision
                </Link>
              </li>
              <li>
                <Link href="/technology" className="hover:text-white transition-colors">
                  Technology Platform
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers & Culture
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-6 font-mono">
              Headquarters
            </h3>
            <ul className="space-y-4 text-slate-400 text-xs sm:text-sm">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 text-brand-green mr-3 shrink-0 mt-0.5" />
                <span>100 Renewable Way, Suite 400<br />San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-brand-green mr-3 shrink-0" />
                <a href="tel:+18005550190" className="hover:text-white transition-colors">+1 (800) 555-0190</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 text-brand-green mr-3 shrink-0" />
                <a href="mailto:info@vestaenergy.com" className="hover:text-white transition-colors font-semibold">info@vestaenergy.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row justify-between text-slate-650 text-xs gap-4 text-slate-500">
          <div>
            &copy; {currentYear} VestaEnergy Inc. All rights reserved. Telemetry orchestrated power.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
