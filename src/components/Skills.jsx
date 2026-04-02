import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16">
          <p className="section-label mb-4">Technical Stack</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
            Multi-stack.<br />
            <span className="text-electric-400">Applied builder.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl transition-all duration-300"
              style={{border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,15,44,0.3)'}}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-display font-bold text-white">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill}
                    className="px-3 py-1 text-xs font-mono text-slate-400 rounded-full transition-all duration-200 cursor-default"
                    style={{border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)'}}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="mt-10 p-8 rounded-2xl text-center"
          style={{border: '1px solid rgba(0,212,255,0.2)', background: 'rgba(0,212,255,0.03)'}}>
          <p className="font-mono text-electric-400 text-sm tracking-widest uppercase mb-3">
            Core Superpower
          </p>
          <p className="font-display font-bold text-2xl md:text-3xl text-white">
            Automation Mindset + Cross-Domain Expertise
          </p>
          <p className="font-body text-slate-400 mt-3 max-w-2xl mx-auto">
            Aviation · AI · Data · Full Stack — very few people operate across all four.
          </p>
        </motion.div>
      </div>
    </section>
  );
}