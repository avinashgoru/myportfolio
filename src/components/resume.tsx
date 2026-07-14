"use client"

import { motion } from "framer-motion"
import { FileText, Code2, LayoutTemplate, Database, Users, Sparkles } from "lucide-react"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"

const whatIBring = [
  {
    icon: Code2,
    title: "Full Stack MERN",
    description: "End-to-end development using MongoDB, Express, React, and Node.js."
  },
  {
    icon: LayoutTemplate,
    title: "Responsive UI/UX",
    description: "Pixel-perfect implementation of Figma designs that look great on any device."
  },
  {
    icon: Database,
    title: "REST APIs",
    description: "Designing and building secure, scalable, and well-documented backend services."
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Strong communication skills and experience with Git workflows in team settings."
  },
  {
    icon: Sparkles,
    title: "Clean Architecture",
    description: "Writing maintainable, modular, and performant code following best practices."
  },
  {
    icon: FileText,
    title: "Continuous Learning",
    description: "Quick adapter to new tools, frameworks, and modern web development paradigms."
  }
]

export function Resume() {
  return (
    <Section id="resume" className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="text-4xl font-bold tracking-tight mb-2">Resume & Impact</h2>
          <p className="text-muted-foreground text-lg">A quick overview of what I bring to the table.</p>
        </div>
        <motion.a 
          href="/resume.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground bg-foreground text-background hover:bg-foreground/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] h-12 px-8 gap-2 w-full md:w-auto"
        >
          <FileText className="w-4 h-4" />
          View Resume
        </motion.a>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Summary */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 200, damping: 20 }}
          className="lg:col-span-4 h-full"
        >
          <Card className="h-full bg-[#050505] border-white/5 hover:border-white/20 transition-colors hover:shadow-[0_0_30px_rgba(255,255,255,0.03)]">
            <CardContent className="p-8 space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-white/80" />
              </div>
              <h3 className="text-2xl font-bold text-white/90">Professional Summary</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Highly motivated 3rd Year B.Tech Computer Science student with a strong foundation in Full Stack Web Development, specializing in the MERN Stack. 
                </p>
                <p>
                  Experienced in building scalable and responsive web applications from scratch. Passionate about writing clean, maintainable code and solving complex real-world problems.
                </p>
                <p>
                  Currently seeking internship roles where I can contribute to impactful projects, learn from experienced engineering teams, and further refine my software development skills.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right: What I Bring Grid */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
          className="lg:col-span-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            {whatIBring.map((item, index) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.2 + (index * 0.1) }}
                className="h-full"
              >
                <Card className="h-full bg-[#050505] border-white/5 hover:bg-white/5 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-white/5 text-white/70">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white/90 mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
