import { Check, Rocket, Zap, Star, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-6 relative overflow-hidden">

      {/* Header */}
      <div className="max-w-4xl mx-auto mb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 backdrop-blur-md">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
          <span className="text-[10px] font-black tracking-[0.4em] uppercase text-brand-cyan">
            Pricing
          </span>
        </div>

        <h3 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight mb-8">
          Choose Your <br />
          <span className="text-gradient">Plan.</span>
        </h3>

        <p className="text-lg leading-relaxed font-medium max-w-2xl mx-auto text-text-secondary">
          Simple plans that grow with your project. No hidden fees, just clear pricing.
        </p>
      </div>

      {/* Plans */}
      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">

        {/* Starter Plan */}
        <div className="glass-card p-10 md:p-12 flex flex-col group hover:-translate-y-2 transition-all duration-500">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-3xl font-black tracking-tighter mb-1.5">Starter</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-text-muted">For Beginners</p>
            </div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 text-text-muted group-hover:text-brand-cyan transition-colors shadow-inner">
              <Zap size={22} />
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-black tracking-tighter">₹0</span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-text-disabled">/ Month</span>
            </div>
          </div>

          <ul className="space-y-5 mb-12 flex-1">
            {[
              "1,000 Requests per month",
              "Global Network access",
              "Basic Analytics tools",
              "24-Hour History data",
              "Community Support"
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-4 text-sm font-medium text-text-secondary">
                <div className="w-5 h-5 rounded-full flex items-center justify-center border border-white/10 text-brand-cyan">
                  <Check size={11} />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => navigate("/signup")}
            className="w-full py-4 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            Get Started Free
          </button>
        </div>

        {/* Pro Plan */}
        <div className="glass-card p-10 md:p-12 flex flex-col relative group hover:-translate-y-2 transition-all duration-500 !border-brand-cyan/20 !bg-brand-cyan/[0.02]">
          {/* Most Advanced badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.4em] px-6 py-2 rounded-full text-white bg-gradient-to-r from-brand-cyan to-brand-blue shadow-xl flex items-center gap-2 whitespace-nowrap z-20">
            <Star size={10} fill="currentColor" />
            Most Popular
          </div>

          <div className="flex justify-between items-start mb-10 mt-5">
            <div>
              <h3 className="text-3xl font-black tracking-tighter mb-1.5">Pro</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-brand-cyan">For Professionals</p>
            </div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan shadow-inner">
              <Rocket size={22} className="animate-pulse" />
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-black tracking-tighter">₹0.5</span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-cyan">/ 100 Requests</span>
            </div>
            <p className="text-[9px] font-black mt-4 uppercase tracking-[0.4em] text-text-disabled">
              Unlimited Growth
            </p>
          </div>

          <ul className="space-y-5 mb-12 flex-1">
            {[
              "Unlimited Requests",
              "High Speed response",
              "Advanced Sync technology",
              "Instant Stats and updates",
              "Priority Support 24/7",
              "Full Data Export"
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-4 text-sm font-bold text-text-primary">
                <div className="w-5 h-5 rounded-full flex items-center justify-center bg-brand-cyan/10 text-brand-cyan">
                  <Check size={11} />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => navigate("/signup")}
            className="btn-premium w-full py-5 text-xs shadow-xl shadow-brand-cyan/20 justify-center"
          >
            Go Pro Now
            <ArrowRight size={16} className="ml-2" />
          </button>
        </div>

      </div>

    </section>
  );
};

export default Pricing;