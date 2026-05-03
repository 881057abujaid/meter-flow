import { NavLink } from "react-router-dom";
import Logo from "../ui/Logo";
import {
  LayoutDashboard, Key, CreditCard,
  Settings, HelpCircle, X, ShieldCheck, Zap, ChevronRight
} from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "APIs",      path: "/apis",       icon: Key            },
  { name: "Billing",   path: "/billing",    icon: CreditCard     }
];

const Sidebar = ({ onClose }) => {
  return (
    <aside className="w-[280px] h-screen flex flex-col glass-card !rounded-none border-y-0 border-l-0 border-r-brand-cyan/10 backdrop-blur-3xl shadow-[5px_0_30px_rgba(0,0,0,0.5)]">
      
      {/* Mobile Close */}
      <button
        onClick={onClose}
        className="lg:hidden absolute top-6 right-6 p-2 rounded-lg bg-white/5 border border-white/10 text-text-secondary hover:text-text-primary transition-all"
      >
        <X size={20} />
      </button>

      {/* Logo Section */}
      <div className="p-8 pb-4">
        <Logo />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto custom-scrollbar">
        <div className="px-4 mb-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted">
            Main Menu
          </p>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => { if (window.innerWidth < 1024) onClose(); }}
              className={({ isActive }) => `
                group flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300
                ${isActive 
                  ? "bg-brand-blue/10 text-brand-cyan border border-brand-cyan/30 shadow-[0_0_15px_rgba(0,242,254,0.15)]" 
                  : "text-text-secondary hover:bg-brand-blue/5 hover:text-brand-blue border border-transparent"}
              `}
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} className={`shrink-0 transition-all duration-300 ${isActive ? "drop-shadow-[0_0_5px_rgba(0,242,254,0.8)]" : "group-hover:scale-110"}`} />
                  <span className="text-sm font-medium tracking-wide flex-1">{item.name}</span>
                  <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0 ${isActive ? "text-brand-cyan" : "text-brand-blue"}`} />
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Section */}
      <div className="p-6 mt-auto border-t border-white/5 space-y-4">
        {/* Pro Widget */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-blue/10 to-brand-indigo/10 border border-brand-blue/10 relative overflow-hidden group cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.3)]">
          <div className="absolute inset-0 bg-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-cyan shadow-[0_0_10px_rgba(0,242,254,0.2)]">
              <Zap size={18} fill="currentColor" />
            </div>
            <div>
              <p className="text-xs font-bold text-text-primary group-hover:text-brand-cyan transition-colors">Upgrade to Pro</p>
              <p className="text-[10px] text-text-muted font-medium mt-0.5">Unlock Pro Power</p>
            </div>
          </div>
        </div>

        {/* Secondary Nav */}
        <div className="space-y-1">
          {/* Settings and Docs removed as per cleanup request */}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;