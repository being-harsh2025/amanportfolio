import { motion } from "motion/react";
import { GraduationCap, Code, Briefcase, Download, Trophy, User } from "lucide-react";

const education = [
  {
    year: "2022 - 2026",
    degree: "B.Tech in Computer Science",
    institution: "Your University Name",
    description: "Specializing in Full Stack Development and AI."
  },
  {
    year: "2020 - 2022",
    degree: "Higher Secondary Education",
    institution: "Your School Name",
    description: "Focused on Physics, Chemistry, and Mathematics."
  }
];

const highlights = [
  { icon: <Code size={24} />, title: "Full Stack", desc: "Building end-to-end web apps" },
  { icon: <GraduationCap size={24} />, title: "CS Student", desc: "Persistent learner & explorer" },
  { icon: <Trophy size={24} />, title: "Problem Solver", desc: "Algorithms & Data Structures" },
  { icon: <Briefcase size={24} />, title: "Intern", desc: "Real-world project experience" }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Intro & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-primary">
                <User size={24} />
              </div>
              <h2 className="text-3xl font-display font-bold uppercase tracking-widest">About Me</h2>
            </div>
            
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              I'm a final-year Computer Science student with a deep passion for building 
              innovative digital solutions. My journey in tech started with a curiosity about 
              how things work, and it has evolved into a career focused on creating 
              impactful software.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 group hover:bg-primary/5"
                >
                  <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-xs text-white/50">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-full flex items-center gap-3 font-bold hover:bg-white/10 transition-all border-white/20"
            >
              <Download size={20} /> Download Resume
            </motion.button>
          </motion.div>

          {/* Right: Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <h3 className="text-2xl font-display font-bold mb-10 flex items-center gap-3">
              <GraduationCap className="text-primary" /> Education Journey
            </h3>

            <div className="space-y-10 relative">
              {/* Vertical Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent ml-4" />
              
              {education.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative pl-12"
                >
                  {/* Dot */}
                  <div className="absolute left-0 top-1.5 w-8 h-8 glass rounded-full flex items-center justify-center border-primary/30 ml-0">
                    <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                  </div>
                  
                  <div className="glass-card p-6">
                    <span className="text-xs font-bold text-primary mb-2 block tracking-widest uppercase">
                      {item.year}
                    </span>
                    <h4 className="text-xl font-bold mb-1">{item.degree}</h4>
                    <p className="text-white/60 text-sm mb-3">{item.institution}</p>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
