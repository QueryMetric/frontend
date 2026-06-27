import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Database,
  Cpu,
  Activity,
  Server,
  ArrowRight,
  CheckCircle,
  ShieldAlert,
  Code,
  Gauge,
  Zap,
  Clock,
  Network,
  HardDrive,
  Layers,
  GitBranch,
  Cloud,
  Lock,
  Eye,
  BarChart,
  AlertTriangle,
  Users,
  Hash,
  FileCode,
  Container,
  Boxes,
  Workflow,
  Cpu as CpuIcon,
  MemoryStick,
  Thermometer,
  Shield,
  FileCheck,
  GitMerge,
  Rocket,
  RefreshCw,
  TrendingUp,
  DollarSign,
} from 'lucide-react';

export default function QueryMetricShowcase() {
  const [activeStep, setActiveStep] = useState(1);
  const [logIndex, setLogIndex] = useState(0);

  // Simulated real-time metrics
  const metrics = {
    queryLatency: 42,
    throughput: 156,
    cacheHitRate: 94.7,
    activeConnections: 18,
    successRate: 99.97,
    memoryUsage: 62,
  };

  // Benchmark data
  const benchmark = {
    p50: 12,
    p95: 42,
    p99: 89,
    throughput: 156,
    concurrency: 250,
    runs: [
      { date: '2026-06-26 10:00', qps: 142, avgLatency: 38 },
      { date: '2026-06-26 11:00', qps: 156, avgLatency: 42 },
      { date: '2026-06-26 12:00', qps: 168, avgLatency: 35 },
      { date: '2026-06-26 13:00', qps: 150, avgLatency: 40 },
      { date: '2026-06-26 14:00', qps: 162, avgLatency: 37 },
    ],
  };

  // Resource utilization
  const resources = {
    cpu: 45,
    memory: 62,
    disk: 28,
    network: 34,
  };

  // Alert rules
  const alertRules = [
    { name: 'High Latency (p95 > 100ms)', status: 'OK', threshold: '100ms', current: '42ms' },
    { name: 'Error Rate > 1%', status: 'OK', threshold: '1%', current: '0.03%' },
    { name: 'Memory Usage > 85%', status: 'OK', threshold: '85%', current: '62%' },
    { name: 'Replica Count < 3', status: 'WARN', threshold: '3', current: '6' },
  ];

  // Simulated logs that rotate
  const logLines = [
    'Initializing compiling thread on NVIDIA A10/A100 class topologies...',
    'Optimizing tensor processing clusters over AWS EC2 G5/P3 targets.',
    'Scanning relational structures, indices, foreign configurations natively...',
    'Cache hit ratio: 94.7% — 1,247 queries served from L2 cache.',
    'Auto-scaling triggered: +2 replicas (current: 6).',
    'Prometheus metrics exported: 247 unique time series.',
    'Istio service mesh: 99.98% request success rate.',
    'JWT validation: 18 active sessions.',
  ];

  // Rotate logs every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % logLines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 mt-24">
          <p className="font-mono text-xs text-[#2ee5b5] uppercase tracking-[0.25em] mb-3">
            Procedural Architecture & Pipeline Status
          </p>
          <h1 className="text-3xl md:text-5xl font-light text-white tracking-tight leading-tight">
            The Flow of <span className="text-[#2ee5b5] font-medium">Query Intelligence</span>
          </h1>
          <p className="text-sm text-[#76938f] mt-4 leading-relaxed font-mono">
            How our semantic compiler maps query models to secure local query executions in three deep pipeline phases.
          </p>
        </div>

        {/* Live Metrics Dashboard */}
        <section className="mb-10">
          <h2 className="text-[10px] font-mono uppercase tracking-wider text-[#2ee5b5]/70 mb-3 flex items-center gap-2">
            <Activity size={12} className="text-[#2ee5b5]" /> Live System Metrics
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <Clock size={12} className="text-[#2ee5b5]/70" />
                <span className="text-[9px] font-mono text-[#486360]">Latency</span>
              </div>
              <span className="text-lg font-mono font-bold text-white">{metrics.queryLatency}</span>
              <span className="text-xs text-[#2ee5b5]/60 ml-1">ms</span>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <Zap size={12} className="text-[#2ee5b5]/70" />
                <span className="text-[9px] font-mono text-[#486360]">Throughput</span>
              </div>
              <span className="text-lg font-mono font-bold text-white">{metrics.throughput}</span>
              <span className="text-xs text-[#2ee5b5]/60 ml-1">q/s</span>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <HardDrive size={12} className="text-[#2ee5b5]/70" />
                <span className="text-[9px] font-mono text-[#486360]">Cache Hit</span>
              </div>
              <span className="text-lg font-mono font-bold text-white">{metrics.cacheHitRate}%</span>
              <div className="w-full bg-[#0b2d28] h-1 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-[#2ee5b5] rounded-full" style={{ width: `${metrics.cacheHitRate}%` }} />
              </div>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <Users size={12} className="text-[#2ee5b5]/70" />
                <span className="text-[9px] font-mono text-[#486360]">Connections</span>
              </div>
              <span className="text-lg font-mono font-bold text-white">{metrics.activeConnections}</span>
              <span className="text-xs text-[#2ee5b5]/60 ml-1">active</span>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <CheckCircle size={12} className="text-emerald-400" />
                <span className="text-[9px] font-mono text-[#486360]">Success Rate</span>
              </div>
              <span className="text-lg font-mono font-bold text-emerald-400">{metrics.successRate}%</span>
              <div className="text-[9px] font-mono text-[#486360]">24h avg</div>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <MemoryStick size={12} className="text-[#2ee5b5]/70" />
                <span className="text-[9px] font-mono text-[#486360]">Memory</span>
              </div>
              <span className="text-lg font-mono font-bold text-white">{metrics.memoryUsage}%</span>
              <div className="w-full bg-[#0b2d28] h-1 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-[#2ee5b5] rounded-full" style={{ width: `${metrics.memoryUsage}%` }} />
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Technical Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left Side: Pipeline Step Sequencer (enhanced) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Step 1 */}
            <div
              onClick={() => setActiveStep(1)}
              className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer text-left ${activeStep === 1
                ? 'bg-[#062420] border-[#2ee5b5]/50 shadow-[0_0_30px_rgba(46,229,181,0.08)] scale-[1.02]'
                : 'bg-[#041715] border-[#0b2d28] opacity-60 hover:opacity-90 hover:border-[#0d473f]'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#2ee5b5]">
                  01 // METADATA SCANNING
                  {activeStep === 1 && <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-[#2ee5b5] animate-pulse" />}
                </span>
                <Database size={14} className={activeStep === 1 ? 'text-[#2ee5b5]' : 'text-[#486360]'} />
              </div>
              <h3 className="text-base font-medium text-white mb-2">Connect & Index</h3>
              <p className="text-xs text-[#76938f] leading-relaxed">
                Securely link your database layers. QueryMetric maps schema structures, column types, and relational rules with 0% persistent storage of raw cell rows.
              </p>
              {activeStep === 1 && (
                <div className="mt-3 pt-3 border-t border-[#0d473f]/50">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-[#486360]">
                    <span className="flex items-center gap-1"><CheckCircle size={10} className="text-emerald-400" /> Schema: 47 tables</span>
                    <span className="flex items-center gap-1"><CheckCircle size={10} className="text-emerald-400" /> Indices: 128</span>
                    <span className="flex items-center gap-1"><Activity size={10} className="text-[#2ee5b5]" /> Scanning...</span>
                  </div>
                  <div className="w-full bg-[#0b2d28] h-1 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#2ee5b5] to-emerald-400 rounded-full w-[72%] animate-pulse" />
                  </div>
                </div>
              )}
            </div>

            {/* Step 2 */}
            <div
              onClick={() => setActiveStep(2)}
              className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer text-left ${activeStep === 2
                ? 'bg-[#062420] border-[#2ee5b5]/50 shadow-[0_0_30px_rgba(46,229,181,0.08)] scale-[1.02]'
                : 'bg-[#041715] border-[#0b2d28] opacity-60 hover:opacity-90 hover:border-[#0d473f]'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#2ee5b5]">
                  02 // AI QUERY COMPILATION
                  {activeStep === 2 && <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-[#2ee5b5] animate-pulse" />}
                </span>
                <Cpu size={14} className={activeStep === 2 ? 'text-[#2ee5b5]' : 'text-[#486360]'} />
              </div>
              <h3 className="text-base font-medium text-white mb-2">Translate & Optimize</h3>
              <p className="text-xs text-[#76938f] leading-relaxed">
                Processes complex natural language inputs into optimized recursive Common Table Expressions (CTEs) in standard ANSI SQL via high-performance inference.
              </p>
              {activeStep === 2 && (
                <div className="mt-3 pt-3 border-t border-[#0d473f]/50">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-[#486360]">
                    <span className="flex items-center gap-1"><CpuIcon size={10} className="text-[#2ee5b5]" /> Triton: v24.02</span>
                    <span className="flex items-center gap-1"><Activity size={10} className="text-[#2ee5b5]" /> 12.4 ms avg</span>
                  </div>
                  <div className="mt-1 text-[10px] font-mono text-[#2ee5b5]/60 bg-[#020d0c] px-2 py-1 rounded border border-[#0b2d28]">
                    SELECT * FROM customers WHERE active = TRUE
                    <span className="text-[#486360] ml-2">→ optimized CTE</span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 3 */}
            <div
              onClick={() => setActiveStep(3)}
              className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer text-left ${activeStep === 3
                ? 'bg-[#062420] border-[#2ee5b5]/50 shadow-[0_0_30px_rgba(46,229,181,0.08)] scale-[1.02]'
                : 'bg-[#041715] border-[#0b2d28] opacity-60 hover:opacity-90 hover:border-[#0d473f]'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#2ee5b5]">
                  03 // INTERACTIVE OUTPUTS
                  {activeStep === 3 && <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-[#2ee5b5] animate-pulse" />}
                </span>
                <Activity size={14} className={activeStep === 3 ? 'text-[#2ee5b5]' : 'text-[#486360]'} />
              </div>
              <h3 className="text-base font-medium text-white mb-2">Visualize & Alert</h3>
              <p className="text-xs text-[#76938f] leading-relaxed">
                Transforms compiled queries into unified charts with built-in outlier and anomaly detection running natively over live datasets.
              </p>
              {activeStep === 3 && (
                <div className="mt-3 pt-3 border-t border-[#0d473f]/50">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-[#486360]">
                    <span className="flex items-center gap-1"><BarChart size={10} className="text-[#2ee5b5]" /> 12 visualizations</span>
                    <span className="flex items-center gap-1"><AlertTriangle size={10} className="text-amber-400" /> 3 anomalies</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/20">WebSocket: Active</span>
                    <span className="bg-amber-500/10 text-amber-400 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-500/20">Alert: 2 triggered</span>
                  </div>
                </div>
              )}
            </div>

            {/* Architecture Tree (new) */}
            <div className="bg-[#041715] border border-[#0b2d28] rounded-xl p-4">
              <h4 className="text-[10px] font-mono uppercase text-[#486360] tracking-wider mb-2 flex items-center gap-2">
                <Layers size={12} className="text-[#2ee5b5]" /> Full Stack Architecture
              </h4>
              <div className="space-y-1.5 text-[10px] font-mono">
                <div className="flex items-center gap-2 text-[#76938f]">
                  <span className="text-[#2ee5b5]">├──</span> Frontend: React 18.3.0 / TSX
                </div>
                <div className="flex items-center gap-2 text-[#76938f]">
                  <span className="text-[#2ee5b5]">├──</span> Backend: Node.js 20.11 + FastAPI 0.110
                </div>
                <div className="flex items-center gap-2 text-[#76938f]">
                  <span className="text-[#2ee5b5]">├──</span> Inference: NVIDIA Triton 24.02 (TensorRT)
                </div>
                <div className="flex items-center gap-2 text-[#76938f]">
                  <span className="text-[#2ee5b5]">├──</span> DB: PostgreSQL 16.2 (RDS) + Redis 7.2
                </div>
                <div className="flex items-center gap-2 text-[#76938f]">
                  <span className="text-[#2ee5b5]">└──</span> Orchestration: Kubernetes 1.29 / Istio 1.22
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Terminal (enhanced) */}
          <div className="lg:col-span-7 bg-[#041715] border border-[#0b2d28] rounded-xl overflow-hidden shadow-2xl">
            {/* Terminal Header */}
            <div className="border-b border-[#0b2d28] bg-[#020d0c] px-4 py-3 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-900/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-900/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2ee5b5]/20" />
                <span className="text-[#486360] ml-2">Active Pipeline Node: Phase_0{activeStep}</span>
                <span className="ml-3 text-[10px] text-[#2ee5b5]/50 bg-[#062420] px-2 py-0.5 rounded border border-[#0d473f]">
                  PID: 8442
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] bg-[#062420] border border-[#0d473f] text-[#2ee5b5] px-2 py-0.5 rounded tracking-widest">
                  LIVE STATE SYNC
                </span>
                <span className="text-[9px] text-[#486360]">v3.1.8</span>
              </div>
            </div>

            {/* Terminal Screen Body */}
            <div className="p-6 font-mono text-xs space-y-5">
              {/* Context Render Target based on Selected Step */}
              <div>
                <span className="text-[#486360] block uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2">
                  <Database size={12} /> // DATABASE CONNECTION URI
                </span>
                <div className="bg-[#020d0c] border border-[#0b2d28] p-3 rounded text-[#2ee5b5] flex items-center justify-between">
                  <span>postgresql://production_customer_data_prod</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-emerald-400/70">SSL: Active</span>
                    <Terminal size={14} className="text-[#486360]" />
                  </div>
                </div>
              </div>

              {/* Query Registry Table */}
              <div>
                <span className="text-[#486360] block uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2">
                  <Hash size={12} /> // QUERY REGISTRY (ACTIVE)
                </span>
                <div className="bg-[#020d0c] border border-[#0b2d28] rounded overflow-hidden">
                  <table className="w-full text-[10px]">
                    <thead className="bg-[#062420] border-b border-[#0b2d28]">
                      <tr className="text-[#486360] text-left">
                        <th className="px-3 py-2 font-mono">ID</th>
                        <th className="px-3 py-2 font-mono">Query</th>
                        <th className="px-3 py-2 font-mono text-right">Latency</th>
                        <th className="px-3 py-2 font-mono text-right">Freq</th>
                        <th className="px-3 py-2 font-mono">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: 'Q-001', query: 'SELECT * FROM customers', latency: 12, frequency: 1432, status: 'Optimized' },
                        { id: 'Q-002', query: 'JOIN orders + products', latency: 34, frequency: 876, status: 'Optimized' },
                        { id: 'Q-003', query: 'Nested CTE: analytics', latency: 89, frequency: 234, status: 'Indexing' },
                        { id: 'Q-004', query: 'Window function: ranking', latency: 56, frequency: 412, status: 'Optimized' },
                      ].map((q) => (
                        <tr key={q.id} className="border-b border-[#0b2d28] last:border-0 hover:bg-[#062420]/30 transition-colors">
                          <td className="px-3 py-2 font-mono text-[#2ee5b5]/70">{q.id}</td>
                          <td className="px-3 py-2 text-[#ccd7d5] font-mono text-[9px]">{q.query}</td>
                          <td className="px-3 py-2 text-right text-[#ccd7d5]">{q.latency} ms</td>
                          <td className="px-3 py-2 text-right text-[#76938f]">{q.frequency}</td>
                          <td className="px-3 py-2">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-mono ${q.status === 'Optimized'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                              {q.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Stack Framework Blueprint Grid */}
              <div>
                <span className="text-[#486360] block uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2">
                  <Boxes size={12} /> // HARDWARE & INFERENCE COMPILER MATRIX
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="bg-[#062420] border border-[#0d473f] p-3 rounded">
                    <span className="block text-[9px] text-[#486360]">ARCHITECTURE</span>
                    <span className="text-white text-xs font-semibold block mt-0.5">React / TSX</span>
                    <span className="text-[8px] text-[#486360]">v18.3.0</span>
                  </div>
                  <div className="bg-[#062420] border border-[#0d473f] p-3 rounded">
                    <span className="block text-[9px] text-[#486360]">STYLING</span>
                    <span className="text-white text-xs font-semibold block mt-0.5">Tailwind CSS</span>
                    <span className="text-[8px] text-[#486360]">v3.4.1</span>
                  </div>
                  <div className="bg-[#062420] border border-[#0d473f] p-3 rounded">
                    <span className="block text-[9px] text-[#486360]">INFERENCE</span>
                    <span className="text-[#2ee5b5] text-xs font-semibold block mt-0.5">Triton</span>
                    <span className="text-[8px] text-[#486360]">v24.02</span>
                  </div>
                  <div className="bg-[#062420] border border-[#0d473f] p-3 rounded">
                    <span className="block text-[9px] text-[#486360]">ORCHESTRATION</span>
                    <span className="text-white text-xs font-semibold block mt-0.5">K8s / Istio</span>
                    <span className="text-[8px] text-[#486360]">v1.29 / v1.22</span>
                  </div>
                </div>
              </div>

              {/* API Endpoints */}
              <div>
                <span className="text-[#486360] block uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2">
                  <Network size={12} /> // API ENDPOINTS
                </span>
                <div className="bg-[#020d0c] border border-[#0b2d28] rounded p-3 space-y-1.5">
                  {[
                    { method: 'POST', path: '/v1/query/compile', desc: 'Compile natural language to SQL' },
                    { method: 'POST', path: '/v1/query/execute', desc: 'Execute compiled query against DB' },
                    { method: 'GET', path: '/v1/schema/inspect', desc: 'Inspect database schema' },
                    { method: 'GET', path: '/v1/metrics/prometheus', desc: 'Prometheus metrics endpoint' },
                  ].map((endpoint, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-[10px] border-b border-[#0b2d28] last:border-0 pb-1.5 last:pb-0">
                      <span className={`font-mono font-bold px-1.5 py-0.5 rounded text-[8px] ${endpoint.method === 'GET'
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : 'bg-green-500/20 text-green-400 border border-green-500/30'
                        }`}>{endpoint.method}</span>
                      <span className="font-mono text-[#ccd7d5]">{endpoint.path}</span>
                      <span className="text-[#486360] ml-auto">{endpoint.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Log Lines (animated) */}
              <div>
                <span className="text-[#486360] block uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2">
                  <Terminal size={12} /> // PLATFORM COMPILATION ACTION LOGS <span className="text-[#2ee5b5] text-[8px] animate-pulse">● LIVE</span>
                </span>
                <div className="bg-[#020d0c] border border-[#0b2d28] p-4 rounded space-y-2 text-[#76938f] text-[11px] leading-relaxed min-h-[120px]">
                  <div className="flex items-start space-x-2 transition-all duration-500">
                    <span className="text-[#2ee5b5]">&gt;</span>
                    <span className="text-[#ccd7d5]">{logLines[logIndex]}</span>
                  </div>
                  <div className="flex items-start space-x-2 opacity-60">
                    <span className="text-[#2ee5b5]">&gt;</span>
                    <span>{logLines[(logIndex + 1) % logLines.length]}</span>
                  </div>
                  <div className="flex items-start space-x-2 opacity-40">
                    <span className="text-[#2ee5b5]">&gt;</span>
                    <span>{logLines[(logIndex + 2) % logLines.length]}</span>
                  </div>

                  <div className="pt-2 border-t border-[#0b2d28] mt-2 flex items-center justify-between text-[10px]">
                    <div className="flex items-center space-x-3 text-[#2ee5b5]">
                      <CheckCircle size={12} />
                      <span>42 Tables mapped — 148 relationship indices</span>
                    </div>
                    <span className="text-[#486360] text-[9px]">last updated: {new Date().toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>

              {/* Deployment Topology */}
              <div>
                <span className="text-[#486360] block uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2">
                  <Cloud size={12} /> // DEPLOYMENT TOPOLOGY
                </span>
                <div className="grid grid-cols-3 gap-2 text-[10px]">
                  <div className="bg-[#062420] border border-[#0d473f] p-2 rounded text-center">
                    <span className="block text-[#486360] text-[8px] uppercase">Replicas</span>
                    <span className="text-white font-mono font-bold">6</span>
                    <span className="text-[8px] text-[#486360] block">(auto-scaled)</span>
                  </div>
                  <div className="bg-[#062420] border border-[#0d473f] p-2 rounded text-center">
                    <span className="block text-[#486360] text-[8px] uppercase">CPU Request</span>
                    <span className="text-white font-mono font-bold">8</span>
                    <span className="text-[8px] text-[#486360] block">cores / pod</span>
                  </div>
                  <div className="bg-[#062420] border border-[#0d473f] p-2 rounded text-center">
                    <span className="block text-[#486360] text-[8px] uppercase">Memory Limit</span>
                    <span className="text-white font-mono font-bold">32</span>
                    <span className="text-[8px] text-[#486360] block">GiB / pod</span>
                  </div>
                </div>
              </div>

              {/* Security & Compliance (new) */}
              <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#486360] border-t border-[#0b2d28] pt-3 mt-1">
                <ShieldAlert size={12} className="text-[#2ee5b5]" />
                <span className="flex items-center gap-1"><Lock size={10} /> mTLS / OAuth2 (JWT)</span>
                <span className="flex items-center gap-1"><Eye size={10} /> SOC2 Type II</span>
                <span className="flex items-center gap-1"><CheckCircle size={10} className="text-emerald-400" /> GDPR Compliant</span>
                <span className="text-[8px] text-[#2ee5b5]/50 ml-auto">Zero customer data persists</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========== NEW SECTIONS ========== */}

        {/* 1. Benchmark & Performance Testing */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp size={16} className="text-[#2ee5b5]" />
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#2ee5b5]/80">Benchmark & Performance Testing</h2>
            <span className="text-[9px] text-[#486360] bg-[#062420] px-2 py-0.5 rounded border border-[#0d473f]">last run: 2026-06-26 14:00</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Percentile cards */}
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4 backdrop-blur-sm">
              <span className="text-[9px] font-mono text-[#486360] uppercase">p50 Latency</span>
              <div className="text-2xl font-mono font-bold text-white mt-1">{benchmark.p50} <span className="text-xs text-[#2ee5b5]/60">ms</span></div>
              <div className="text-[8px] text-[#486360] mt-0.5">median</div>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4 backdrop-blur-sm">
              <span className="text-[9px] font-mono text-[#486360] uppercase">p95 Latency</span>
              <div className="text-2xl font-mono font-bold text-white mt-1">{benchmark.p95} <span className="text-xs text-[#2ee5b5]/60">ms</span></div>
              <div className="text-[8px] text-[#486360] mt-0.5">95th percentile</div>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4 backdrop-blur-sm">
              <span className="text-[9px] font-mono text-[#486360] uppercase">p99 Latency</span>
              <div className="text-2xl font-mono font-bold text-white mt-1">{benchmark.p99} <span className="text-xs text-[#2ee5b5]/60">ms</span></div>
              <div className="text-[8px] text-[#486360] mt-0.5">99th percentile</div>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4 backdrop-blur-sm">
              <span className="text-[9px] font-mono text-[#486360] uppercase">Throughput (max)</span>
              <div className="text-2xl font-mono font-bold text-white mt-1">{benchmark.throughput} <span className="text-xs text-[#2ee5b5]/60">q/s</span></div>
              <div className="text-[8px] text-[#486360] mt-0.5">@ {benchmark.concurrency} concurrent users</div>
            </div>
          </div>

          {/* Historical trend mini chart (simulated with bar) */}
          <div className="mt-4 bg-[#041715] border border-[#0b2d28] rounded-lg p-4">
            <span className="text-[9px] font-mono text-[#486360] uppercase block mb-3">Recent Runs (QPS)</span>
            <div className="flex items-end gap-4 h-16">
              {benchmark.runs.map((run, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-[#2ee5b5]/20 hover:bg-[#2ee5b5]/40 transition-colors rounded-t"
                    style={{ height: `${(run.qps / 200) * 100}%`, minHeight: '8px' }}
                  />
                  <span className="text-[7px] font-mono text-[#486360] mt-1">{run.date.split(' ')[1]}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[8px] font-mono text-[#486360] mt-2">
              <span>QPS: {benchmark.runs[benchmark.runs.length - 1].qps}</span>
              <span>Avg Latency: {benchmark.runs[benchmark.runs.length - 1].avgLatency} ms</span>
            </div>
          </div>
        </section>

        {/* 2. Security & Compliance */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={16} className="text-[#2ee5b5]" />
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#2ee5b5]/80">Security & Compliance</h2>
            <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">All standards met</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4">
              <Lock size={14} className="text-[#2ee5b5] mb-2" />
              <h4 className="text-xs font-bold text-white">Encryption</h4>
              <ul className="text-[10px] text-[#76938f] space-y-1 mt-2 font-mono">
                <li>• TLS 1.3 (in-transit)</li>
                <li>• AES-256-GCM (at-rest)</li>
                <li>• KMS: AWS KMS / HashiCorp Vault</li>
              </ul>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4">
              <Users size={14} className="text-[#2ee5b5] mb-2" />
              <h4 className="text-xs font-bold text-white">Access Control</h4>
              <ul className="text-[10px] text-[#76938f] space-y-1 mt-2 font-mono">
                <li>• OAuth2 / JWT with SSO</li>
                <li>• RBAC (admin, analyst, read-only)</li>
                <li>• MFA enforced for all users</li>
              </ul>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4">
              <Eye size={14} className="text-[#2ee5b5] mb-2" />
              <h4 className="text-xs font-bold text-white">Audit & Logging</h4>
              <ul className="text-[10px] text-[#76938f] space-y-1 mt-2 font-mono">
                <li>• Centralized audit trail</li>
                <li>• 90-day retention (hot storage)</li>
                <li>• Immutable logs (AWS S3 Object Lock)</li>
              </ul>
            </div>
            <div className="bg-[#062420]/50 border border-[#0d473f] rounded-lg p-4">
              <FileCheck size={14} className="text-[#2ee5b5] mb-2" />
              <h4 className="text-xs font-bold text-white">Compliance Badges</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-[#0b2d28] text-[9px] font-mono px-2 py-0.5 rounded border border-[#0d473f]">SOC2 Type II</span>
                <span className="bg-[#0b2d28] text-[9px] font-mono px-2 py-0.5 rounded border border-[#0d473f]">GDPR</span>
                <span className="bg-[#0b2d28] text-[9px] font-mono px-2 py-0.5 rounded border border-[#0d473f]">HIPAA</span>
                <span className="bg-[#0b2d28] text-[9px] font-mono px-2 py-0.5 rounded border border-[#0d473f]">ISO 27001</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CI/CD & Deployment Pipeline */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <GitBranch size={16} className="text-[#2ee5b5]" />
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#2ee5b5]/80">CI/CD & Deployment Pipeline</h2>
            <span className="text-[9px] text-[#486360] bg-[#062420] px-2 py-0.5 rounded border border-[#0d473f]">GitOps: ArgoCD</span>
          </div>
          <div className="bg-[#041715] border border-[#0b2d28] rounded-lg p-5">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="bg-[#062420] border border-[#0d473f] rounded-lg p-3 text-center relative">
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 hidden sm:block text-[#486360]">→</div>
                <Code size={14} className="mx-auto text-[#2ee5b5] mb-1" />
                <span className="block text-[10px] font-mono text-white">1. Build</span>
                <span className="text-[8px] text-[#486360]">Docker / npm</span>
                <div className="mt-1 text-[8px] text-emerald-400">✓ v3.1.8</div>
              </div>
              <div className="bg-[#062420] border border-[#0d473f] rounded-lg p-3 text-center relative">
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 hidden sm:block text-[#486360]">→</div>
                <Activity size={14} className="mx-auto text-[#2ee5b5] mb-1" />
                <span className="block text-[10px] font-mono text-white">2. Test</span>
                <span className="text-[8px] text-[#486360]">Jest / PyTest</span>
                <div className="mt-1 text-[8px] text-emerald-400">✓ 2,847 passed</div>
              </div>
              <div className="bg-[#062420] border border-[#0d473f] rounded-lg p-3 text-center relative">
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 hidden sm:block text-[#486360]">→</div>
                <Rocket size={14} className="mx-auto text-[#2ee5b5] mb-1" />
                <span className="block text-[10px] font-mono text-white">3. Deploy</span>
                <span className="text-[8px] text-[#486360]">K8s (rolling)</span>
                <div className="mt-1 text-[8px] text-emerald-400">✓ 6/6 replicas</div>
              </div>
              <div className="bg-[#062420] border border-[#0d473f] rounded-lg p-3 text-center">
                <RefreshCw size={14} className="mx-auto text-[#2ee5b5] mb-1" />
                <span className="block text-[10px] font-mono text-white">4. Verify</span>
                <span className="text-[8px] text-[#486360]">Canary / Istio</span>
                <div className="mt-1 text-[8px] text-emerald-400">✓ 100% traffic</div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#0b2d28] text-[10px] font-mono text-[#486360] flex flex-wrap items-center gap-4">
              <span>Pipeline: <span className="text-white">main → staging → prod</span></span>
              <span>Last deploy: <span className="text-white">2026-06-26 13:42 UTC</span></span>
              <span>Commit: <span className="text-[#2ee5b5]">a7f3e2b</span></span>
              <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">✅ Healthy</span>
            </div>
          </div>
        </section>

        {/* 4. Resource Utilization & Monitoring */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Gauge size={16} className="text-[#2ee5b5]" />
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#2ee5b5]/80">Resource Utilization & Monitoring</h2>
            <span className="text-[9px] text-[#486360] bg-[#062420] px-2 py-0.5 rounded border border-[#0d473f]">last 5 min</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Resource bars */}
            <div className="bg-[#041715] border border-[#0b2d28] rounded-lg p-5 space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-[#486360]">CPU</span>
                  <span className="text-white">{resources.cpu}%</span>
                </div>
                <div className="w-full bg-[#0b2d28] h-2 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-[#2ee5b5] rounded-full" style={{ width: `${resources.cpu}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-[#486360]">Memory</span>
                  <span className="text-white">{resources.memory}%</span>
                </div>
                <div className="w-full bg-[#0b2d28] h-2 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-[#2ee5b5] rounded-full" style={{ width: `${resources.memory}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-[#486360]">Disk I/O</span>
                  <span className="text-white">{resources.disk}%</span>
                </div>
                <div className="w-full bg-[#0b2d28] h-2 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-[#2ee5b5] rounded-full" style={{ width: `${resources.disk}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-[#486360]">Network</span>
                  <span className="text-white">{resources.network}%</span>
                </div>
                <div className="w-full bg-[#0b2d28] h-2 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-[#2ee5b5] rounded-full" style={{ width: `${resources.network}%` }} />
                </div>
              </div>
              <div className="pt-2 border-t border-[#0b2d28] text-[9px] font-mono text-[#486360] flex justify-between">
                <span>Total Pods: 6</span>
                <span>Avg. CPU: 45%</span>
                <span>Avg. Memory: 62%</span>
              </div>
            </div>

            {/* Right: Alert Rules */}
            <div className="bg-[#041715] border border-[#0b2d28] rounded-lg p-5">
              <span className="block text-[10px] font-mono text-[#486360] uppercase mb-3">Active Alert Rules</span>
              <div className="space-y-3">
                {alertRules.map((rule, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-[#0b2d28] pb-2 last:border-0">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${rule.status === 'OK' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                      <span className="text-[10px] font-mono text-white">{rule.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[9px] font-mono">
                      <span className="text-[#486360]">threshold: {rule.threshold}</span>
                      <span className={rule.status === 'OK' ? 'text-emerald-400' : 'text-amber-400'}>{rule.current}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-[#0b2d28] flex items-center justify-between text-[9px] font-mono text-[#486360]">
                <span>Last alert: none (12h)</span>
                <span className="text-emerald-400">✅ All systems nominal</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Specification Metric Readouts (enhanced) */}
        <div className="mt-12 pt-6 border-t border-[#0b2d28] flex flex-col md:flex-row items-center justify-between text-[11px] font-mono text-[#486360] gap-4">
          <div className="flex items-center space-x-3">
            <Code size={12} className="text-[#2ee5b5]" />
            <span>ENGINE CORE: REACT v18.3 // TYPESCRIPT (TSX) // TAILWIND_ENGINE</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:gap-6">
            <span className="flex items-center gap-1"><Server size={10} /> CLUSTER: AWS_G5</span>
            <span className="flex items-center gap-1"><Cpu size={10} /> INFERENCE: TRITON_ACTIVE</span>
            <span className="text-emerald-400/70">SLA: 99.95%</span>
            <a
              href="https://app.querymetric.one/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2ee5b5]/30 bg-gradient-to-r from-[#163832] via-[#235347] to-[#8EB69B] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:opacity-90"
            >
              Go to Dashboard
              <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </main>

     
  );
}