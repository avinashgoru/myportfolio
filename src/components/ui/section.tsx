"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"

interface SectionProps extends HTMLMotionProps<"section"> {
  id: string
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={cn("py-[64px] md:py-[80px] lg:py-[120px] w-full max-w-7xl mx-auto px-4 md:px-8", className)}
        {...props}
      >
        {children}
      </motion.section>
    )
  }
)
Section.displayName = "Section"

export { Section }
