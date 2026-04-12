import { motion } from "framer-motion";

const highlights = [
  { icon: "⚡", label: "10+ Years", desc: "Mission-Critical Operations & Systems Thinking" },
  { icon: "🎓", label: "MSc Mathematics", desc: "Analytical & problem-solving foundation" },
  { icon: "📋", label: "MPA in HRM", desc: "Management & organizational expertise" },
  { icon: "🔧", label: "Technical Training", desc: "3 years hands-on systems apprenticeship" },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">About Me</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
              A rare hybrid<br />
              <span className="text-electric-400">that barely exists.</span>
            </h2>
            <div className="space-y-5 font-body text-slate-400 text-lg leading-relaxed">
              <p>
                I bring <span className="text-white font-medium">10+ years of mission-critical operations experience</span> — managing complex real-time systems where failures are not an option. That operational mindset directly powers how I architect automation systems.
              </p>
              <p>
                Underneath that, I'm a <span className="text-white font-medium">full-stack developer and AI automation builder</span> — shipping production systems in Python, React, and the MERN stack daily.
              </p>
              <p>
                My biggest edge? <span className="text-electric-400 font-medium">Automation mindset.</span> I don't just solve problems — I build systems that solve problems repeatedly, at scale, efficiently.
              </p>
            </div>
            <div className="mt-8 p-4 rounded-r"
              style={{borderLeft: '2px solid #00d4ff', background: 'rgba(0,212,255,0.05)'}}>
              <p className="font-mono text-sm text-electric-400 leading-relaxed">
                "Operations expert turned AI developer — I build systems with the precision of mission-critical environments."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 gap-4"
          >
            {highlights.map((h, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="flex items-start gap-5 p-5 rounded-xl transition-all duration-300 group"
                style={{border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)'}}>
                <div className="text-3xl mt-0.5">{h.icon}</div>
                <div>
                  <p className="font-display font-bold text-white text-lg group-hover:text-electric-400 transition-colors">
                    {h.label}
                  </p>
                  <p className="font-body text-slate-500 text-sm mt-0.5">{h.desc}</p>
                </div>
              </motion.div>
            ))}
            <div className="flex items-center gap-3 p-4 mt-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-sm text-slate-500">
                Based in Karachi, Pakistan · Available worldwide
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}