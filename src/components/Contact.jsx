import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/10 bg-white/5 p-7 md:p-10 shadow-soft"
      >
        <h2 className="text-2xl md:text-3xl font-semibold text-sand">Contact</h2>
        <p className="mt-3 text-sand/70 max-w-2xl">
          If you’d like to collaborate, discuss opportunities, or learn more about my work, feel free to reach out.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="mailto:mostafafahmy2005@gmail.com"
            className="rounded-2xl px-5 py-3 bg-clay/90 hover:bg-clay text-ink font-semibold shadow-soft transition inline-flex items-center gap-2"
          >
            <Mail size={18} /> mostafafahmy2005@gmail.com
          </a>

          <a
            href="https://linkedin.com/in/mostafa-fahmy-868555261"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl px-5 py-3 border border-white/10 bg-white/5 hover:bg-white/10 text-sand font-semibold transition inline-flex items-center gap-2"
          >
            <Linkedin size={18} /> LinkedIn
          </a>

          <a
            href="https://github.com/mofahmyyy778"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl px-5 py-3 border border-white/10 bg-white/5 hover:bg-white/10 text-sand font-semibold transition inline-flex items-center gap-2"
          >
            <Github size={18} /> GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}