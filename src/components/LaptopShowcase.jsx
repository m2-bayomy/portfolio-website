import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Circle } from "lucide-react";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export default function LaptopShowcase() {
  const items = useMemo(
    () => [
      {
        title: "Ehkeely",
        subtitle: "AI story → expressive audiobook pipeline",
        tags: ["NLP", "Emotion", "TTS", "Streamlit"],
        accent: "from-clay/30 to-moss/30",
        bullets: [
          "Dialogue parsing & speaker inference",
          "Per-line emotion detection",
          "Voice assignment + audio stitching",
        ],
      },
      {
        title: "Bristol FFOD Marketplace",
        subtitle: "Multi-vendor Django marketplace",
        tags: ["Django", "PostgreSQL", "Docker"],
        accent: "from-moss/35 to-clay/20",
        bullets: [
          "Producer dashboard & suborders",
          "Status timeline + filtering/search",
          "Delivery-date sorting & ops-ready UI",
        ],
      },
      {
        title: "IRDB App",
        subtitle: "Android restaurant ratings & map discovery",
        tags: ["Kotlin", "Firebase", "Maps"],
        accent: "from-clay/25 to-moss/35",
        bullets: ["Ratings & reviews", "Search/sort UX", "Nearest restaurants map"],
      },
      {
        title: "BookBridge",
        subtitle: "Peer-to-peer marketplace with social reading",
        tags: ["Next.js", "Supabase", "Marketplace"],
        accent: "from-moss/35 to-clay/25",
        bullets: [
          "Auth + profile support",
          "Book discovery, listings, and detail flows",
          "Social feed and chat inbox",
        ],
      },
      {
        title: "El-Leithy Website",
        subtitle: "Modern brand site + gallery",
        tags: ["React", "UI", "Responsive"],
        accent: "from-moss/30 to-clay/30",
        bullets: ["Gallery experience", "Brand-driven layout", "Mobile-first polish"],
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);
  const rafRef = useRef(null);

  // Auto-rotate screen content
  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % items.length), 3500);
    return () => clearInterval(id);
  }, [items.length]);

  // Mouse parallax tilt
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; // 0..1
      const py = (e.clientY - r.top) / r.height; // 0..1

      const rotY = clamp((px - 0.5) * 12, -8, 8); // left/right
      const rotX = clamp(-(py - 0.5) * 10, -7, 7); // up/down
      const tx = clamp((px - 0.5) * 10, -8, 8);
      const ty = clamp((py - 0.5) * 10, -8, 8);

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${tx}px, ${ty}px, 0)`;
      });
    };

    const onLeave = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      el.style.transform =
        "perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0px,0px,0px)";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const current = items[active];

  return (
    <div className="relative">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-10 -right-16 h-72 w-72 rounded-full bg-clay/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-moss/25 blur-3xl" />

      <div
        ref={wrapRef}
        className="relative transition-transform duration-150 ease-out will-change-transform"
      >
        {/* Laptop top (screen) */}
        <div className="rounded-[28px] border border-white/10 bg-white/5 shadow-soft overflow-hidden">
          {/* top bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-clay/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>

            <div className="text-[12px] text-sand/70">mostafa-fahmy.dev</div>

            <div className="flex items-center gap-1 text-sand/50">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="p-1"
                  aria-label={`Go to slide ${i + 1}`}
                >
                  <Circle size={10} className={i === active ? "fill-clay text-clay" : "text-sand/35"} />
                </button>
              ))}
            </div>
          </div>

          {/* Screen content */}
          <div className="relative p-5 md:p-6">
            {/* animated background gradient inside screen */}
            <div
              className={[
                "absolute inset-0 bg-gradient-to-br opacity-70",
                current.accent,
              ].join(" ")}
            />
            <div className="absolute inset-0 bg-black/30" />

            {/* content */}
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sand font-semibold text-lg">{current.title}</div>
                  <div className="mt-1 text-sand/75 text-sm">{current.subtitle}</div>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span className="rounded-full px-3 py-1 text-xs bg-black/35 border border-white/10 text-sand/80">
                    Featured Preview
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {current.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-3 py-1 text-xs bg-black/35 border border-white/10 text-sand/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-2 text-sm text-sand/75">
                {current.bullets.map((b) => (
                  <div key={b} className="rounded-2xl bg-black/25 border border-white/10 px-4 py-3">
                    {b}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div className="text-xs text-sand/55">Auto-rotates • Click dots to switch</div>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-clay/90 hover:bg-clay text-ink font-semibold text-sm transition"
                >
                  View projects <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Laptop base (keyboard deck) */}
        <div className="mx-auto mt-3 h-10 w-[92%] rounded-b-[30px] rounded-t-[18px] border border-white/10 bg-white/5 shadow-soft relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/5 to-black/30" />
          <div className="absolute left-1/2 -translate-x-1/2 top-1.5 h-1.5 w-20 rounded-full bg-black/30 border border-white/10" />
        </div>
      </div>
    </div>
  );
}
