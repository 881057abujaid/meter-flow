import { useState } from "react";
import { signupUser } from "../../services/auth";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Globe
} from "lucide-react";
import toast from "react-hot-toast";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      return toast.error("All fields are required");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    setLoading(true);

    try {
      await signupUser(form);
      toast.success("Account Created");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-base bg-mesh text-primary p-6 selection:bg-brand-cyan/30 overflow-hidden">
      
      {/* Background Atmosphere */}
      <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-brand-cyan/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[60%] h-[60%] rounded-full bg-brand-indigo/5 blur-[120px] animate-pulse-slow" />

      <div className="w-full max-w-[480px] relative z-10 animate-in fade-in zoom-in duration-700">
        
        {/* Branding */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 rounded-3xl bg-white/5 border border-white/10 mb-6 shadow-2xl backdrop-blur-sm overflow-hidden w-20 h-20">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain scale-150" />
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-2 text-gradient">
            Meter Flow
          </h1>
          <p className="text-text-secondary font-medium tracking-wide">
            Create Your Account
          </p>
        </div>

        {/* Signup Card */}
        <div className="glass-card p-6 sm:p-10 relative overflow-hidden group">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-indigo/40 to-transparent" />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted px-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  className="glass-input w-full pl-12"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted px-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="name@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className="glass-input w-full pl-12"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted px-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••"
                    value={form.password}
                    onChange={handleChange}
                    className="glass-input w-full pl-12"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted px-1">Confirm</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="glass-input w-full pl-12"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-premium w-full justify-center py-4 text-sm mt-4 shadow-lg shadow-brand-indigo/10"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Creating...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-sm text-text-muted font-medium">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-brand-cyan hover:text-brand-indigo font-bold transition-all underline decoration-brand-indigo/20 underline-offset-4"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-disabled">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          Secure Registration
        </div>

      </div>
    </div>
  );
};

export default Signup;