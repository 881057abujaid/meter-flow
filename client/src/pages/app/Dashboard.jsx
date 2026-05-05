import { useState, useEffect } from "react";
import { 
  Activity, Zap, ShieldCheck, TrendingUp, Globe, ArrowUpRight, TrendingDown
} from "lucide-react";
import { getTotalRequests, getUsageStats, getErrorStats } from "../../services/analyticsService";
import UsageChart from "../../components/charts/UsageChart";
import ErrorChart from "../../components/charts/ErrorChart";

const Dashboard = () => {
  const [totalReqs, setTotalReqs] = useState("0");
  const [latency, setLatency] = useState("0");
  const [nodes, setNodes] = useState("0");
  const [uptime, setUptime] = useState("100.00");
  const [usageData, setUsageData] = useState([]);
  const [errorData, setErrorData] = useState([]);
  const [errorStats, setErrorStats] = useState([
    { label: "Server Errors", value: "0%", color: "text-rose-400", barColor: "bg-rose-400", pct: "0%" },
    { label: "Login Failures", value: "0%", color: "text-amber-400", barColor: "bg-amber-400", pct: "0%" },
    { label: "Bad Requests", value: "0%", color: "text-brand-indigo", barColor: "bg-brand-indigo", pct: "0%" },
    { label: "Successful Calls", value: "0%", color: "text-brand-cyan", barColor: "bg-brand-cyan", pct: "0%" }
  ]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const total = await getTotalRequests();
        if (total) {
          setTotalReqs(total.totalRequests?.toLocaleString() || "0");
          setLatency(total.avgLatency?.toFixed(2) || "0");
          setNodes(total.nodes?.toString() || "0");
        }

        const usage = await getUsageStats();
        if (usage) {
          setUsageData(usage);
        }

        const errors = await getErrorStats();
        if (errors) {
          setErrorData(errors);
          if (errors.length > 0) {
          let errorCount = 0;
          let authFails = 0;
          let serverErrors = 0;
          let totalCount = 0;
          
          errors.forEach(e => {
            totalCount += e.count;
            if (e._id >= 400) errorCount += e.count;
            if (e._id === 401 || e._id === 403) authFails += e.count;
            if (e._id >= 500) serverErrors += e.count;
          });

          if (totalCount > 0) {
            setErrorStats([
                { label: "Server Errors", value: ((serverErrors/totalCount)*100).toFixed(2) + "%", color: "text-rose-400", barColor: "bg-rose-400", pct: Math.max(5, (serverErrors/totalCount)*100) + "%" },
                { label: "Login Failures", value: ((authFails/totalCount)*100).toFixed(2) + "%", color: "text-amber-400", barColor: "bg-amber-400", pct: Math.max(5, (authFails/totalCount)*100) + "%" },
                { label: "Bad Requests", value: (((errorCount - serverErrors - authFails)/totalCount)*100).toFixed(2) + "%", color: "text-brand-indigo", barColor: "bg-brand-indigo", pct: Math.max(5, ((errorCount - serverErrors - authFails)/totalCount)*100) + "%" },
                { label: "Successful Calls", value: (((totalCount - errorCount)/totalCount)*100).toFixed(2) + "%", color: "text-brand-cyan", barColor: "bg-brand-cyan", pct: Math.max(5, ((totalCount - errorCount)/totalCount)*100) + "%" }
            ]);
            
            const up = ((totalCount - serverErrors) / totalCount) * 100;
            setUptime(up.toFixed(2));
          }
        }
      }
    } catch (err) {
        console.error("Failed to load analytics data", err);
      }
    };
    fetchAnalytics();
  }, []);

  const metrics = [
    { label: "Total Requests", value: totalReqs, trend: "+12.4%", icon: Activity, color: "text-brand-cyan", glow: "shadow-brand-cyan/20" },
    { label: "Response Speed", value: `${latency}ms`, trend: "-4.2%", icon: Zap, color: "text-brand-blue", glow: "shadow-brand-blue/20" },
    { label: "System Status", value: `${uptime}%`, trend: "Perfect", icon: ShieldCheck, color: "text-emerald-400", glow: "shadow-emerald-400/20" },
    { label: "Global Servers", value: `${nodes} Nodes`, trend: "Active", icon: Globe, color: "text-brand-indigo", glow: "shadow-brand-indigo/20" }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative">
        <Activity className="absolute -top-12 -left-8 opacity-5 pointer-events-none text-brand-cyan" size={180} strokeWidth={0.5} />
        <div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">Main <span className="text-gradient">Dashboard</span></h2>
          <p className="text-sm sm:text-base text-text-muted font-medium">Track your API usage and speed in real-time.</p>
        </div>
        <div className="flex gap-2 p-1 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md w-fit">
          {['24h', '7d', '30d'].map(t => (
            <button key={t} className={`px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${t === '24h' ? 'bg-brand-cyan text-black shadow-[0_0_15px_rgba(0,242,254,0.4)]' : 'text-text-muted hover:text-text-primary'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <div key={i} className="glass-card p-7 group relative overflow-hidden">
            <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full blur-[40px] opacity-10 group-hover:opacity-20 transition-opacity bg-current ${metric.color}`} />
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${metric.color} shadow-inner`}>
                <metric.icon size={20} />
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold tracking-tight">
                <span className={metric.trend.startsWith('+') ? "text-emerald-400" : "text-rose-400"}>{metric.trend}</span>
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-black tracking-tight mb-1">{metric.value}</h3>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">{metric.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Traffic Chart */}
        <div className="lg:col-span-2 glass-card p-6 sm:p-8 flex flex-col min-h-[400px] sm:min-h-[450px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 sm:mb-12">
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1">Usage History</h3>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">How many requests you're getting</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[8px] font-black uppercase tracking-widest text-emerald-400">Live</span>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-brand-blue animate-cyber-pulse">
                <TrendingUp size={20} />
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-[350px]">
            <UsageChart data={usageData} />
          </div>
        </div>

        {/* Operational Intelligence (Errors) */}
        <div className="glass-card p-6 sm:p-8 flex flex-col">
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1">Error Reports</h3>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Tracking mistakes</p>
            </div>
            <div className="px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-[8px] font-black text-rose-500 tracking-tighter uppercase">Secure</div>
          </div>

          <div className="space-y-8 flex-1 mb-8">
            {errorStats.map((item, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{item.label}</span>
                  <span className={`text-sm font-black ${item.color}`}>{item.value}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${item.barColor} opacity-80 shadow-[0_0_15px_var(--color-brand-cyan)]`} 
                    style={{ width: item.pct === "0%" ? "5%" : item.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto border-t border-white/5 pt-8">
            <ErrorChart data={errorData} />
          </div>
        </div>
        </div>



      {/* Network Fabric Widget */}
      <div className="glass-card p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden text-center lg:text-left">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-cyan/5 blur-[80px] -z-10 rounded-full" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
              <Globe size={22} className="animate-float" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">Global Presence</h3>
          </div>
          <p className="text-text-secondary font-medium max-w-md leading-relaxed text-sm sm:text-base">
            Your API is working on all our servers worldwide with 100% data consistency.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 relative z-10">
          <div className="text-center lg:text-right">
            <p className="text-3xl sm:text-4xl font-black tracking-tighter text-brand-cyan">{nodes}/{nodes}</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-400 mt-1">Servers Working</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;