import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-semibold text-sand">Projects</h2>
        <p className="mt-3 text-sand/70 max-w-2xl">
          Selected work across AI systems, backend platforms, and user-facing applications.
        </p>

        {featured ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-black/20 p-7 shadow-soft">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border border-white/10 bg-black/20 text-sand/80 text-sm">
              Featured Project <span className="h-2 w-2 rounded-full bg-clay" />
            </div>
            <div className="mt-4">
              <ProjectCard project={featured} />
            </div>
          </div>
        ) : null}

        <div className="mt-8 grid md:grid-cols-2 gap-5">
          {rest.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}