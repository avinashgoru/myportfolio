"use client"

import { motion, Variants } from "framer-motion"
import { Mail, FileText, ArrowRight, Code2 } from "lucide-react"
import { Github, Linkedin } from "./icons"
import { Section } from "./ui/section"
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  },
}

const floatingBadgeVariants: Variants = {
  initial: { y: 0 },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
    }
  }
}

export function Hero() {
  return (
    <Section id="home" className="min-h-screen flex items-center pt-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col space-y-8"
        >
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Avinash Goru</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground font-medium flex items-center gap-2 flex-wrap">
              <Code2 className="w-5 h-5" /> Creative Developer 
              <span className="hidden md:inline text-border">&amp;</span>
              Web Designer
            </h2>
          </motion.div>
          
          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            B.Tech CSE Student helping startups, businesses, and individuals create modern websites, strong digital identities, and user-focused experiences.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-6">
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground bg-foreground text-background hover:bg-foreground/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] h-12 px-8 gap-2"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground border border-border bg-background hover:bg-muted/10 hover:border-muted-foreground/30 h-12 px-8 gap-2"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </motion.a>
          </motion.div>

          <motion.div variants={containerVariants} className="flex items-center gap-4 pt-6 border-t border-border/50">
            {[
              { icon: Github, href: "https://github.com/avinash675", label: "Visit Avinash Goru GitHub Profile", title: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/avinash-goru/", label: "Visit Avinash Goru LinkedIn Profile", title: "LinkedIn" },
            ].map((social, index) => (
              <motion.a 
                key={index}
                variants={itemVariants}
                href={social.href}
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label={social.label} 
                title={social.title}
                className="p-3 rounded-full border border-border bg-muted/5 hover:bg-white/10 hover:border-white/20 transition-all text-muted-foreground hover:text-white"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
            <motion.a 
              variants={itemVariants}
              href="mailto:avinashgoru26@gmail.com" 
              aria-label="Send Email to Avinash Goru" 
              title="Email"
              className="p-3 rounded-full border border-border bg-muted/5 hover:bg-white/10 hover:border-white/20 transition-all text-muted-foreground hover:text-white"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 200, damping: 25 }}
          className="relative flex justify-center lg:justify-end mt-12 lg:mt-0"
        >
          <div className="relative w-72 h-72 md:w-[400px] md:h-[400px]">
            {/* Glowing Accent */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-white/5 rounded-full blur-[80px] opacity-70" />
            
            {/* Profile Image Container */}
            <div className="relative w-full h-full rounded-full border-[6px] border-[#111] bg-[#050505] overflow-hidden flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.05)] z-10 group">
              {/* Replace with actual image in production */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent z-10 pointer-events-none" />
              <div className="text-muted-foreground text-sm font-mono flex flex-col items-center gap-3 transition-transform duration-500 group-hover:scale-110">
                <div className="w-20 h-20 border border-dashed border-muted-foreground/50 rounded-full flex items-center justify-center bg-muted/10">
                  <Code2 className="w-8 h-8 opacity-50" />
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              variants={floatingBadgeVariants}
              initial="initial"
              animate="animate"
              className="absolute -top-6 -right-6 z-20"
            >
              <div className="px-4 py-2 rounded-2xl border border-white/10 bg-black/80 backdrop-blur-md shadow-xl text-xs font-medium text-white flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open to Work
              </div>
            </motion.div>

            <motion.div 
              variants={floatingBadgeVariants}
              initial="initial"
              animate="animate"
              style={{ animationDelay: "1.5s" }}
              className="absolute -bottom-8 -left-8 z-20"
            >
              <div className="px-4 py-2 rounded-2xl border border-white/10 bg-black/80 backdrop-blur-md shadow-xl text-xs font-medium text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-white/70" />
                Web Design & Dev
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
