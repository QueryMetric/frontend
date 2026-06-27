import { Database, GitBranch, Shield, Zap, RefreshCw, Cpu } from "lucide-react";

export default function Logos() {
  const integrationLogos = [
    { name: "PostgreSQL", icon: Database, label: "Core Relational" },
    { name: "Snowflake", icon: Zap, label: "Cloud Warehouse" },
    { name: "Google BigQuery", icon: Cpu, label: "Enterprise SQL" },
    { name: "Amazon Redshift", icon: Shield, label: "AWS Cluster" },
    { name: "Stripe Unified", icon: GitBranch, label: "SaaS API" },
    { name: "ClickHouse", icon: RefreshCw, label: "Analytic Engine" }
  ];

  return (
    <section id="logos" className="bg-dark-deep border-y border-accent-green/5 py-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
        <p className="text-xs uppercase tracking-widest font-mono text-accent-green/60">
          Trusted with critical compilation indices across top backends
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        {/* Infinite marquee loop */}
        <div className="animate-scroll-marquee flex whitespace-nowrap gap-8 py-3 items-center">
          {/* First set */}
          {integrationLogos.map((logo, index) => {
            const Icon = logo.icon;
            return (
              <div
                key={`logo-set-1-${index}`}
                className="inline-flex items-center space-x-3 bg-primary-dark/80 border border-accent-green/10 rounded-xl px-6 py-3.5 mx-2 hover:border-accent-green/30 transition-colors cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-accent-dark-green/30 flex items-center justify-center text-accent-green">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-white text-sm font-display font-bold font-mono tracking-tight">
                    {logo.name}
                  </span>
                  <span className="text-[10px] text-light-highlight/50 font-mono">
                    {logo.label}
                  </span>
                </div>
              </div>
            );
          })}
          {/* Duplicate set for loop */}
          {integrationLogos.map((logo, index) => {
            const Icon = logo.icon;
            return (
              <div
                key={`logo-set-2-${index}`}
                className="inline-flex items-center space-x-3 bg-primary-dark/80 border border-accent-green/10 rounded-xl px-6 py-3.5 mx-2 hover:border-accent-green/30 transition-colors cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-accent-dark-green/30 flex items-center justify-center text-accent-green">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-white text-sm font-display font-bold font-mono tracking-tight">
                    {logo.name}
                  </span>
                  <span className="text-[10px] text-light-highlight/50 font-mono">
                    {logo.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
