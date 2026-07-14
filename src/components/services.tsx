"use client"

import { motion } from "framer-motion"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"
import { Palette, Code2, Database, Smartphone, PenTool, Image as ImageIcon } from "lucide-react"

const services = [
  {
    icon: Palette,
    title: "Website Design",
    description: "Modern, clean, user-focused website designs built with strong visual hierarchy."
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Fast, responsive, and scalable websites using modern technologies."
  },
  {
    icon: Database,
    title: "MERN Stack Development",
    description: "Full-stack web applications using MongoDB, Express.js, React, and Node.js."
  },
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description: "Pixel-perfect experiences across desktop, tablet, and mobile devices."
  },
  {
    icon: PenTool,
    title: "Logo Design",
    description: "Minimal and memorable logos for personal brands and businesses."
  },
  {
    icon: ImageIcon,
    title: "Marketing Assets",
    description: "Social media graphics, promotional materials, and digital branding assets."
  }
]

export function Services() {
  return (
    <Section id="services" className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
        className="flex flex-col items-center text-center max-w-3xl mx-auto"
      >
        <h2 className="text-4xl font-bold tracking-tight mb-4">Services</h2>
        <p className="text-muted-foreground text-lg">
          Comprehensive digital solutions tailored to help you build a strong online presence and achieve your goals.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 200, damping: 20 }}
            className="h-full"
          >
            <Card className="h-full bg-[#050505] border-white/5 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] group flex flex-col">
              <CardContent className="p-8 flex-1 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-white/80 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white/90 mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
