import { motion } from "motion/react";
import { ArrowRight, Download, MousePointer2 } from "lucide-react";
import { useState, useEffect } from "react";

const roles = ["Student", "Developer", "Learner", "Problem Solver"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText((prev) =>
          isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150" />
        <div className="absolute inset-0 bg-mesh opacity-40" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase glass rounded-full text-primary border-primary/20">
            Available for Internships
          </span>
          
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-6">
            Hi, I'm <span className="text-gradient">Harsh Shrivastav</span>
          </h1>
          
          <div className="h-12 md:h-16 mb-8">
            <p className="text-2xl md:text-4xl font-medium text-white/80">
              A passionate <span className="text-primary font-bold">{displayText}</span>
              <span className="animate-pulse ml-1 text-primary">|</span>
            </p>
          </div>

          <p className="max-w-2xl mx-auto text-lg text-white/60 mb-10 leading-relaxed">
            Crafting futuristic digital experiences with code. Focused on building scalable, 
            user-centric applications while exploring the boundaries of modern technology.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white font-bold rounded-full flex items-center gap-2 glow-primary transition-all"
            >
              View Projects <ArrowRight size={20} />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass text-white font-bold rounded-full flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              Contact Me <MousePointer2 size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-5 h-9 border-2 border-white/20 rounded-full relative">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-primary rounded-full absolute top-2 left-1/2 -translate-x-1/2"
          />
        </div>
      </motion.div>
    </section>
  );
}
