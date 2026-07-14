"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Github } from "./icons"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"
import Image from "next/image"

type Category = "All" | "Web Design" | "Web Development" | "Full Stack"

const projects = [
  {
    title: "E-Commerce Experience",
    description: "A premium, minimalist e-commerce storefront focusing on fluid animations and high-conversion UX design.",
    tags: ["Figma", "UI/UX", "Prototyping"],
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    github: "#",
    live: "#"
  },
  {
    title: "SaaS Dashboard Redesign",
    description: "Complete visual overhaul of an enterprise analytics dashboard to improve usability and data hierarchy.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop",
    github: "#",
    live: "#"
  },
  {
    title: "Modern Real Estate Platform",
    description: "Full-stack property listing platform with advanced search, interactive maps, and user authentication.",
    tags: ["MERN Stack", "Redux", "Stripe", "Tailwind"],
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
    github: "#",
    live: "#"
  },
  {
    title: "Creative Agency Portfolio",
    description: "A highly interactive portfolio website for a digital agency featuring custom cursors and scroll-triggered reveals.",
    tags: ["Next.js", "TypeScript", "GSAP"],
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1540317580384-e5d43867caa6?q=80&w=800&auto=format&fit=crop",
    github: "#",
    live: "#"
  }
]

const categories: Category[] = ["All", "Web Design", "Web Development", "Full Stack"]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("All")

  const filteredProjects = projects.filter(project => 
    activeCategory === "All" || project.category === activeCategory
  )

  return (
    <Section id="projects">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="mb-8 md:mb-12"
      >
        <h2 className="text-4xl font-bold tracking-tight">Featured Projects</h2>
        <p className="text-muted-foreground mt-2 text-lg">A selection of my recent design and development work.</p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-10"
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
              activeCategory === category 
                ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
                : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
              className="h-full"
            >
              <Card className="group overflow-hidden flex flex-col h-full border-white/5 bg-[#050505] hover:border-white/20 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                {/* Project Image Container */}
                <div className="w-full h-56 md:h-64 relative overflow-hidden bg-black">
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-80" />
                  
                  {/* Category Badge overlay */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-xs font-medium text-white/90">
                    {project.category}
                  </div>
                </div>
                
                <CardContent className="p-8 flex-1 flex flex-col relative z-10 -mt-8">
                  <h3 className="text-2xl font-bold mb-3 text-white/90 group-hover:text-white transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 text-white/70 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.github} 
                      className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-colors border border-white/5"
                    >
                      <Github className="w-4 h-4" /> Code
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.live} 
                      className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-white text-black hover:bg-white/90 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </motion.a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  )
}
