import { motion } from "motion/react";
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl font-display font-bold tracking-tighter"
          >
            PORT<span className="text-primary">FOLIO</span>
          </motion.a>

          <div className="flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-white/40 hover:text-white transition-colors">About</a>
            <a href="#skills" className="text-sm font-medium text-white/40 hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="text-sm font-medium text-white/40 hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-sm font-medium text-white/40 hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-white/5">
          <p className="text-xs font-medium text-white/30 uppercase tracking-widest">
            © 2026 Harsh Shrivastav. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2 text-xs font-medium text-white/30 uppercase tracking-widest">
            Built with <Heart size={12} className="text-red-500 animate-pulse" /> using React & Framer Motion
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white transition-colors"><Github size={18} /></a>
            <a href="#" className="text-white/30 hover:text-white transition-colors"><Linkedin size={18} /></a>
            <a href="#" className="text-white/30 hover:text-white transition-colors"><Twitter size={18} /></a>
            <a href="#" className="text-white/30 hover:text-white transition-colors"><Mail size={18} /></a>
          </div>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-sm" />
    </footer>
  );
}
