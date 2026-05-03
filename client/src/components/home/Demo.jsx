import DemoPlayer from "./DemoPlayer";
import { Zap } from "lucide-react";

const Demo = () => {
  return (
    <section className="py-24 relative overflow-hidden px-6">

      {/* Header */}
      <div className="max-w-4xl mx-auto mb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 backdrop-blur-md mb-8">
          <Zap className="text-brand-cyan animate-pulse" size={16} />
          <span className="text-[10px] font-black tracking-[0.4em] uppercase text-brand-cyan">Live Demo</span>
        </div>

        <h3 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
          Real-time <br />
          <span className="text-gradient">Dashboard.</span>
        </h3>

        <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed text-text-secondary">
          Watch how our system tracks requests and handles data instantly. See your API traffic live as it happens.
        </p>
      </div>

      {/* Demo Surface */}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="relative group">

          {/* Window Title Bar */}
          <div className="absolute -top-10 left-8 hidden md:flex items-center gap-2 px-5 py-2.5 rounded-t-2xl bg-white/5 border border-white/10 border-bottom-none backdrop-blur-xl">
            {/* Dots */}
            {["bg-rose-500", "bg-amber-500", "bg-emerald-500"].map((color, i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full ${color} opacity-60`} />
            ))}
            <span className="ml-3 text-[9px] font-black uppercase tracking-widest text-text-disabled">
              Live_System_Monitor / active
            </span>
          </div>

          {/* Main Demo Card */}
          <div className="glass-card overflow-hidden !p-0 group-hover:border-white/20 transition-all duration-500">
            {/* Top gradient accent */}
            <div className="h-[2px] w-full bg-gradient-to-r from-brand-cyan via-brand-indigo to-brand-blue" />
            <DemoPlayer />
          </div>

          {/* Glow behind card */}
          <div className="absolute inset-0 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[100px] bg-brand-cyan/5" />
        </div>

        {/* Legend */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-14">
          {[
            { label: "Active Connection", color: "bg-brand-cyan" },
            { label: "Fast Response", color: "bg-emerald-400" },
            { label: "Auto Billing", color: "bg-brand-indigo" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 group cursor-default">
              <div className={`w-2 h-2 rounded-full animate-pulse ${item.color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`} />
              <span className="text-[10px] font-black uppercase tracking-widest text-text-disabled group-hover:text-text-muted transition-colors">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Demo;