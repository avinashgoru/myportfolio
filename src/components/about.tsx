"use client"

import { motion } from "framer-motion"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"
import { Quote } from "lucide-react"

const features = [
  {
    number: "01",
    title: "Learning & Building",
    description: "Constantly exploring new technologies and building projects to solidify my understanding."
  },
  {
    number: "02",
    title: "Solving Real Problems",
    description: "Applying theoretical knowledge to create practical solutions that make an impact."
  },
  {
    number: "03",
    title: "Continuous Improvement",
    description: "Always seeking feedback and looking for ways to optimize my code and architecture."
  }
]

export function About() {
  return (
    <Section id="about" className="space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
      >
        <h2 className="text-4xl font-bold tracking-tight mb-12">About Me</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Content Column */}
          <div className="lg:col-span-7 space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              I am a B.Tech 3rd Year Computer Science student who combines design thinking with development skills to create professional digital experiences. My journey has been fueled by a relentless curiosity for how things work under the hood and a drive to build scalable, beautiful web applications.
            </p>
            <p>
              I enjoy connecting the dots across the entire technology stack—from crafting intuitive, user-focused interfaces to designing robust backend architectures. For me, web development isn&apos;t just about writing code; it&apos;s about creating solutions that solve real problems and establish strong digital identities for businesses and individuals.
            </p>
          </div>

          {/* Highlight/Callout Column */}
          <div className="lg:col-span-5">
            <Card className="bg-[#050505] border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Quote className="w-24 h-24" />
              </div>
              <CardContent className="p-8 relative z-10">
                <h3 className="text-xl font-semibold text-white/90 mb-4">Current Focus</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I am actively seeking internship opportunities and freelance projects where I can contribute my skills, collaborate with visionary teams, and deliver impactful digital products.
                </p>
                <ul className="grid grid-cols-1 gap-4 text-white/80 font-medium">
                  <li className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-white/40" /> 
                    Web Design & User Experience
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-white/40" /> 
                    Full Stack Web Development
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-white/40" /> 
                    Creative Problem Solving
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 200, damping: 20 }}
            className="h-full"
          >
            <Card className="h-full bg-[#050505] border-white/5 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] group flex flex-col">
              <CardContent className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-6xl font-light text-white/5 mb-6 block transition-colors group-hover:text-white/10">{feature.number}</span>
                  <h3 className="text-xl font-bold text-white/90 mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
