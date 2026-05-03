import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import Hero from "../../components/home/Hero";
import Demo from "../../components/home/Demo";
import Features from "../../components/home/Features";
import Pricing from "../../components/home/Pricing";

const Home = () => {
  return (
    <div className="relative min-h-screen bg-base bg-mesh text-primary selection:bg-brand-cyan/30 overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-base/60 backdrop-blur-xl border-b border-white/5 animate-in fade-in slide-in-from-top duration-700">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shadow-inner backdrop-blur-sm">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain scale-150" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gradient">Meter Flow</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-sm font-bold text-text-secondary hover:text-text-primary transition-colors">Login</Link>
            <Link to="/signup" className="btn-premium px-6 py-2.5 text-xs">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        
        {/* Hero Section */}
        <Hero />

        {/* Demo Section */}
        <section className="relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-brand-cyan/40 to-transparent" />
          <Demo />
        </section>

        {/* Features Section */}
        <section className="relative py-20">
          <div className="absolute inset-0 bg-brand-cyan/[0.01] -z-10" />
          <Features />
        </section>

        {/* Pricing Section */}
        <section className="relative py-20">
          <Pricing />
        </section>

      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-base/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden backdrop-blur-sm">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain scale-150" />
            </div>
            <span className="text-xl font-black tracking-tighter text-gradient">Meter Flow</span>
          </div>
          
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-text-disabled text-center md:text-left">
            © 2024 MeterFlow Systems • Simple API Management
          </p>

          <div className="flex gap-8">
            <Link to="#" className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-brand-cyan transition-colors">Privacy</Link>
            <Link to="#" className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-brand-cyan transition-colors">Terms</Link>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;