import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50",
        scrolled
          ? "backdrop-blur bg-black/30 border-b border-white/10"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-xl bg-moss/40 border border-white/10 grid place-items-center shadow-soft">
            <span className="text-sand font-semibold">M</span>
          </span>
          <div className="leading-tight">
            <div className="text-sand font-semibold">Mostafa Fahmy</div>
            <div className="text-[12px] text-sand/60">AI Engineer & Full-Stack Developer</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="text-sand/70 hover:text-sand transition text-sm"
            >
              {it.label}
            </a>
          ))}
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-clay/90 hover:bg-clay text-ink font-semibold text-sm transition shadow-soft"
          >
            View Projects <ArrowUpRight size={16} />
          </a>
        </nav>

        <a
          href="#projects"
          className="md:hidden inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-clay/90 hover:bg-clay text-ink font-semibold text-sm transition shadow-soft"
        >
          Projects <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}