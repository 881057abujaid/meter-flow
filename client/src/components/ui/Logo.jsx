const Logo = () => {
  return (
    <div className="flex items-center gap-3.5 group cursor-pointer select-none">

      {/* Logo Icon Frame */}
      <div className="relative">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center relative z-10 overflow-hidden transition-all duration-300"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-default)"
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-strong)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border-default)"}
        >
          <img
            src="/logo.png"
            alt="MeterFlow Logo"
            className="w-15 h-15 object-contain transition-transform duration-500 ease-out scale-250"
          />
        </div>

        {/* Ambient glow on hover */}
        <div
          className="absolute inset-0 rounded-full scale-150 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
          style={{ background: "rgba(0,212,255,0.15)" }}
        />
      </div>

      {/* Typography */}
      <div className="flex flex-col justify-center">
        <span
          className="text-lg font-black tracking-tighter leading-none text-gradient"
        >
          MeterFlow
        </span>
        <span
          className="text-[9px] font-black uppercase tracking-[0.3em] mt-1 transition-colors duration-300 group-hover:text-[var(--brand-cyan)]"
          style={{ color: "var(--text-disabled)" }}
        >
          API Metering
        </span>
      </div>

    </div>
  );
};

export default Logo;