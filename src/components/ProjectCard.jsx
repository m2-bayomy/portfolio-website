import { ArrowUpRight, Github } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, subtitle, tags, description, links, highlights } = project;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft hover:translate-y-[-2px] transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sand font-semibold text-lg">{title}</div>
          <div className="mt-1 text-sand/70 text-sm">{subtitle}</div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl px-3 py-2 bg-black/25 border border-white/10 text-sand/80 hover:bg-black/35 transition inline-flex items-center gap-2 text-sm"
          >
            <Github size={16} /> Code
          </a>
          <a
            href={links.demo}
            className="rounded-xl px-3 py-2 bg-clay/90 hover:bg-clay text-ink font-semibold transition inline-flex items-center gap-2 text-sm"
          >
            Demo <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <p className="mt-4 text-sand/75 leading-relaxed">{description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full px-3 py-1 text-xs bg-moss/25 border border-white/10 text-sand/80"
          >
            {t}
          </span>
        ))}
      </div>

      {highlights?.length ? (
        <ul className="mt-5 space-y-2 text-sm text-sand/70">
          {highlights.map((h) => (
            <li key={h}>• {h}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}