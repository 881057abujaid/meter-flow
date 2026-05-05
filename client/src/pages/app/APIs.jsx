import { useState, useEffect } from "react";
import {
  getApis, createApi, generateKey, revokeKey, testGateway, deleteApi
} from "../../services/apiService";
import {
  Key, Plus, Copy, Eye, EyeOff, Trash2, Globe,
  Shield, Layers, ChevronRight, Zap, Trash
} from "lucide-react";
import toast from "react-hot-toast";

const APIs = () => {
  const [apis, setApis] = useState([]);
  const [name, setName] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [visibleKeys, setVisibleKeys] = useState({});

  const fetchApis = async () => {
    try {
      const data = await getApis();
      setApis(data);
    } catch {
      toast.error("Failed to load APIs");
    }
  };

  useEffect(() => { fetchApis(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name || !baseUrl) return toast.error("All fields are required");
    setLoading(true);
    try {
      await createApi({ name, baseUrl });
      toast.success("API Added Successfully");
      setName(""); setBaseUrl("");
      fetchApis();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create API");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteApi = async (id) => {
    if (!window.confirm("Are you sure you want to delete this API and all its keys?")) return;
    try {
      await deleteApi(id);
      toast.success("API Deleted Successfully");
      fetchApis();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete API");
    }
  };

  const handleGenerateKey = async (apiId) => {
    try {
      await generateKey(apiId);
      toast.success("API Key Created");
      fetchApis();
    } catch {
      toast.error("Failed to generate key");
    }
  };

  const handleRevokeKey = async (keyId) => {
    try {
      await revokeKey(keyId);
      toast.success("Key revoked successfully");
      fetchApis();
    } catch {
      toast.error("Failed to revoke key");
    }
  };

  const handleTestGateway = async (apiId, apiKey) => {
    try {
      const start = Date.now();
      const res = await testGateway(apiId, apiKey);
      const latency = Date.now() - start;
      toast.success(`Gateway Link: ${res.status} (${latency}ms)`);
    } catch (error) {
      toast.error(`Gateway Error: ${error.response?.status || 'Connection Timeout'}`);
    }
  };

  const toggleVisibility = (id) =>
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }));

  const copyKey = (key) => {
    navigator.clipboard.writeText(key);
    toast.success("Key copied to clipboard");
  };

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            Your <span className="text-gradient">APIs</span>
          </h1>
          <p className="text-sm sm:text-lg font-medium text-text-secondary">
            Add your APIs here and manage their keys.
          </p>
          <Layers className="absolute -top-12 -left-8 opacity-5 pointer-events-none text-brand-cyan" size={180} strokeWidth={0.5} />
        </div>


      </div>

      {/* Provisioning Console */}
      <div className="glass-card p-6 sm:p-10 md:p-12 relative overflow-hidden group">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
        
        <div className="max-w-5xl relative z-10">
          <div className="flex items-center gap-5 mb-8 sm:mb-10">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan shadow-inner">
              <Plus size={22} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">Add a New API</h3>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted mt-1">Connect your server to start tracking usage.</p>
            </div>
          </div>

          <form onSubmit={handleCreate} className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted ml-1">API Name</label>
              <input
                type="text"
                placeholder="e.g. My Website API"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted ml-1">Your API URL</label>
              <input
                type="url"
                placeholder="https://your-api.com"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="btn-premium px-10 py-4 shadow-lg shadow-brand-cyan/10 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save API"}
                <ChevronRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Active Infrastructure List */}
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-bold tracking-tight">Connected APIs</h3>
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-2xl glass-card !bg-white/5">
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_8px_rgba(0,242,254,0.5)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
              {apis.length} APIs Added
            </span>
          </div>
        </div>

        {apis.length === 0 ? (
          <div className="glass-card p-20 text-center !bg-white/[0.02] border-dashed border-white/10">
            <Globe size={48} className="mx-auto mb-6 text-text-disabled opacity-20" />
            <p className="font-medium text-text-muted italic">No APIs added yet.</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {apis.map((api) => (
              <div key={api._id} className="glass-card p-8 group transition-all duration-500 hover:shadow-2xl">
                
                {/* Header Information */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10 pb-8 border-b border-white/5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 flex items-center justify-center text-brand-cyan shadow-inner group-hover:scale-105 transition-transform">
                      <Globe size={24} className="animate-float" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-2xl font-black tracking-tight mb-2 truncate">{api.name}</h3>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-text-muted shrink-0">Target:</span>
                          <code className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-brand-blue truncate">
                            {api.baseUrl}
                          </code>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-brand-cyan shrink-0">Gateway:</span>
                          <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-brand-cyan/5 border border-brand-cyan/20 min-w-0">
                            <code className="text-[9px] sm:text-[10px] font-mono text-brand-cyan truncate">
                              {`${(import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace("/api", "")}/api/gateway/${api._id}/`}
                            </code>
                            <button 
                              onClick={() => copyKey(`${(import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace("/api", "")}/api/gateway/${api._id}/`)}
                              className="hover:text-white transition-colors shrink-0"
                            >
                              <Copy size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleGenerateKey(api._id)}
                      className="btn-premium !bg-white/5 !border-white/10 hover:!bg-white/10 !text-text-primary px-6 py-3 text-xs"
                    >
                      <Plus size={16} />
                      Create API Key
                    </button>
                    <button
                      onClick={() => handleDeleteApi(api._id)}
                      className="p-3 rounded-xl bg-rose-500/5 text-rose-500/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20"
                      title="Delete API"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Session Keys Matrix */}
                <div className="space-y-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted ml-1">Active Keys</p>

                  {api.keys?.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-white/[0.02] border border-dashed border-white/10 text-center">
                      <p className="text-sm italic text-text-muted">No API keys created for this service.</p>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {api.keys?.map((key) => (
                        <div key={key._id} className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-brand-blue/20 transition-all group/key">
                          <div className="flex items-center gap-5 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-brand-indigo/10 border border-brand-indigo/20 flex items-center justify-center text-brand-indigo shadow-inner">
                              <Key size={18} />
                            </div>
                            <div className="min-w-0">
                              <span className="text-sm font-mono block truncate text-text-secondary group-hover/key:text-text-primary transition-colors">
                                {visibleKeys[key._id] ? key.key : "•••••••• •••••••• " + key.key.slice(-12)}
                              </span>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
                                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-text-disabled">Active</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                              <button
                                onClick={() => toggleVisibility(key._id)}
                                className="p-2.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/5 transition-all"
                                title="Show/Hide Key"
                              >
                                {visibleKeys[key._id] ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                              <button
                                onClick={() => copyKey(key.key)}
                                className="p-2.5 rounded-lg text-text-muted hover:text-brand-cyan hover:bg-brand-cyan/10 transition-all"
                                title="Copy"
                              >
                                <Copy size={16} />
                              </button>
                              <button
                                onClick={() => handleTestGateway(api._id, key.key)}
                                className="p-2.5 rounded-lg text-brand-blue hover:text-brand-cyan hover:bg-brand-blue/10 transition-all"
                                title="Test Connection"
                              >
                                <Zap size={16} />
                              </button>
                            </div>

                            <button
                              onClick={() => handleRevokeKey(key._id)}
                              className="p-3 rounded-xl bg-rose-500/5 text-rose-500/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20"
                              title="Delete Key"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Usage Quick Guide */}
                <div className="mt-10 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield size={14} className="text-brand-cyan" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Gateway Implementation Guide</span>
                  </div>
                  <div className="space-y-4">
                    <p className="text-xs text-text-secondary leading-relaxed">
                      To track your API traffic, redirect your requests through our high-speed gateway. 
                      Ensure you include the <span className="text-brand-cyan">x-api-key</span> in your headers.
                    </p>
                    <div className="relative group/code">
                      <pre className="text-[10px] font-mono p-4 rounded-xl bg-black/40 border border-white/5 text-text-secondary overflow-x-auto">
                        {`curl -X GET "${(import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace("/api", "")}/api/gateway/${api._id}/your-endpoint" \\
  -H "x-api-key: YOUR_API_KEY"`}
                      </pre>
                      <button 
                        onClick={() => copyKey(`curl -X GET "${(import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace("/api", "")}/api/gateway/${api._id}/your-endpoint" -H "x-api-key: YOUR_API_KEY"`)}
                        className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 border border-white/10 opacity-0 group-hover/code:opacity-100 transition-all text-text-muted hover:text-brand-cyan"
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default APIs;