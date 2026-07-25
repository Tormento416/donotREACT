import React from 'react';
import { Download, Monitor, Smartphone, Globe, Cpu, HardDrive, ShieldCheck } from 'lucide-react';

export const PlatformSection: React.FC = () => {
  return (
    <section id="download-section" className="py-16 bg-zinc-950/80 border-t border-zinc-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-600/80 text-purple-300 font-mono text-xs mb-3">
            <Download className="w-3.5 h-3.5 text-purple-400" />
            5. PLATFORM & UTILITY ACCESS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            MULTI-PLATFORM UTILITY PORTAL
          </h2>
          <p className="text-zinc-400 text-sm mt-2 font-sans">
            Access the React survival course directly in your browser, desktop application, or mobile PWA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Utility Card */}
          <div className="lg:col-span-6 bg-zinc-900/90 border border-purple-900/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold uppercase mb-2">
                <HardDrive className="w-4 h-4 text-purple-400" />
                TECHNICAL SYSTEM UTILITY CARD
              </div>
              <h3 className="text-2xl font-bold text-white font-mono mb-4">
                HIGH PERFORMANCE EXECUTION ENGINE
              </h3>

              <div className="space-y-4 text-xs font-sans text-zinc-300">
                <div className="flex items-start gap-3 bg-black/50 p-3 rounded-xl border border-zinc-800">
                  <Globe className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono font-bold text-cyan-300">Offline PWA Capability: </span>
                    Progress and exercises are cached locally for zero network reliance during zombie blackouts.
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-black/50 p-3 rounded-xl border border-zinc-800">
                  <Cpu className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono font-bold text-emerald-300">Zero-Latency Synthesizer: </span>
                    Web Audio API procedural sound engine generates real-time audio with zero external download footprint.
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-black/50 p-3 rounded-xl border border-zinc-800">
                  <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono font-bold text-amber-300">Sandboxed AST Analyzer: </span>
                    Instant client-side JavaScript parser checks for state mutations without sending code to cloud servers.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>BUNDLE SIZE: &lt; 350 KB</span>
              <span className="text-purple-400">REACT 18 READY</span>
            </div>
          </div>

          {/* Multi-Platform Access Buttons */}
          <div className="lg:col-span-6 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase mb-2">
                <Monitor className="w-4 h-4 text-cyan-400" />
                MULTI-PLATFORM DISPATCH
              </div>
              <h3 className="text-2xl font-bold text-white font-mono mb-4">
                CHOOSE YOUR CLIENT ENVIRONMENT
              </h3>

              <div className="space-y-3 font-mono text-xs">
                
                <a
                  href="#hero"
                  className="p-4 bg-zinc-950 border border-cyan-700/80 hover:border-cyan-400 rounded-xl flex items-center justify-between transition-all hover:scale-101 text-zinc-200"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-6 h-6 text-cyan-400" />
                    <div>
                      <div className="font-bold text-white">WEB BROWSER INSTANT ACCESS</div>
                      <div className="text-[11px] text-zinc-400">Chrome / Edge / Firefox / Safari</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-cyan-950 text-cyan-300 rounded border border-cyan-800 text-[10px]">
                    LAUNCH NOW
                  </span>
                </a>

                <button
                  onClick={() => alert("Desktop Electron bundle download link: Available via release assets.")}
                  className="w-full p-4 bg-zinc-950 border border-purple-700/80 hover:border-purple-400 rounded-xl flex items-center justify-between transition-all hover:scale-101 text-zinc-200 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Monitor className="w-6 h-6 text-purple-400" />
                    <div>
                      <div className="font-bold text-white">DESKTOP APP (WINDOWS / MAC / LINUX)</div>
                      <div className="text-[11px] text-zinc-400">Standalone Electron Terminal</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-purple-950 text-purple-300 rounded border border-purple-800 text-[10px]">
                    DOWNLOAD APP
                  </span>
                </button>

                <button
                  onClick={() => alert("PWA Mobile link: Add to Home Screen in browser.")}
                  className="w-full p-4 bg-zinc-950 border border-emerald-700/80 hover:border-emerald-400 rounded-xl flex items-center justify-between transition-all hover:scale-101 text-zinc-200 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-6 h-6 text-emerald-400" />
                    <div>
                      <div className="font-bold text-white">MOBILE PWA INSTALLATION</div>
                      <div className="text-[11px] text-zinc-400">iOS & Android Responsive</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-950 text-emerald-300 rounded border border-emerald-800 text-[10px]">
                    ADD TO HOME
                  </span>
                </button>

              </div>
            </div>

            <p className="mt-4 text-[11px] font-mono text-zinc-500">
              * Supports all major web standard APIs and modern desktop platforms.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
