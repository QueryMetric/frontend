import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LayoutDashboard, Database, HelpCircle, RefreshCw, BarChart2, TrendingUp, AlertTriangle, ArrowUpRight, MessageSquare, ExternalLink } from "lucide-react";
import Tooltip from "./Tooltip";

export default function LiveDemo() {
  const [selectedDB, setSelectedDB] = useState("stripe"); // stripe, psql, aws
  const [activePrompt, setActivePrompt] = useState("Forecast subscriber growth & retention");
  const [isCompiling, setIsCompiling] = useState(false);

  // Raw mock state dataset for interactive visual dashboard
  const dbData: { [key: string]: any } = {
    stripe: {
      dbName: "stripe_billing_production",
      stats: [
        { label: "Monthly Recurring Revenue (MRR)", value: "$142,850", change: "+14.2% vs last mo", trend: "up" },
        { label: "Active Subscriptions", value: "1,248", change: "+8.4%", trend: "up" },
        { label: "Average Account Value (LTV)", value: "$2,450", change: "+3.1%", trend: "up" },
        { label: "Subscription Churn Rate", value: "1.92%", change: "-0.45% drop", trend: "down" }
      ],
      chartValues: [30, 42, 59, 75, 68, 92, 108],
      anomalies: "Zero critical anomalies detected in MRR logs. Healthy monthly recurring velocity.",
      sql: "SELECT sum(amount) as mrr, plan FROM stripe_charges WHERE created_at > date_sub(now(), interval 30 day) GROUP BY plan;",
      insight: "SaaS Enterprise subscription tier accounts for 68% of the net growth. Expansion sales are outperforming organic acquisitions."
    },
    psql: {
      dbName: "postgresql_retail_production",
      stats: [
        { label: "Net Gross Merchandise Value (GMV)", value: "$642,180", change: "+24.8% vs last qtr", trend: "up" },
        { label: "Delivered Packages count", value: "8,940", change: "+18.2%", trend: "up" },
        { label: "Cart Abandonment Ratio", value: "34.2%", change: "+2.1% spike", trend: "up_" }, // Warning spike
        { label: "Gross Margin Rate", value: "48.5%", change: "+0.8% variance", trend: "up" }
      ],
      chartValues: [45, 82, 60, 95, 110, 84, 134],
      anomalies: "Spike detected! Abandonment ratio increased by 2.1% on Monday at 14:00. Investigate checkout latency.",
      sql: "SELECT count(id), status FROM retail_orders GROUP BY status HAVING created_at >= NOW() - INTERVAL '7 days';",
      insight: "Cart abandonment is concentrated on mobile Chrome browsers. Payment checkout page is currently taking 4.2s to load on 3G devices."
    },
    aws: {
      dbName: "aws_cloudwatch_server_cluster",
      stats: [
        { label: "Database CPU Utilization", value: "42%", change: "Healthy range", trend: "down" },
        { label: "Network Output Data rate", value: "4.8 Gbps", change: "+12.1% throughput", trend: "up" },
        { label: "API Client Response latency", value: "48ms", change: "-12ms drop (faster)", trend: "down" },
        { label: "Estimated AWS monthly cost", value: "$4,120", change: "-$280 savings", trend: "down" }
      ],
      chartValues: [92, 85, 64, 52, 45, 48, 42],
      anomalies: "CPU alert triggered and automatically resolved on host node_7. Node balanced successfully.",
      sql: "SELECT avg(cpu_usage), host_id FROM cloudwatch_metrics WHERE host_group = 'prod-k8s' GROUP BY host_id;",
      insight: "Database read replicas scale automatically at 18:00 UTC during Peak API calls, avoiding slow queries or thread locks."
    }
  };

  const handleDBChange = (key: string) => {
    setIsCompiling(true);
    setSelectedDB(key);
    
    // Choose appropriate suggested preset prompt
    if (key === "stripe") {
      setActivePrompt("Forecast subscriber growth & retention");
    } else if (key === "psql") {
      setActivePrompt("Investigate checkout transaction bottlenecks");
    } else {
      setActivePrompt("Analyze average query execution and replica counts");
    }

    setTimeout(() => {
      setIsCompiling(false);
    }, 850);
  };

  const current = dbData[selectedDB];

  return (
    <section id="live-demo" className="py-16 sm:py-24 bg-primary-dark relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-green/20 to-transparent"></div>
      
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-mid-tone/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 px-2">
          <span className="text-xs font-mono uppercase tracking-widest text-accent-green bg-accent-green/10 px-3 py-1 rounded-full border border-accent-green/20">
            Interactive Playground
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mt-4 leading-tight">
            Meet Your 
            <span className="bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent">
              {" "}Analytics Command Center
            </span>
          </h2>
          <p className="text-sm font-light text-light-highlight/70 mt-4 px-2">
            Select a live database below and test real-time intelligence queries. Explore what our analytics workspace looks like in action.
          </p>
        </div>

        {/* Database Switcher Controls with Tooltips */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 px-2">
          <Tooltip content="Stripe Subscriptions DB" position="top">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(142, 182, 155, 0.25)" }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleDBChange("stripe")}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full border transition-colors duration-200 cursor-pointer ${
                selectedDB === "stripe"
                  ? "bg-accent-dark-green border-accent-green text-white"
                  : "bg-darker-accent/40 border-accent-green/10 text-light-highlight hover:border-accent-green/40"
              }`}
            >
              <Database className="w-4 h-4 text-accent-green" />
              <span className="text-[11px] sm:text-xs font-mono">stripe_billing_production</span>
            </motion.button>
          </Tooltip>

          <Tooltip content="Warehouse CRM DB" position="top">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(142, 182, 155, 0.25)" }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleDBChange("psql")}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full border transition-colors duration-200 cursor-pointer ${
                selectedDB === "psql"
                  ? "bg-accent-dark-green border-accent-green text-white"
                  : "bg-darker-accent/40 border-accent-green/10 text-light-highlight hover:border-accent-green/40"
              }`}
            >
              <Database className="w-4 h-4 text-accent-green" />
              <span className="text-[11px] sm:text-xs font-mono">postgresql_retail_production</span>
            </motion.button>
          </Tooltip>

          <Tooltip content="AWS Cluster Metrics Log" position="top">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(142, 182, 155, 0.25)" }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleDBChange("aws")}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full border transition-colors duration-200 cursor-pointer ${
                selectedDB === "aws"
                  ? "bg-accent-dark-green border-accent-green text-white"
                  : "bg-darker-accent/40 border-accent-green/10 text-light-highlight hover:border-accent-green/40"
              }`}
            >
              <Database className="w-4 h-4 text-accent-green" />
              <span className="text-[11px] sm:text-xs font-mono">aws_cloudwatch_server_cluster</span>
            </motion.button>
          </Tooltip>
        </div>

        {/* Outer Workspace Container with Glassmorphism and Tilt-Zoom properties */}
        <div className="relative group/workspace max-w-6xl mx-auto bg-darker-accent/40 border border-accent-green/15 rounded-3xl p-4 sm:p-6 lg:p-8 backdrop-blur-2xl shadow-3xl hover:border-accent-green/30 transition-all duration-500">
          
          {/* Subtly Floating Element 1: Insight Badge */}
          <div className="absolute -top-6 -right-4 bg-gradient-to-r from-[#163832] to-[#235347] border border-accent-green/20 rounded-xl p-3 shadow-2xl hidden md:flex items-center space-x-3 max-w-[240px] z-20 animate-float-slow hover:scale-105 duration-300">
            <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green flex-shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-accent-green font-mono block uppercase">Query Intelligence Tip</span>
              <p className="text-[11px] text-white font-light leading-tight">Click databases above to switch real active workspaces!</p>
            </div>
          </div>

          {/* Subtly Floating Element 2: Health Node */}
          <div className="absolute -bottom-6 -left-4 bg-dark-deep border border-accent-green/25 rounded-2xl py-2 px-4 shadow-2xl hidden md:flex items-center space-x-2.5 z-20 animate-float-medium hover:scale-105 duration-300">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse"></span>
            <span className="text-xs font-mono text-light-highlight flex items-center gap-1.5">
              Secure Proxy Tunnel: active
              <ExternalLink className="w-3 h-3 text-accent-green" />
            </span>
          </div>

          {/* Core Interactive Workspace Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch relative">
            
            {/* LEFT BAR: Database schema, Custom Prompt Box, SQL statement */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              
              {/* Prompt box */}
              <div className="bg-dark-deep/90 border border-accent-green/15 rounded-2xl p-3 sm:p-4 text-left">
                <span className="text-[10px] font-mono uppercase text-accent-green/60 tracking-wider">Natural Question input</span>
                <div className="bg-primary-dark border border-accent-green/10 rounded-lg p-2.5 mt-2 flex items-center justify-between text-white text-xs">
                  <div className="truncate pr-2 font-sans font-light">{activePrompt}</div>
                  <HelpCircle className="w-4 h-4 text-accent-green/50 flex-shrink-0" />
                </div>
                
                {/* Simulated database details */}
                <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-light-highlight/60 border-t border-accent-green/5 pt-3">
                  <span>Connection:</span>
                  <span className="text-white bg-accent-dark-green/30 py-0.5 px-2 rounded font-mono text-[10px]">
                    {current.dbName}
                  </span>
                </div>
              </div>

              {/* Verified safe compiled SQL Code container */}
              <div className="bg-dark-deep/95 border border-accent-green/10 rounded-2xl p-3 sm:p-4 text-left flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-accent-green/5 pb-2 mb-2">
                    <span className="text-[10px] font-mono uppercase text-light-highlight/50">Traceable safe SQL Output</span>
                    <span className="text-[9px] text-accent-green border border-accent-green/15 px-1.5 py-0.5 rounded font-mono">
                      Safe Sandbox Read
                    </span>
                  </div>
                  <pre className="text-[10px] text-accent-green font-mono leading-relaxed bg-primary-dark/80 p-3 rounded-lg overflow-x-auto max-h-[140px] whitespace-pre">
                    <code>{current.sql}</code>
                  </pre>
                </div>
                <div className="text-[9px] font-light text-light-highlight/40 pt-2 border-t border-accent-green/5">
                  🛡️ SSL-secured transport with column level access control.
                </div>
              </div>

            </div>

            {/* RIGHT BAR: Core Live Metrics Workspace */}
            <div className="lg:col-span-8 flex flex-col justify-between bg-dark-deep/80 border border-accent-green/10 rounded-2xl p-4 sm:p-5 lg:p-6 text-left">
              
              {/* Workspace Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-accent-green/5 pb-4 mb-5">
                <div>
                  <span className="text-[10px] font-mono text-accent-green tracking-widest block uppercase">Interactive Dashboard</span>
                  <h3 className="text-lg font-display font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <LayoutDashboard className="w-4 h-4 text-accent-green" />
                    Query Intelligence Report Suite
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDBChange(selectedDB)}
                    className="p-1 px-3.5 bg-accent-dark-green/45 hover:bg-accent-dark-green text-accent-green border border-accent-green/20 rounded-full text-xs font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCompiling ? "animate-spin" : ""}`} />
                    Refresh metrics
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {isCompiling ? (
                  <motion.div
                    key="compiling-loader"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 sm:py-20 flex-grow text-center text-xs font-mono space-y-3"
                  >
                    <div className="w-8 h-8 rounded-full border-2 border-accent-green border-t-transparent animate-spin"></div>
                    <span className="text-light-highlight/60">Fetching multi-node shards and indices...</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ready-dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 flex-grow"
                  >
                    
                    {/* Stat Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {current.stats.map((stat: any, i: number) => (
                        <motion.div
                          key={i}
                          whileHover={{
                            scale: 1.03,
                            y: -4,
                            borderColor: "rgba(142, 182, 155, 0.4)",
                            boxShadow: "0 10px 20px rgba(142, 182, 155, 0.08)"
                          }}
                          transition={{ type: "spring", stiffness: 200, damping: 15 }}
                          className="bg-primary-dark/80 border border-accent-green/10 rounded-xl p-3 sm:p-4 transition-colors duration-200 cursor-pointer"
                        >
                          <span className="text-[10px] text-light-highlight/60 font-mono tracking-wide">{stat.label}</span>
                          <div className="flex items-baseline justify-between mt-1">
                            <span className="text-xl sm:text-2xl font-display font-extrabold text-white text-neon-glow">{stat.value}</span>
                            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                              stat.trend === 'up'
                                ? "text-accent-green bg-accent-green/10"
                                : stat.trend === 'down'
                                  ? "text-light-highlight bg-light-highlight/5"
                                  : "text-[#FFB400] bg-[#FFB400]/10"
                            }`}>
                              {stat.change}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Interactive pure SVG graph charting data */}
                    <div className="bg-primary-dark/60 border border-accent-green/5 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-mono text-light-highlight/50 uppercase">7-Day Aggregated Stream Velocity</span>
                        <div className="flex items-center space-x-1">
                          <BarChart2 className="w-3.5 h-3.5 text-accent-green" />
                          <span className="text-[10px] text-accent-green font-mono">Dynamic Graph view</span>
                        </div>
                      </div>

                      {/* Pure inline flexible SVG charting curve */}
                      <div className="h-[140px] w-full flex items-end">
                        <div className="w-full flex items-end justify-between h-[110px] px-2 relative">
                          
                          {/* Baseline grid tracks */}
                          <div className="absolute inset-x-0 top-0 h-px bg-accent-green/5 border-dashed"></div>
                          <div className="absolute inset-x-0 top-1/2 h-px bg-accent-green/5 border-dashed"></div>
                          
                          {current.chartValues.map((val: number, i: number) => (
                            <div key={i} className="flex-1 flex flex-col items-center group relative mx-2">
                              {/* Hover tooltip widget popup */}
                              <div className="absolute -top-12 scale-0 group-hover:scale-100 bg-accent-dark-green border border-accent-green/30 text-white font-mono text-[9px] py-1 px-2 rounded shadow-xl z-20 transition-all duration-200">
                                Value: {val + 10}
                              </div>
                              {/* Chart Pillar styled as gradient bar */}
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${val * 0.9}px` }}
                                transition={{ type: "spring", stiffness: 80, delay: i * 0.05 }}
                                className="w-full rounded-t bg-gradient-to-t from-[#163832] via-[#235347] to-[#8EB69B] shadow-sm shadow-accent-green/15 group-hover:brightness-125 transition-all duration-200"
                              ></motion.div>
                              <span className="text-[8px] font-mono text-light-highlight/40 mt-1">Day0{i + 1}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* AI intelligence anomalous review explanation card */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                      <div className="sm:col-span-5 bg-accent-dark-green/15 border border-accent-green/15 rounded-xl p-4 flex flex-col justify-between text-left">
                        <div className="flex items-center gap-1.5 text-accent-green text-[10px] uppercase font-mono font-bold">
                          <AlertTriangle className="w-3.5 h-3.5 text-accent-green" />
                          Adaptive Anomaly scan
                        </div>
                        <p className="text-xs text-light-highlight/80 font-light leading-relaxed mt-2.5">
                          {current.anomalies}
                        </p>
                      </div>

                      <div className="sm:col-span-7 bg-darker-accent/40 border border-accent-green/10 rounded-xl p-4 flex flex-col justify-between text-left">
                        <div className="flex items-center gap-1.5 text-white text-[10px] uppercase font-mono">
                          <TrendingUp className="w-3.5 h-3.5 text-accent-green" />
                          QueryMetric.one Recommendation
                        </div>
                        <p className="text-xs text-light-highlight/90 font-light leading-relaxed mt-2.5 italic">
                          "{current.insight}"
                        </p>
                      </div>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
