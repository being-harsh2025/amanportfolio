import { motion } from "motion/react";
import { 
  Code2, Database, Layout, Terminal, Cpu, Globe, 
  Github, Layers, Shield, Zap, Wind, Box, 
  Figma, Server, Smartphone, Cloud
} from "lucide-react";

const techStack = [
  { name: "React", icon: <Layout size={32} />, color: "text-blue-400" },
  { name: "Next.js", icon: <Globe size={32} />, color: "text-white" },
  { name: "Tailwind", icon: <Wind size={32} />, color: "text-cyan-400" },
  { name: "TypeScript", icon: <Code2 size={32} />, color: "text-blue-500" },
  { name: "Node.js", icon: <Terminal size={32} />, color: "text-green-500" },
  { name: "PostgreSQL", icon: <Database size={32} />, color: "text-indigo-400" },
  { name: "Docker", icon: <Box size={32} />, color: "text-blue-600" },
  { name: "AWS", icon: <Cloud size={32} />, color: "text-orange-400" },
  { name: "Figma", icon: <Figma size={32} />, color: "text-purple-400" },
  { name: "GitHub", icon: <Github size={32} />, color: "text-white" },
  { name: "Firebase", icon: <Zap size={32} />, color: "text-yellow-500" },
  { name: "GraphQL", icon: <Layers size={32} />, color: "text-pink-500" },
];

export default function TechStack() {
  return (
    <section className="py-24 relative overflow-hidden bg-dark">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            My <span className="text-gradient">Tech Stack</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A selection of technologies and tools I use to build modern digital experiences.
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative flex overflow-hidden group">
          <motion.div
            animate={{ x: [0, -1920] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-12 py-12 whitespace-nowrap"
          >
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-4 group/item"
              >
                <div className={`w-24 h-24 glass rounded-2xl flex items-center justify-center transition-all duration-300 group-hover/item:scale-110 group-hover/item:border-primary/50 group-hover/item:bg-primary/10 ${tech.color}`}>
                  {tech.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/40 group-hover/item:text-white transition-colors">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
          
          {/* Gradient Overlays */}
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-dark to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-dark to-transparent z-10" />
        </div>

        {/* Floating Icons Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-10 left-10 text-primary"
          >
            <Zap size={64} />
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute bottom-10 right-10 text-secondary"
          >
            <Cpu size={64} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
