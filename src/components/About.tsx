import { motion } from "motion/react";
import { TEAM_DATA } from "../data";
import { Sparkles, Linkedin, Target, ShieldAlert } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-deep border-t border-accent-green/5 relative">
      {/* Visual neon light backgrounds */}
      <div className="absolute top-[25%] right-0 w-[400px] h-[400px] bg-accent-green/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top small badge */}
        <div className="max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-mid-tone/30 border border-accent-green/20 rounded-full py-1 px-3 text-xs font-mono text-accent-green">
            <Target className="w-3.5 h-3.5" />
            <span>The Organization & Purpose</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
            Engineering a Faster 
            <span className="bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent">
              {" "}Decentralized Future
            </span>
          </h2>
        </div>

        {/* Story details layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left mb-20 max-w-6xl mx-auto">
          {/* Mission statement card */}
          <div className="lg:col-span-6 bg-gradient-to-br from-accent-dark-green/30 to-[#0B2B26]/10 border border-accent-green/15 rounded-3xl p-8 shadow-xl">
            <span className="text-[10px] font-mono uppercase text-accent-green tracking-widest flex items-center gap-1.5 mb-3.5">
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-accent-green" />
              Sovereign Mission Statement
            </span>
            <p className="text-xl sm:text-2xl font-display font-bold leading-relaxed bg-gradient-to-r from-accent-green via-light-highlight to-white bg-clip-text text-transparent italic">
              "We believe that data exploration should be instantaneous, highly secure, and conversational. Every business analyst deserves access to secure SQL compilation without writing code."
            </p>
          </div>

          {/* Narrative profile */}
          <div className="lg:col-span-6 space-y-5 text-sm sm:text-base font-light text-light-highlight/85 leading-relaxed">
            <p>
              In {new Date().getFullYear()}, databases are scaling exponentially, but standard queries still bottleneck behind engineering waitlists. QueryMetric.one was bootstrapped by deep database engineers and AI NLP experts who grew tired of compiling the same standard dashboards daily.
            </p>
            <p>
              Our solution is clean: we created an in-memory compiler that parses database structures without ever moving or processing database table records. This maintains absolute 100% cloud privacy while giving visual explorers infinite natural query execution range.
            </p>
          </div>
        </div>

        {/* Team profiles visual title */}
        <div className="max-w-3xl mx-auto mb-10 text-center">
          <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider text-neon-glow">
            Meet Our Leadership staff
          </h3>
          <p className="text-xs text-light-highlight/50 mt-1 font-mono">
            Pioneers in high-performance database execution and neural translation compiler technology.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          {TEAM_DATA.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{
                y: -12,
                scale: 1.04,
                borderColor: "rgba(142, 182, 155, 0.45)",
                boxShadow: "0 25px 50px rgba(142, 182, 155, 0.16)",
                backgroundColor: "rgba(22, 56, 50, 0.15)",
                transition: { type: "spring", stiffness: 140, damping: 16 }
              }}
              className="bg-primary-dark/60 border border-accent-green/10 rounded-2xl overflow-hidden shadow-lg transition-colors duration-300"
            >
              {/* Photo component */}
              <div className="relative group/photo h-[240px] overflow-hidden bg-primary-dark select-none">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-90 group-hover/photo:scale-105 group-hover/photo:grayscale-0 transition-all duration-500"
                />
                
                {/* Glowing LinkedIn badge overlay on hover */}
                {/* <div className="absolute inset-0 bg-dark-deep bg-opacity-70 opacity-0 group-hover/photo:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <a
                    href="#about"
                    className="w-11 h-11 rounded-full bg-accent-green/20 border border-accent-green/45 text-accent-green flex items-center justify-center hover:bg-accent-green hover:text-dark-deep shadow-lg scale-90 group-hover/photo:scale-100 transition-all"
                    aria-label={`${member.name}'s social profile`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div> */}
              </div>

              {/* Bio Details mapping */}
              <div className="p-5 space-y-1.5">
                <h4 className="text-lg font-display font-bold text-white text-neon-glow">
                  {member.name}
                </h4>
                <p className="text-xs text-accent-green uppercase tracking-wider font-mono">
                  {member.role}
                </p>
                <p className="text-xs font-light text-light-highlight/75 leading-relaxed pt-2">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
