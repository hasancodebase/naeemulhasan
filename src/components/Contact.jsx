import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
        to_email: "dev.naeemhasan@gmail.com",
      }, EMAILJS_PUBLIC_KEY);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  
  const links = [
    { label: "Hire on Upwork", href: "https://www.upwork.com/nx/find-work/best-matches", icon: "💼", sub: "Available for remote projects" },
    { label: "Connect on LinkedIn", href: "https://www.linkedin.com/in/naeem-hasan-314b061b9/", icon: "🔗", sub: "Let's network" },
    { label: "dev.naeemhasan@gmail.com", href: "mailto:dev.naeemhasan@gmail.com", icon: "✉️", sub: "Direct email" },
    { label: "WhatsApp Me", href: "https://wa.me/923213749892", icon: "💬", sub: "Quick response on WhatsApp" },
  ];

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}>
            <p className="section-label mb-4">Get In Touch</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Let's build<br />
              <span className="text-electric-400">something together.</span>
            </h2>
            <p className="font-body text-slate-400 text-lg leading-relaxed mb-10">
              Looking for an AI automation developer, full-stack engineer, or aviation tech expert?
              Available for remote projects worldwide. Response within 24 hours.
            </p>
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <a key={link.label} href={link.href}
                  target={link.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group"
                  style={{border: '1px solid rgba(255,255,255,0.08)'}}>
                  <span className="text-2xl">{link.icon}</span>
                  <div>
                    <p className="font-display font-medium text-white group-hover:text-electric-400 transition-colors">
                      {link.label}
                    </p>
                    <p className="font-mono text-xs text-slate-600 mt-0.5">{link.sub}</p>
                  </div>
                  <span className="ml-auto text-slate-600">↗</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
              {[
                { name: "name", label: "Your Name", type: "text", placeholder: "John Smith" },
                { name: "email", label: "Email Address", type: "email", placeholder: "john@company.com" },
              ].map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label className="font-mono text-xs text-slate-500 tracking-widest uppercase">
                    {field.label}
                  </label>
                  <input type={field.type} name={field.name} value={form[field.name]}
                    onChange={handleChange} placeholder={field.placeholder} required
                    className="px-4 py-3 rounded-lg text-white font-body placeholder-slate-600 focus:outline-none transition-all duration-200"
                    style={{background: 'rgba(5,15,44,0.5)', border: '1px solid rgba(255,255,255,0.1)'}} />
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs text-slate-500 tracking-widest uppercase">
                  Your Message
                </label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  placeholder="Tell me about your project..." required rows={5}
                  className="px-4 py-3 rounded-lg text-white font-body placeholder-slate-600 focus:outline-none transition-all duration-200 resize-none"
                  style={{background: 'rgba(5,15,44,0.5)', border: '1px solid rgba(255,255,255,0.1)'}} />
              </div>

              <button type="submit" disabled={status === "sending" || status === "sent"}
                className="px-8 py-4 font-display font-bold text-sm tracking-wide rounded transition-all duration-200 glow-electric disabled:opacity-60 disabled:cursor-not-allowed"
                style={{background: '#00d4ff', color: '#020818'}}>
                {status === "sending" ? "Sending..." :
                 status === "sent" ? "✅ Message Sent!" :
                 status === "error" ? "❌ Failed — Email Directly" :
                 "Send Message →"}
              </button>

              {status === "sent" && (
                <p className="font-mono text-xs text-electric-400 text-center">
                  I'll get back to you within 24 hours.
                </p>
              )}
              {status === "error" && (
                <p className="font-mono text-xs text-red-400 text-center">
                  Email: dev.naeemhasan@gmail.com
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}