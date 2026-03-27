import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin, ExternalLink, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company: "Tech Solutions Inc.",
    location: "Remote",
    period: "June 2025 - August 2025",
    description: "Developed and maintained several client-facing web applications using React and Node.js. Improved application performance by 30% through code optimization and effective database management.",
    achievements: [
      "Built a real-time analytics dashboard for monitoring user engagement.",
      "Collaborated with the design team to implement a responsive UI/UX.",
      "Optimized API endpoints for faster data retrieval."
    ]
  },
  {
    title: "Open Source Contributor",
    company: "Various Projects",
    location: "GitHub",
    period: "Jan 2024 - Present",
    description: "Contributing to various open-source projects focused on web development and developer tools. Actively participating in code reviews and documentation improvements.",
    achievements: [
      "Fixed critical bugs in popular React component libraries.",
      "Improved documentation for several widely-used CLI tools.",
      "Mentored new contributors in the open-source community."
    ]
  },
  {
    title: "Web Development Lead",
    company: "University Coding Club",
    location: "Campus",
    period: "Aug 2023 - May 2024",
    description: "Led a team of 10+ students in developing the university's official event management portal. Organized workshops on modern web technologies and best practices.",
    achievements: [
      "Successfully launched the portal with over 5,000 active users.",
      "Conducted weekly workshops on React and Tailwind CSS.",
      "Managed project timelines and deliverables effectively."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            My <span className="text-gradient">Professional Journey</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A timeline of my professional experiences, internships, and leadership roles 
            in the tech community.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-10 h-10 glass rounded-full flex items-center justify-center -translate-x-1/2 z-20 border-primary/30 hidden md:flex">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 px-0 md:px-12">
                  <div className="glass-card p-8 group hover:border-primary/30 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 glass rounded-lg flex items-center justify-center text-primary">
                          <Briefcase size={20} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold font-display">{exp.title}</h3>
                          <p className="text-primary text-sm font-medium">{exp.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
                        <Calendar size={14} /> {exp.period}
                      </div>
                    </div>

                    <p className="text-white/60 text-sm mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-3">
                      {exp.achievements.map((ach, j) => (
                        <div key={j} className="flex items-start gap-3">
                          <CheckCircle2 size={16} className="text-accent mt-0.5 shrink-0" />
                          <span className="text-xs text-white/50 leading-relaxed">{ach}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/30 uppercase tracking-widest">
                        <MapPin size={12} /> {exp.location}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
