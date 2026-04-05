import { motion } from "framer-motion";

const groups = [
  {
    title: "Programming",
    items: ["Python", "JavaScript", "Java", "Kotlin", "SQL"],
  },
  {
    title: "Frameworks",
    items: ["React", "Django", "Streamlit", "Node.js", "TailwindCSS"],
  },
  {
    title: "AI / Data",
    items: ["Machine Learning", "NLP", "Transformers", "Data Processing", "Evaluation"],
  },
  {
    title: "Tools",
    items: ["Git", "Docker", "VS Code", "Jupyter", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-semibold text-sand">Skills</h2>
        <p className="mt-3 text-sand/70 max-w-2xl">
          A focused toolkit across AI, backend engineering, and modern frontend development.
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-5">
          {groups.map((g) => (
            <div
              key={g.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft"
            >
              <div className="text-sand font-semibold">{g.title}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full px-3 py-1 text-sm bg-black/25 border border-white/10 text-sand/80"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}