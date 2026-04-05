// src/components/Hero.jsx
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import LaptopShowcase from "./LaptopShowcase";

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 md:pt-20 md:pb-14">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* LEFT: Text */}
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/10 bg-white/5 text-sand/80 text-sm"
            >
              Available for roles • July graduate
              <span className="h-2 w-2 rounded-full bg-clay" />
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-sand"
            >
              Mostafa Fahmy
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-3 text-xl md:text-2xl text-sand/80"
            >
              AI Engineer & Full-Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-6 text-sand/70 leading-relaxed"
            >
              Artificial Intelligence Graduate | AI & Full-Stack Developer
              <br className="hidden sm:block" />
              UWE Bristol graduate experienced in building AI systems and full-stack applications focused on solving real-life problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="rounded-2xl px-5 py-3 bg-clay/90 hover:bg-clay text-ink font-semibold shadow-soft transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-2xl px-5 py-3 border border-white/10 bg-white/5 hover:bg-white/10 text-sand font-semibold transition"
              >
                Contact Me
              </a>
              <a
                href="#about"
                className="rounded-2xl px-5 py-3 border border-white/10 bg-moss/20 hover:bg-moss/30 text-sand font-semibold transition inline-flex items-center gap-2"
              >
                Learn more <ArrowDown size={18} />
              </a>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sand/80">
              <a
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition"
                href="mailto:mostafafahmy2005@gmail.com"
              >
                <Mail size={16} /> Email
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition"
                href="https://linkedin.com/in/mostafa-fahmy-868555261"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition"
                href="https://github.com/mofahmyyy778"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>

          {/* RIGHT: Interactive Laptop */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <LaptopShowcase />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}