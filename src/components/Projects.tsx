import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Filter, Code, Layout, Cpu, Globe } from "lucide-react";
import { cn } from "@/src/lib/utils";

const categories = ["All", "Web", "AI", "App", "UI"];

const projects = [
  {
    id: 1,
    title: "EcoTrack AI",
    category: "AI",
    image: "https://picsum.photos/seed/ecotrack/800/600",
    description: "An AI-powered sustainability tracker that analyzes carbon footprint using machine learning models.",
    tech: ["Next.js", "Python", "TensorFlow", "Tailwind"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    id: 2,
    title: "Nexus Dashboard",
    category: "Web",
    image: "https://picsum.photos/seed/nexus/800/600",
    description: "A futuristic admin dashboard with real-time data visualization and glassmorphism UI.",
    tech: ["React", "D3.js", "Firebase", "Framer Motion"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    id: 3,
    title: "VibeChat App",
    category: "App",
    image: "https://picsum.photos/seed/vibechat/800/600",
    description: "Real-time messaging application with end-to-end encryption and custom emoji support.",
    tech: ["React Native", "Node.js", "Socket.io", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    id: 4,
    title: "Aura Design System",
    category: "UI",
    image: "https://picsum.photos/seed/aura/800/600",
    description: "A comprehensive design system for building futuristic and accessible user interfaces.",
    tech: ["Storybook", "React", "Tailwind", "Figma"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    id: 5,
    title: "CryptoPulse",
    category: "Web",
    image: "https://picsum.photos/seed/crypto/800/600",
    description: "Cryptocurrency tracking platform with live price updates and historical data analysis.",
    tech: ["Next.js", "CoinGecko API", "Recharts", "TypeScript"],
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    id: 6,
    title: "Neural Vision",
    category: "AI",
    image: "https://picsum.photos/seed/neural/800/600",
    description: "Computer vision project for real-time object detection and classification in video streams.",
    tech: ["Python", "OpenCV", "PyTorch", "Flask"],
    github: "https://github.com",
    live: "https://example.com"
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-4"
            >
              Featured <span className="text-gradient">Projects</span>
            </motion.h2>
            <p className="text-white/60">
              A selection of my most impactful work, ranging from web applications 
              to AI-powered solutions.
            </p>
          </div>

          {/* Filtering */}
          <div className="flex flex-wrap gap-2 glass p-2 rounded-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold transition-all",
                  activeCategory === cat 
                    ? "bg-primary text-white glow-primary" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative glass-card overflow-hidden"
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
                  
                  {/* Category Tag */}
                  <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary border-primary/20">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-bold text-white/40 uppercase tracking-tighter">
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 glass rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
                    >
                      <ExternalLink size={18} />
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all"
                    >
                      <Github size={18} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
