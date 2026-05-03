import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, LogOut, User, Search, Mail, Menu, ChevronDown, Settings } from "lucide-react";
import toast from "react-hot-toast";
import { getProfile } from "../../services/auth";

const Topbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl border-b border-white/5 bg-base/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex justify-between items-center">

        {/* Left: Mobile Menu & Search */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-text-primary transition-all"
          >
            <Menu size={20} />
          </button>


        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-3 md:gap-6">
          
          <div className="hidden sm:flex items-center gap-2">
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-text-primary hover:bg-white/10 transition-all relative">
              <Bell size={18} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-cyan rounded-full border-2 border-base shadow-[0_0_10px_rgba(0,242,254,0.5)]" />
            </button>
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-text-primary hover:bg-white/10 transition-all">
              <Mail size={18} />
            </button>
          </div>

          <div className="h-8 w-px bg-white/5 hidden md:block" />

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className={`
                flex items-center gap-3 p-1.5 pr-4 rounded-2xl transition-all duration-300
                ${open ? "bg-white/10 border-white/20" : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20"}
                border
              `}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-indigo flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {profile ? profile.name[0].toUpperCase() : <User size={18} />}
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-xs font-bold text-text-primary leading-tight">
                  {profile ? profile.name : "..."}
                </p>
                <p className="text-[10px] text-text-muted font-medium">
                  {profile?.role === 'admin' ? "Infrastructure Admin" : "Developer"}
                </p>
              </div>
              <ChevronDown size={14} className={`text-text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {open && (
              <>
                <div className="fixed inset-0 z-[-1]" onClick={() => setOpen(false)} />
                <div className="absolute right-0 mt-3 w-64 glass-card !bg-[#0f172a] backdrop-blur-3xl p-2 animate-in fade-in slide-in-from-top-2 duration-200 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <div className="p-3 m-1 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-sm font-bold text-text-primary truncate">{profile?.name}</p>
                    <p className="text-[10px] text-text-muted font-medium truncate mt-0.5">{profile?.email}</p>
                  </div>
                  
                  <div className="mt-2 space-y-1">
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/5 transition-all">
                      <User size={16} />
                      View Profile
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/5 transition-all">
                      <Settings size={16} />
                      Account Settings
                    </button>
                    <div className="h-px bg-white/5 my-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"
                    >
                      <LogOut size={16} />
                      Disconnect Session
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Topbar;