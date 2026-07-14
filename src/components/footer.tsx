// cspell:ignore Avinash Goru avinashgoru
import { Mail } from "lucide-react"
import { Github, Linkedin } from "./icons"

export function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Avinash Goru. All rights reserved.
        </p>
        
        <div className="flex items-center gap-4 text-muted-foreground">
          <a href="https://github.com/avinash675" target="_blank" rel="noopener noreferrer" aria-label="Visit Avinash Goru GitHub Profile" title="GitHub" className="hover:text-foreground transition-colors">
            <Github className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/avinash-goru/" target="_blank" rel="noopener noreferrer" aria-label="Visit Avinash Goru LinkedIn Profile" title="LinkedIn" className="hover:text-foreground transition-colors">
            <Linkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:avinashgoru26@gmail.com" aria-label="Send Email to Avinash Goru" title="Email" className="hover:text-foreground transition-colors">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
