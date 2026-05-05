import { useState, useEffect } from "react";
import {
  getBillingSummary, createOrder, verifyPayment
} from "../../services/billingService";
import {
  CreditCard, Activity, IndianRupee, Rocket, ShieldCheck,
  Zap, ChevronRight, History, Lock, Download, Wallet, ArrowUpRight
} from "lucide-react";
import toast from "react-hot-toast";

const Billing = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payLoading, setPayLoading] = useState(false);

  const now = new Date();
  const currentYear = now.getFullYear();
  const quarter = Math.ceil((now.getMonth() + 1) / 3);
  const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const nextMonth = nextMonthDate.toLocaleString('default', { month: 'short' });
  const invoiceLabel = `MF-${currentYear}-Q${quarter} • ${nextMonth} 01`;

  const fetchBilling = async () => {
    try {
      const res = await getBillingSummary();
      setData(res);
    } catch {
      toast.error("Failed to load billing data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBilling(); }, []);

  const handleUpgrade = async () => {
    setPayLoading(true);
    try {
      const order = await createOrder("pro");
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        handler: async (response) => {
          try {
            await verifyPayment({ ...response, plan: "pro" });
            toast.success("Identity upgraded to Pro Plan");
            fetchBilling();
          } catch {
            toast.error("Payment verification timeout");
          }
        }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      toast.error("Payment initialization failed");
    } finally {
      setPayLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-10 animate-pulse">
        <div className="h-10 w-48 bg-white/5 rounded-xl" />
        <div className="h-48 w-full bg-white/5 rounded-2xl" />
        <div className="grid grid-cols-3 gap-6">
          <div className="h-40 bg-white/5 rounded-2xl" />
          <div className="h-40 bg-white/5 rounded-2xl" />
          <div className="h-40 bg-white/5 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">

      {/* Hero Header */}
      <div className="relative">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
          Payments & <span className="text-gradient">Billing</span>
        </h1>
        <p className="text-sm sm:text-lg font-medium text-text-secondary">
          Manage your plan and see how much you've earned.
        </p>
        <Layers className="absolute -top-12 -left-8 opacity-5 pointer-events-none text-brand-cyan" size={180} strokeWidth={0.5} />
      </div>

      {/* Subscription Console */}
      <div className="glass-card p-6 sm:p-10 md:p-12 relative overflow-hidden group">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 relative z-10">
          <div className="flex items-center gap-6 sm:gap-8">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl flex items-center justify-center bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan shadow-inner group-hover:scale-105 transition-transform shrink-0">
              <Wallet size={32} className="sm:size-[36px]" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted mb-2">Your Plan</p>
              <div className="flex items-center gap-4 flex-wrap">
                <h3 className="text-2xl sm:text-4xl font-black tracking-tight capitalize text-text-primary truncate">{data?.plan}</h3>
                <div className={`px-2.5 py-1 rounded-full text-[7px] sm:text-[8px] font-black tracking-[0.2em] border ${data?.plan === 'pro' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-white/5 text-text-muted border-white/10'}`}>
                  {data?.plan === 'pro' ? 'PRO' : 'FREE'}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:items-end gap-6">
            <div className="px-5 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md w-fit">
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted mb-2 text-left lg:text-right">Next Payment</p>
              <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-text-primary">
                <CreditCard size={14} className="text-brand-cyan" />
                {invoiceLabel}
              </div>
            </div>

            {data?.plan === 'free' && (
              <button
                onClick={handleUpgrade}
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-cyan hover:text-brand-blue transition-all w-fit"
              >
                Upgrade Plan
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Resource Consumption Matrix */}
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { label: "Total Requests", value: data?.totalRequests.toLocaleString(), icon: Activity, color: "text-brand-cyan", sub: "All time API calls" },
          { label: "Extra Requests", value: data?.billableRequests.toLocaleString(), icon: Zap, color: "text-brand-blue", sub: "Requests above your free limit" },
          { label: "Total Due", value: `₹${data?.amountDue}`, icon: IndianRupee, color: "text-emerald-400", sub: "Amount to be paid" }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-8 group relative overflow-hidden transition-all duration-500 hover:-translate-y-1">
            <div className={`absolute -right-6 -top-6 w-20 h-20 rounded-full blur-[40px] opacity-10 bg-current transition-opacity group-hover:opacity-20 ${stat.color}`} />
            
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${stat.color} shadow-inner`}>
                <stat.icon size={20} />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted mb-1">{stat.label}</p>
                <p className="text-[9px] font-medium text-text-disabled">{stat.sub}</p>
              </div>
            </div>

            <h3 className="text-3xl font-black tracking-tight mb-6 text-text-primary">{stat.value}</h3>

            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-2">
              <div className="h-full w-2/3 bg-gradient-to-r from-brand-cyan to-brand-blue opacity-40 shadow-[0_0_10px_rgba(0,242,254,0.3)]" />
            </div>
          </div>
        ))}
      </div>

      {/* Upgrade Call to Action */}
      {data?.plan === "free" && (
        <div className="glass-card p-16 md:p-24 text-center group relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-cyan/5 blur-[100px] rounded-full group-hover:bg-brand-cyan/10 transition-colors" />
          
          <div className="w-20 h-20 rounded-3xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan flex items-center justify-center mx-auto mb-10 shadow-inner group-hover:scale-110 transition-transform duration-700">
            <Rocket size={38} className="animate-float" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tighter">
            Elevate to <br />
            <span className="text-gradient">Pro Plan</span>
          </h2>

          <p className="mb-10 sm:mb-14 max-w-2xl mx-auto leading-relaxed text-base sm:text-lg font-medium text-text-secondary">
            Get faster tracking, unlimited servers, and priority support for your infrastructure.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button
              onClick={handleUpgrade}
              disabled={payLoading}
              className="btn-premium px-12 py-5 text-sm shadow-xl shadow-brand-cyan/20 w-full sm:w-auto"
            >
              {payLoading ? "Processing..." : "Get Pro Now"}
            </button>


          </div>
        </div>
      )}

      {/* Payment Registry */}
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-bold tracking-tight flex items-center gap-4">
            <History size={22} className="text-text-disabled" />
            Recent Payments
          </h3>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  {["Payment ID", "Status", "Amount", "Date", "Receipt"].map((h, i) => (
                    <th key={h} className={`px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted ${i === 4 ? "text-right" : ""}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data?.paymentHistory?.length > 0 ? (
                  data.paymentHistory.map((txn, i) => (
                    <tr key={txn._id || i} className="group/row hover:bg-white/[0.02] transition-colors">
                      <td className="px-8 py-8 font-mono text-xs text-text-secondary group-hover/row:text-text-primary transition-colors">
                        {txn.paymentId || `MF-TXN-${txn._id?.slice(-8).toUpperCase()}`}
                      </td>
                      <td className="px-8 py-8">
                        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-black uppercase tracking-widest">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                          Paid
                        </div>
                      </td>
                      <td className="px-8 py-8 text-xl font-black tracking-tight text-text-primary">
                        ₹{txn.amount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-8 py-8 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
                        {new Date(txn.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' • ')}
                      </td>
                      <td className="px-8 py-8 text-right">
                        <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-text-muted hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all">
                          <Download size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-8 py-20 text-center text-text-muted italic">
                      No payments found yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Billing;