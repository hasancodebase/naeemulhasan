import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

const stats = [
  { value: "10+", label: "Years in Aviation" },
  { value: "4", label: "Live Projects" },
  { value: "6/day", label: "Videos Automated" },
  { value: "3", label: "Domains Mastered" },
];

export default function Hero() {
  return (
    <section id="home" style={{background: '#020818'}}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      {/* Glow orbs */}
      <div style={{position:'absolute', top:'25%', left:'25%', width:'400px', height:'400px', background:'rgba(0,212,255,0.06)', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none'}} />
      <div style={{position:'absolute', bottom:'25%', right:'25%', width:'300px', height:'300px', background:'rgba(251,191,36,0.05)', borderRadius:'50%', filter:'blur(80px)', pointerEvents:'none'}} />

      {/* Scan line */}
      <motion.div
        style={{position:'absolute', left:0, right:0, height:'1px', background:'linear-gradient(to right, transparent, rgba(0,212,255,0.2), transparent)'}}
        animate={{ y: ["0vh", "100vh"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div style={{maxWidth:'1280px', margin:'0 auto', padding:'8rem 3rem 5rem', width:'100%'}}>
        <div style={{maxWidth:'900px'}}>

          {/* Available badge */}
          <motion.div {...fadeUp(0.1)} style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'2rem'}}>
            <div style={{width:'8px', height:'8px', borderRadius:'50%', background:'#4ade80', animation:'pulse 2s infinite'}} />
            <span style={{fontFamily:'JetBrains Mono, monospace', color:'#00d4ff', fontSize:'13px', letterSpacing:'0.2em', textTransform:'uppercase'}}>
              Available for Remote Work
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1 {...fadeUp(0.2)} style={{fontFamily:'Syne, sans-serif', fontWeight:800, fontSize:'clamp(60px, 10vw, 110px)', lineHeight:1, color:'#ffffff', marginBottom:'1.5rem', letterSpacing:'-2px'}}>
            Naeem<br />
            <span style={{color:'#00d4ff', textShadow:'0 0 40px rgba(0,212,255,0.5)'}}>Ul Hasan</span>
          </motion.h1>

          {/* Titles */}
          <motion.div {...fadeUp(0.35)} style={{display:'flex', flexWrap:'wrap', alignItems:'center', gap:'12px', marginBottom:'2rem'}}>
            {["AI Automation Developer", "Full Stack Engineer", "Aviation Ops Expert"].map((title, i) => (
              <span key={i} style={{display:'flex', alignItems:'center', gap:'12px'}}>
                <span style={{fontFamily:'DM Sans, sans-serif', fontSize:'20px', color:'#cbd5e1', fontWeight:300}}>{title}</span>
                {i < 2 && <span style={{color:'rgba(0,212,255,0.4)', fontSize:'20px'}}>·</span>}
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p {...fadeUp(0.45)} style={{fontFamily:'DM Sans, sans-serif', color:'#94a3b8', fontSize:'18px', lineHeight:1.8, maxWidth:'650px', marginBottom:'2.5rem'}}>
            I build <strong style={{color:'#ffffff'}}>automation systems</strong> that save businesses
            time and money — from AI YouTube pipelines to SEO-automated WordPress systems,
            real-time aviation tech, and AI-powered dashboards.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.55)} style={{display:'flex', flexWrap:'wrap', gap:'16px', marginBottom:'4rem'}}>
            <a href="#projects" style={{padding:'16px 32px', background:'#00d4ff', color:'#020818', fontFamily:'Syne, sans-serif', fontWeight:700, fontSize:'14px', letterSpacing:'0.05em', borderRadius:'6px', textDecoration:'none', boxShadow:'0 0 20px rgba(0,212,255,0.3)'}}>
              See My Work
            </a>
            <a href="#contact" style={{padding:'16px 32px', border:'1px solid rgba(255,255,255,0.2)', color:'#ffffff', fontFamily:'Syne, sans-serif', fontWeight:500, fontSize:'14px', borderRadius:'6px', textDecoration:'none'}}>
              Get In Touch
            </a>
            <a href="https://www.upwork.com/nx/find-work/best-matches" target="_blank" rel="noopener noreferrer"
              style={{padding:'16px 32px', border:'1px solid rgba(251,191,36,0.5)', color:'#fbbf24', fontFamily:'Syne, sans-serif', fontWeight:500, fontSize:'14px', borderRadius:'6px', textDecoration:'none'}}>
              Hire on Upwork ↗
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeUp(0.65)} style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'24px', borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:'2.5rem'}}>
            {stats.map((stat, i) => (
              <div key={i}>
                <div style={{fontFamily:'Syne, sans-serif', fontWeight:700, fontSize:'36px', color:'#00d4ff'}}>{stat.value}</div>
                <div style={{fontFamily:'DM Sans, sans-serif', fontSize:'13px', color:'#64748b', marginTop:'4px'}}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div style={{position:'absolute', bottom:'2rem', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:'8px'}}
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <span style={{fontFamily:'JetBrains Mono, monospace', fontSize:'11px', color:'#334155', letterSpacing:'0.2em'}}>SCROLL</span>
        <div style={{width:'1px', height:'40px', background:'linear-gradient(to bottom, rgba(0,212,255,0.5), transparent)'}} />
      </motion.div>
    </section>
  );
}