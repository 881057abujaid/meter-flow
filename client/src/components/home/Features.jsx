import {
  BarChart3, Activity, Globe, Lock, Cpu, Layers, ArrowUpRight
} from "lucide-react";

const features = [
  {
    title: "Worldwide Network",
    desc: "Our system works everywhere in the world with super fast speed and no delays.",
    icon: Globe,
    color: "text-brand-cyan"
  },
  {
    title: "Fast Control",
    desc: "Manage your traffic easily and set limits that work perfectly for your project.",
    icon: Cpu,
    color: "text-brand-indigo"
  },
  {
    title: "Real-time Stats",
    desc: "Get instant updates on every single request. See exactly what's happening right now.",
    icon: Activity,
    color: "text-emerald-400"
  },
  {
    title: "Easy Billing",
    desc: "Simple and clear billing that calculates everything for you automatically.",
    icon: Layers,
    color: "text-brand-blue"
  },
  {
    title: "Secure Keys",
    desc: "Your API keys are protected with top-level security and are easy to manage.",
    icon: Lock,
    color: "text-brand-cyan"
  },
  {
    title: "Clear Analytics",
    desc: "Beautiful charts and graphs that show you exactly how your APIs are performing.",
    icon: BarChart3,
    color: "text-brand-blue"
  }
];

const Features = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-20 text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 backdrop-blur-md">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-brand-cyan">Features</span>
            </div>
            <h3 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
              Built For Your <br />
              <span className="text-gradient">Success.</span>
            </h3>
          </div>

          <p className="text-lg leading-relaxed font-medium max-w-2xl text-text-secondary">
            Powerful tools designed to help you build and scale your APIs with total confidence.
          </p>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="glass-card p-10 group hover:-translate-y-2 transition-all duration-500 flex flex-col"
          >
            {/* Icon */}
            <div className={`w-14 h-14 mb-8 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 ${feature.color} group-hover:scale-110 transition-transform shadow-inner`}>
              <feature.icon size={28} />
            </div>

            {/* Text */}
            <h3 className="text-2xl font-black mb-4 tracking-tight">
              {feature.title}
            </h3>
            <p className="text-text-secondary leading-relaxed font-medium mb-8 flex-1">
              {feature.desc}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-text-disabled group-hover:text-brand-cyan transition-colors">
                Module Active
              </span>
              <ArrowUpRight size={16} className="text-text-disabled group-hover:text-brand-cyan transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Features;