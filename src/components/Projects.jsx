import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";

function ProjectImage({ project }) {
  const [imgError, setImgError] = useState(false);
  const imgSrc = `/assets/images/${project.slug}.png`;

  if (imgError || !project.slug) {
    return (
      <div className="mt-6 rounded-lg h-44 flex items-center justify-center"
        style={{border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(2,8,24,0.6)'}}>
        <div className="text-center">
          <div className="text-4xl mb-2">{project.icon}</div>
          <p className="font-mono text-xs text-slate-600">
            Add → /public/assets/images/{project.slug}.png
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-lg overflow-hidden h-44"
      style={{border: '1px solid rgba(255,255,255,0.05)'}}>
      <img src={imgSrc} alt={project.title}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="absolute inset-0 grid-bg pointer-events-none" style={{opacity: 0.5}} />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-16">
          <p className="section-label mb-4">Real Projects · Shipped</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
            Not tutorials.<br />
            <span className="text-electric-400">Production systems.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden transition-all duration-500"
              style={{border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,15,44,0.4)'}}>

              <div className="h-px w-full" style={{
                background: project.color === "electric"
                  ? 'linear-gradient(to right, transparent, #00d4ff, transparent)'
                  : 'linear-gradient(to right, transparent, #fbbf24, transparent)'
              }} />

              <div className="p-8">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-4xl">{project.icon}</span>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest"
                      style={{color: project.color === "electric" ? '#00d4ff' : '#fbbf24'}}>
                      {project.category}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white mt-0.5">{project.title}</h3>
                  </div>
                </div>

                <p className="font-body text-slate-300 font-medium mb-3">{project.tagline}</p>
                <p className="font-body text-slate-500 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="inline-flex px-3 py-1.5 rounded-full text-xs font-mono mb-5"
                  style={{
                    background: project.color === "electric" ? 'rgba(0,212,255,0.1)' : 'rgba(251,191,36,0.1)',
                    color: project.color === "electric" ? '#00d4ff' : '#fbbf24',
                    border: `1px solid ${project.color === "electric" ? 'rgba(0,212,255,0.2)' : 'rgba(251,191,36,0.2)'}`
                  }}>
                  {project.metrics}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                <ProjectImage project={project} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-mono text-sm text-slate-600 mt-10">
          More projects available on request · Screenshots being added
        </motion.p>
      </div>
    </section>
  );
}