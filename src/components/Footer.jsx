export default function Footer() {
  return (
    <footer className="py-10" style={{borderTop: '1px solid rgba(255,255,255,0.05)'}}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded flex items-center justify-center"
            style={{border: '1px solid rgba(0,212,255,0.5)'}}>
            <span className="font-mono text-electric-400 text-xs font-bold">N</span>
          </div>
          <span className="font-display font-bold text-white text-sm">
            naeemulhasan<span className="text-electric-400">.vercel.app</span>
          </span>
        </div>

        <p className="font-mono text-xs text-slate-600">
          Built with React + Tailwind · Deployed on Vercel · © 2025 Naeem Ul Hasan
        </p>

        <div className="flex items-center gap-4">
          <a href="https://www.upwork.com/nx/find-work/best-matches"
            target="_blank" rel="noopener noreferrer"
            className="font-mono text-xs text-slate-500 hover:text-electric-400 transition-colors">
            Upwork
          </a>
          <a href="https://www.linkedin.com/in/naeem-hasan-314b061b9/"
            target="_blank" rel="noopener noreferrer"
            className="font-mono text-xs text-slate-500 hover:text-electric-400 transition-colors">
            LinkedIn
          </a>
          <a href="mailto:dev.naeemhasan@gmail.com"
            className="font-mono text-xs text-slate-500 hover:text-electric-400 transition-colors">
            Email
          </a>
          <a href="https://wa.me/923213749892"
  target="_blank" rel="noopener noreferrer"
  className="font-mono text-xs text-slate-500 hover:text-electric-400 transition-colors">
  WhatsApp
</a>
        </div>
      </div>
    </footer>
  );
}