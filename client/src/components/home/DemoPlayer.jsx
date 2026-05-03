import { useState, useEffect } from "react";
import { Terminal, Activity, CheckCircle, Globe, Database, Zap, Lock, ShieldCheck } from "lucide-react";

const DemoPlayer = () => {
  const [step, setStep] = useState(0);
  const [requests, setRequests] = useState(12842);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
      if (step === 3) {
        setRequests((prev) => prev + 1);
        setLogs(prev => [{
          time: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          id: "mf_live_" + Math.random().toString(36).slice(-8),
          latency: Math.floor(Math.random() * 15) + 4
        }, ...prev].slice(0, 5));
      }
    }, 1200);
    return () => clearInterval(interval);
  }, [step]);

  const steps = [
    { text: "Request Detected",  icon: Globe,        color: "var(--brand-cyan)"         },
    { text: "Verifying API Key", icon: Lock,          color: "var(--brand-purple-light)" },
    { text: "Checking Limits",   icon: Activity,      color: "var(--brand-blue-light)"   },
    { text: "Recording Usage",   icon: Database,      color: "var(--color-success)"      }
  ];

  return (
    <div className="w-full h-full min-h-[500px] flex flex-col" style={{ background: "var(--bg-base)" }}>

      {/* Header Bar */}
      <div
        className="px-8 py-4 flex items-center justify-between"
        style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-subtle)" }}
      >
        <div className="flex items-center gap-5">
          {/* Traffic dots */}
          <div className="flex gap-1.5">
            {["bg-rose-500", "bg-amber-500", "bg-emerald-500"].map((c, i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full ${c} opacity-40`} />
            ))}
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <Terminal size={13} className="text-text-disabled" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">
              Gateway Node / Live
            </span>
          </div>
        </div>

        {/* Status pill */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/20">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse bg-emerald-500" />
          <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">
            Active
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 grid lg:grid-cols-12">

        {/* Left — Event Stream */}
        <div
          className="lg:col-span-7 p-8 md:p-10 border-r border-white/5"
        >
          <div className="mb-8 flex items-center justify-between">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">
              Gateway Stream
            </h4>
            <span className="text-[9px] font-bold font-mono text-text-disabled">
              API_ID: 64b2...f8a2
            </span>
          </div>

          <div className="space-y-3">
            {steps.map((s, index) => {
              const Icon = s.icon;
              const isActive = step === index;
              const isDone   = step > index;

              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl border transition-all duration-300"
                  style={{
                    background:   isActive ? "var(--bg-elevated)" : "transparent",
                    borderColor:  isActive ? "var(--border-default)" : "transparent",
                    opacity:      isActive ? 1 : isDone ? 0.38 : 0.14,
                    transform:    isActive ? "scale(1.015)" : "scale(1)"
                  }}
                >
                  {/* Icon box */}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: isActive ? "var(--bg-card)" : "var(--bg-elevated)",
                      color:      isActive ? s.color : "var(--text-disabled)",
                      border:     isActive ? "1px solid var(--border-subtle)" : "1px solid transparent",
                      boxShadow:  isActive ? `0 0 12px ${s.color}30` : "none"
                    }}
                  >
                    <Icon size={16} className={isActive ? "animate-pulse" : ""} />
                  </div>

                  {/* Text + progress */}
                  <div className="flex-1 min-w-0">
                    <span
                      className="text-[11px] font-black tracking-widest uppercase block"
                      style={{ color: isActive ? "var(--text-primary)" : "var(--text-disabled)" }}
                    >
                      {s.text}
                    </span>
                    {isActive && (
                      <div
                        className="h-0.5 w-full mt-2.5 rounded-full overflow-hidden bg-white/5"
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            background: "var(--gradient-brand)",
                            animation: "progress 1.2s ease-in-out infinite"
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Active right glow dot */}
                  {isActive && (
                    <div
                      className="w-1.5 h-1.5 rounded-full animate-pulse flex-shrink-0"
                      style={{
                        background: s.color,
                        boxShadow: `0 0 8px ${s.color}`
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — Metrics */}
        <div
          className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between bg-black/20"
        >
          <div className="space-y-10">

            {/* Requests Counter */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-text-muted">
                <Activity size={13} />
                <p className="text-[10px] font-black uppercase tracking-[0.3em]">Usage Meter</p>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-black tabular-nums tracking-tighter text-text-primary">
                  {requests.toLocaleString()}
                </span>
                <div className="w-2 h-2 rounded-full animate-ping bg-brand-cyan" />
              </div>
            </div>

            {/* Settlement */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-text-muted">
                <Zap size={13} />
                <p className="text-[10px] font-black uppercase tracking-[0.3em]">Earned Balance</p>
              </div>
              <span className="text-5xl font-black tabular-nums tracking-tighter block text-brand-cyan">
                ₹{(requests * 0.005).toFixed(2)}
              </span>
            </div>

            {/* Mini stat cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Latency", value: "8.4ms",  color: "var(--text-primary)"   },
                { label: "Accuracy", value: "100%",   color: "var(--color-success)"  }
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-white/5 border border-white/5"
                >
                  <p className="text-[9px] font-black uppercase tracking-widest mb-1.5 text-text-disabled">
                    {stat.label}
                  </p>
                  <p className="text-xl font-black" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Telemetry Log */}
          <div className="mt-8 pt-8 border-t border-white/5">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] mb-4 text-text-disabled">
              Live Gateway Logs
            </p>
            <div className="space-y-2">
              {logs.map((log, i) => (
                <div
                  key={i}
                  className="flex justify-between text-[10px] font-mono animate-in fade-in slide-in-from-bottom-1 duration-300"
                >
                  <span className="text-brand-cyan">{log.id.slice(0, 12)}...</span>
                  <span className="text-text-disabled/50">FORWARD_OK</span>
                  <span className="text-emerald-500">+{log.latency}ms</span>
                  <span className="text-text-disabled">{log.time}</span>
                </div>
              ))}
              {logs.length === 0 && (
                <p className="text-[10px] font-mono italic text-text-disabled">
                  Waiting for traffic...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0%   { width: 0%;    margin-left: 0;    }
          50%  { width: 60%;   margin-left: 20%;  }
          100% { width: 0%;    margin-left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default DemoPlayer;