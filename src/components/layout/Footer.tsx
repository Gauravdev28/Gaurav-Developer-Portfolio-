import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-foreground/5 py-8 sm:py-10">
      <div className="mx-auto flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left px-4 sm:px-6">
        <p className="text-xs text-foreground/50 leading-relaxed">
          © {new Date().getFullYear()} {site.name}. Crafted with React, Three.js &amp; care.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <a href={`mailto:${site.email}`} className="grid h-9 w-9 place-items-center rounded-lg glass hover:glow-blue" aria-label="Email">
            <Mail className="h-4 w-4" />
          </a>
          <a href={site.github} className="grid h-9 w-9 place-items-center rounded-lg glass hover:glow-blue" aria-label="GitHub">
            <Github className="h-4 w-4" />
          </a>
          <a href={site.linkedin} className="grid h-9 w-9 place-items-center rounded-lg glass hover:glow-blue" aria-label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
