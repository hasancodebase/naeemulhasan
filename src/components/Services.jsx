import { motion } from "framer-motion";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="absolute inset-0 grid-bg pointer-events-none" style={{opacity: 0.3}} />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16">
          <p className="section-label mb-4">What I Build For You</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
            Automation systems<br />
            <span className="text-electric-400">that work while you sleep.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 rounded-xl transition-all duration-300 group flex flex-col gap-4"
              style={{border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,15,44,0.3)'}}>
              <div className="text-3xl">{service.icon}</div>
              <div>
                <h3 className="font-display font-bold text-white text-lg group-hover:text-electric-400 transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-slate-500 text-sm mt-2 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="mt-auto pt-4 flex items-center justify-between"
                style={{borderTop: '1px solid rgba(255,255,255,0.05)'}}>
                <span className="font-mono text-xs text-slate-600">{service.deliverable}</span>
                <span className="font-display font-bold text-sm" style={{color: '#00d4ff'}}>
                  {service.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mt-12 text-center">
          <p className="font-body text-slate-400 mb-6">Have a custom project in mind? Let's talk.</p>
          <a href="#contact"
            className="inline-flex px-8 py-4 font-display font-bold text-sm tracking-wide rounded transition-all duration-200 glow-electric"
            style={{background: '#00d4ff', color: '#020818'}}>
            Discuss Your Project →
          </a>
        </motion.div>
      </div>
    </section>
  );
}