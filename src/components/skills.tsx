"use client"

import { motion, Variants } from "framer-motion"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    title: "Full Stack Development",
    skills: ["MongoDB", "Express.js", "React", "Node.js"]
  },
  {
    title: "Design Tools",
    skills: ["Figma", "Canva"]
  },
  {
    title: "Animation & Interaction",
    skills: ["Framer", "Modern UI Interactions", "Responsive Design"]
  },
  {
    title: "Creative Skills",
    skills: ["Website Design", "Logo Design", "Marketing Materials", "Branding Concepts"]
  }
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const chipVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 20 }
  },
}

export function Skills() {
  return (
    <Section id="tech-stack">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-4xl font-bold tracking-tight">Tech Stack</h2>
        <p className="text-muted-foreground mt-2 text-lg">Technologies and tools I use to build scalable applications.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 200, damping: 20 }}
            className="h-full"
          >
            <Card className="h-full bg-[#050505] border-white/5 hover:border-white/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] flex flex-col">
              <CardContent className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-6 text-white/90">{category.title}</h3>
                
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className="flex flex-wrap gap-3 mt-auto"
                >
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={chipVariants}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white hover:border-white/20 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
