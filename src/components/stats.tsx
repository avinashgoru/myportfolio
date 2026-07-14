"use client"

import { motion, useMotionValue, useSpring, useInView } from "framer-motion"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"
import { BookOpen, Code, Briefcase, GraduationCap } from "lucide-react"
import { useEffect, useRef } from "react"

function AnimatedCounter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  })

  useEffect(() => {
    if (inView) {
      motionValue.set(value)
    }
  }, [motionValue, inView, value])

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(Math.round(latest)) + suffix
      }
    })
  }, [springValue, suffix])

  return <span ref={ref}>0{suffix}</span>
}

const stats = [
  {
    icon: <GraduationCap className="w-5 h-5 mb-3 text-muted-foreground" />,
    value: 3,
    suffix: "rd Year",
    label: "Student"
  },
  {
    icon: <BookOpen className="w-5 h-5 mb-3 text-muted-foreground" />,
    value: 5,
    suffix: "+",
    label: "Projects"
  },
  {
    icon: <Briefcase className="w-5 h-5 mb-3 text-muted-foreground" />,
    value: 0,
    textValue: "Open To",
    label: "Internship"
  },
  {
    icon: <Code className="w-5 h-5 mb-3 text-muted-foreground" />,
    value: 0,
    textValue: "MERN Stack",
    label: "Developer"
  }
]

export function Stats() {
  return (
    <Section id="stats" className="py-10 md:py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="h-full"
          >
            <Card className="h-full flex flex-col items-center justify-center text-center py-8 hover:bg-muted/5 transition-colors border-border/50 hover:border-border">
              <CardContent className="p-0 flex flex-col items-center justify-center">
                {stat.icon}
                <div className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
                  {stat.textValue ? stat.textValue : <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
