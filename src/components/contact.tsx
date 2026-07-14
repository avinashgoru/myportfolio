"use client"

import { motion } from "framer-motion"
import { Mail, CheckCircle2 } from "lucide-react"
import { Github, Linkedin } from "./icons"
import { Section } from "./ui/section"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { useState } from "react"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const message = formData.get("message") as string

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setIsSubmitted(true)
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        setError(data.error || "Something went wrong. Please try again.")
      }
    } catch (err) {
      setError("Failed to send message. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Let&apos;s Build Something Amazing Together</h2>
          <p className="text-muted-foreground mt-3 text-lg">Whether it&apos;s a freelance project, an internship, or just a chat—I&apos;d love to hear from you.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Left: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1, type: "spring", stiffness: 200, damping: 20 }}
          className="lg:col-span-3 h-full"
        >
          <Card className="h-full relative overflow-hidden transition-colors hover:border-muted/80 hover:shadow-[0_10px_30px_-15px_rgba(255,255,255,0.05)]">
            <CardContent className="p-6 md:p-8 relative z-10 bg-[#050505]">
              {!isSubmitted ? (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
                      {error}
                    </div>
                  )}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-white/50 transition-all focus:bg-[#0f0f0f] disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="hello@example.com"
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-white/50 transition-all focus:bg-[#0f0f0f] disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your project, internship opportunity, or collaboration."
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 bg-[#0a0a0a] border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-white/50 transition-all focus:bg-[#0f0f0f] resize-none disabled:opacity-50"
                    />
                  </div>
                  <Button size="lg" className="w-full rounded-lg mt-2" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full min-h-[350px] text-center space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" />
                  </motion.div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-muted-foreground">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Right: Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
          className="lg:col-span-2 h-full"
        >
          <Card className="bg-[#050505] border-white/5 hover:border-white/10 transition-colors h-full">
            <CardContent className="p-6 md:p-10 flex flex-col justify-center h-full space-y-10">
              <div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Have a project idea or an internship opportunity?<br />
                  <span className="text-foreground font-medium mt-2 inline-block">I&apos;d love to discuss how I can help build modern digital experiences.</span>
                </p>
              </div>

              <div className="space-y-6 pt-4">
                <motion.a href="mailto:avinashgoru26@gmail.com" whileHover={{ x: 5 }} className="flex items-center gap-4 transition-transform group">
                  <div className="p-3 bg-muted/10 rounded-full text-muted-foreground group-hover:bg-white/10 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">Email</h4>
                    <p className="text-foreground text-sm mt-0.5">avinashgoru26@gmail.com</p>
                  </div>
                </motion.a>

                <motion.a href="https://www.linkedin.com/in/avinash-goru/" target="_blank" rel="noopener noreferrer" whileHover={{ x: 5 }} className="flex items-center gap-4 transition-transform group">
                  <div className="p-3 bg-muted/10 rounded-full text-muted-foreground group-hover:bg-white/10 group-hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">LinkedIn</h4>
                    <p className="text-foreground text-sm mt-0.5">linkedin.com/in/avinash-goru</p>
                  </div>
                </motion.a>

                <motion.a href="https://github.com/avinash675" target="_blank" rel="noopener noreferrer" whileHover={{ x: 5 }} className="flex items-center gap-4 transition-transform group">
                  <div className="p-3 bg-muted/10 rounded-full text-muted-foreground group-hover:bg-white/10 group-hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">GitHub</h4>
                    <p className="text-foreground text-sm mt-0.5">github.com/avinash675</p>
                  </div>
                </motion.a>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Section>
  )
}
