import { useNavigate } from "react-router-dom";
import { ArrowRight, Activity, ShieldCheck, Globe, Zap, Sparkles } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      
      {/* Background Atmosphere */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-cyan/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[0%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-indigo/5 blur-[120px] animate-pulse-slow" />

      <div className="max-w-7xl mx-auto text-center relative z-10 animate-in fade-in zoom-in duration-1000">
        
        {/* Simple Badge */}
        <div className="mb-10 inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Sparkles className="text-brand-cyan animate-pulse" size={16} />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary">Next-Gen API Tracking</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-tight tracking-tighter mb-8">
          The Best Way to <br />
          <span className="text-gradient">Track Your APIs</span>
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
          Simple tools to monitor your API usage and performance in real-time. No complicated setup, just clear results.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => navigate("/signup")}
            className="btn-premium px-12 py-5 text-white text-base shadow-xl shadow-brand-cyan/20 w-full sm:w-auto"
          >
            Get Started
            <ArrowRight size={20} className="ml-2" />
          </button>
          <button 
            onClick={() => navigate("/login")}
            className="px-10 py-5 rounded-2xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-white/10 transition-all w-full sm:w-auto"
          >
            Watch Demo
          </button>
        </div>

        {/* Quick Stats Row */}
        <div className="mt-20 sm:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-8 w-full pt-14 border-t border-white/5">
          {[
            { label: "Service Uptime", value: "99.9%", icon: ShieldCheck, color: "text-emerald-400" },
            { label: "Real-time Sync", value: "< 1ms", icon: Activity, color: "text-brand-cyan" },
            { label: "Data Security", value: "Locked", icon: Zap, color: "text-brand-indigo" },
            { label: "Global Reach", value: "Active", icon: Globe, color: "text-brand-blue" }
          ].map((metric, i) => (
            <div key={i} className="flex flex-col items-center group cursor-default">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center mb-4 rounded-xl bg-white/5 border border-white/10 transition-all group-hover:scale-110 ${metric.color}`}>
                <metric.icon size={18} className="sm:size-[20px]" />
              </div>
              <span className="text-2xl sm:text-3xl font-black tracking-tighter mb-1">{metric.value}</span>
              <span className="text-[9px] uppercase tracking-[0.4em] font-black text-text-disabled group-hover:text-text-muted transition-colors">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;