import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/10 bg-white/5 p-7 md:p-10 shadow-soft"
      >
        <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-sand">About</h2>
            <p className="mt-4 text-sand/75 leading-relaxed max-w-2xl">
              I am a final-year Artificial Intelligence student at the University of the West of
              England (UWE Bristol) with a focus on building practical AI systems and modern
              full-stack applications.
            </p>
            <p className="mt-4 text-sand/75 leading-relaxed max-w-2xl">
              I enjoy designing clean architectures, solving technical challenges, and turning
              complex ideas into software that feels polished and usable. My recent work includes
              NLP pipelines, Django marketplace systems, Android apps, and ML model development.
            </p>
          </div>

          <div className="w-full md:w-[340px] rounded-2xl border border-white/10 bg-black/20 p-5">
            <div className="text-sand font-semibold">Quick Facts</div>
            <ul className="mt-3 space-y-2 text-sm text-sand/70">
              <li>• Education: BSc Artificial Intelligence (UWE Bristol)</li>
              <li>• Based in the UK (4 years)</li>
              <li>• Strengths: AI pipelines + backend + UI polish</li>
              <li>• Interests: NLP, product engineering, automation</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}