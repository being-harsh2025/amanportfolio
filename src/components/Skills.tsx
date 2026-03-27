import { motion } from "motion/react";
import { Code2, Database, Layout, Terminal, Cpu, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="text-primary" />,
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "TypeScript", level: 85 },
      { name: "Framer Motion", level: 80 }
    ]
  },
  {
    title: "Backend",
    icon: <Database className="text-secondary" />,
    skills: [
      { name: "Node.js / Express", level: 85 },
      { name: "PostgreSQL / MongoDB", level: 80 },
      { name: "Firebase", level: 85 },
      { name: "GraphQL", level: 70 }
    ]
  },
  {
    title: "Languages",
    icon: <Terminal className="text-accent" />,
    skills: [
      { name: "JavaScript", level: 95 },
      { name: "Python", level: 85 },
      { name: "Java", level: 80 },
      { name: "C++", level: 75 }
    ]
  },
  {
    title: "Tools & Others",
    icon: <Cpu className="text-white" />,
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "AWS", level: 70 },
      { name: "Figma", level: 80 }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            My <span className="text-gradient">Technical Arsenal</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency in various 
            technologies and tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 group hover:border-primary/30"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-display">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, j) => (
                  <div key={j}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      <span className="text-xs font-bold text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 + j * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
