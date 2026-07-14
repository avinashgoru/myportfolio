"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "/resume.pdf", isExternal: true },
]

export function Navbar() {
  const [active, setActive] = React.useState("Home")

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            const item = navItems.find((nav) => nav.href === `#${id}`)
            if (item) {
              setActive(item.name)
            }
          }
        })
      },
      {
        rootMargin: "-20% 0px -60% 0px", // triggers when section enters the top/middle of the viewport
        threshold: 0,
      }
    )

    navItems.forEach((item) => {
      if (!item.isExternal) {
        const id = item.href.replace('#', '')
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav className="flex items-center gap-2 md:gap-6 rounded-full border border-border bg-background/80 px-2 md:px-4 py-2 backdrop-blur-md shadow-sm pointer-events-auto max-w-full">
        {/* Scrollable on small screens */}
        <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex items-center gap-1 md:gap-2 px-2">
            {navItems.map((item) => (
              <li key={item.name} className="flex-shrink-0">
                <a
                  href={item.href}
                  onClick={() => {
                    if (!item.isExternal) {
                      setActive(item.name)
                    }
                  }}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  aria-current={active === item.name ? "page" : undefined}
                  className={cn(
                    "relative block px-3 py-1.5 text-sm font-medium transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground rounded-full",
                    active === item.name ? "text-foreground" : "text-muted"
                  )}
                >
                  {active === item.name && (
                    <motion.div
                      layoutId="navbar-active"
                      className="absolute inset-0 rounded-full bg-muted/20"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="h-4 w-px bg-border hidden md:block shrink-0" />
        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background shrink-0"
        >
          Let&apos;s Connect
        </a>
      </nav>
    </motion.header>
  )
}
