import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

const stats = [
  { value: "6+", label: "Live Projects" },
  { value: "6/day", label: "Videos Automated" },
  { value: "4", label: "Skills Domains" },
  { value: "100%", label: "Remote Ready" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden">

      {/* Background image */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1920&q=80)',
       
        
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(2,8,24,0.85) 0%, rgba(2,8,24,0.75) 50%, rgba(2,8,24,0.95) 100%)',
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        pointerEvents: 'none',
      }} />

      {/* Scan line */}
      <motion.div
        style={{
          position: 'absolute',
          left: 0, right: 0, height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.15), transparent)',
          pointerEvents: 'none',
        }}
        animate={{ y: ["0vh", "100vh"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <div style={{position: 'relative', zIndex: 10, maxWidth: '900px', padding: '0 2rem', paddingTop: '6rem'}}>

        {/* Badge */}
        <motion.div {...fadeUp(0.1)} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '2rem'}}>
          <div style={{width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80'}} />
          <span style={{fontFamily: 'JetBrains Mono, monospace', color: '#00d4ff', fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase'}}>
            Available for Remote Work
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.2)} style={{
          fontFamily: 'Syne, Arial Black, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(52px, 9vw, 100px)',
          lineHeight: 1,
          color: '#ffffff',
          marginBottom: '1rem',
          letterSpacing: '-2px',
          textAlign: 'center',
        }}>
          Naeem Ul Hasan
        </motion.h1>

        {/* Cyan underline accent */}
        <motion.div {...fadeUp(0.25)} style={{
          width: '80px',
          height: '4px',
          background: 'linear-gradient(to right, #00d4ff, #fbbf24)',
          margin: '0 auto 1.5rem',
          borderRadius: '2px',
        }} />

        {/* Titles */}
        <motion.div {...fadeUp(0.3)} style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '1.5rem',
        }}>
          {["AI Automation Developer", "Full Stack Engineer", "Python & MERN"].map((title, i) => (
            <span key={i} style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
              <span style={{fontFamily: 'DM Sans, Arial, sans-serif', fontSize: '18px', color: '#cbd5e1', fontWeight: 300}}>
                {title}
              </span>
              {i < 2 && <span style={{color: 'rgba(0,212,255,0.4)'}}>·</span>}
            </span>
          ))}
        </motion.div>

        {/* Description */}
        <motion.p {...fadeUp(0.4)} style={{
          fontFamily: 'DM Sans, Arial, sans-serif',
          color: '#94a3b8',
          fontSize: '17px',
          lineHeight: 1.8,
          maxWidth: '620px',
          margin: '0 auto 2.5rem',
          textAlign: 'center',
        }}>
          I build <strong style={{color: '#ffffff'}}>automation systems</strong> that save businesses
          time and money — from AI YouTube pipelines to SEO-automated WordPress systems
          and AI-powered dashboards.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.5)} style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          justifyContent: 'center',
          marginBottom: '4rem',
        }}>
          <a href="#projects" style={{
            padding: '14px 32px',
            background: '#00d4ff',
            color: '#020818',
            fontFamily: 'Syne, Arial, sans-serif',
            fontWeight: 700,
            fontSize: '14px',
            letterSpacing: '0.05em',
            borderRadius: '6px',
            textDecoration: 'none',
            boxShadow: '0 0 20px rgba(0,212,255,0.4)',
          }}>
            See My Work
          </a>
          <a href="#contact" style={{
            padding: '14px 32px',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#ffffff',
            fontFamily: 'Syne, Arial, sans-serif',
            fontWeight: 500,
            fontSize: '14px',
            borderRadius: '6px',
            textDecoration: 'none',
          }}>
            Get In Touch
          </a>
          <a href="https://www.upwork.com/nx/find-work/best-matches"
            target="_blank" rel="noopener noreferrer" style={{
            padding: '14px 32px',
            border: '1px solid rgba(251,191,36,0.5)',
            color: '#fbbf24',
            fontFamily: 'Syne, Arial, sans-serif',
            fontWeight: 500,
            fontSize: '14px',
            borderRadius: '6px',
            textDecoration: 'none',
          }}>
            Hire on Upwork ↗
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div {...fadeUp(0.6)} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '2.5rem',
          maxWidth: '700px',
          margin: '0 auto',
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{textAlign: 'center'}}>
              <div style={{
                fontFamily: 'Syne, Arial, sans-serif',
                fontWeight: 700,
                fontSize: '32px',
                color: '#00d4ff',
              }}>{stat.value}</div>
              <div style={{
                fontFamily: 'DM Sans, Arial, sans-serif',
                fontSize: '12px',
                color: '#64748b',
                marginTop: '4px',
              }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span style={{fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#334155', letterSpacing: '0.2em'}}>SCROLL</span>
        <div style={{width: '1px', height: '40px', background: 'linear-gradient(to bottom, rgba(0,212,255,0.5), transparent)'}} />
      </motion.div>
    </section>
  );
}