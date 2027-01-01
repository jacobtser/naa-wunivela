"use client";

import { AnimatePresence, motion } from "motion/react";
import { BookOpen, Briefcase, Check, GraduationCap, HeartHandshake, Play, Sprout, Users, HandHeart, Globe2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IMPACT_AREAS, IMPACT_STATS, STORY, SUPPORTERS, TEAM, type SocialKey } from "@/lib/data";
import { VideoModal } from "../video-modal";
import { Img } from "../ui/img";
import { Counter, EASE } from "../ui/motion";
import { Testimonials } from "./voices";
import { SOCIAL_LABEL, SocialIcon } from "../ui/social";

const TABS = [
  { id: "story", label: "Our Story", icon: BookOpen },
  { id: "team", label: "Our Team", icon: Users },
  { id: "impact", label: "Our Impact", icon: Globe2 },
  { id: "supporters", label: "Our Supporters", icon: HandHeart },
] as const;
type Tab = (typeof TABS)[number]["id"];

function StoryPanel() {
  const [video, setVideo] = useState(false);
  const [more, setMore] = useState(false);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div>
        <h3 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-tight">
          From Ghana <span className="gold-text italic">with love</span>
        </h3>
        <p className="mt-4 text-lg font-semibold leading-relaxed text-ink">{STORY.intro}</p>
        <p className={"mt-3 leading-relaxed text-ink-2 " + (more ? "" : "line-clamp-3")}>{STORY.paragraphs[0]}</p>
        <AnimatePresence initial={false}>
          {more && (
            <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pt-3 leading-relaxed text-ink-2">
              {STORY.paragraphs[1]}
            </motion.p>
          )}
        </AnimatePresence>
        <button onClick={() => setMore((m) => !m)} className="mt-3 text-sm font-bold text-gold-deep underline-offset-4 hover:underline" aria-expanded={more}>
          {more ? "Show less" : "Read more"}
        </button>

        <ol className="relative mt-7 grid gap-3 sm:grid-cols-3">
          {STORY.timeline.map((m, i) => (
            <motion.li
              key={m.year}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: EASE }}
              className="rounded-[20px] border border-line bg-bg p-4"
            >
              <span className="gold-text font-display text-2xl font-extrabold italic">{m.year}</span>
              <p className="mt-1 font-bold leading-tight">{m.title}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{m.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="relative grid grid-cols-5 grid-rows-2 gap-3 lg:h-[460px]">
        <motion.div initial={{ clipPath: "inset(0 0 100% 0 round 24px)" }} animate={{ clipPath: "inset(0 0 0% 0 round 24px)" }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }} className="relative col-span-5 row-span-1 min-h-[200px] overflow-hidden rounded-[24px] sm:col-span-3 sm:row-span-2">
          <Img src="/images/women-collective.webp" alt="Our women collectives" className="absolute inset-0 size-full object-cover" />
          <button onClick={() => setVideo(true)} className="group absolute inset-0 grid place-items-center bg-black/25 transition hover:bg-black/35" aria-label="Play our story video">
            <span className="relative grid size-16 place-items-center rounded-full bg-white text-cocoa shadow-2xl transition group-hover:scale-110">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
              <Play className="relative ml-1 size-6 fill-current" />
            </span>
            <span className="absolute bottom-4 left-4 right-4 text-left text-sm font-bold text-white drop-shadow">Watch our journey from farm to finished product</span>
          </button>
        </motion.div>
        <motion.div initial={{ clipPath: "inset(100% 0 0 0 round 24px)" }} animate={{ clipPath: "inset(0% 0 0 0 round 24px)" }} transition={{ duration: 1, delay: 0.15, ease: [0.76, 0, 0.24, 1] }} className="relative col-span-5 hidden min-h-[160px] overflow-hidden rounded-[24px] sm:col-span-2 sm:block">
          <Img src="/images/borehole-kids.webp" alt="Children at the repaired borehole" className="absolute inset-0 size-full object-cover" />
        </motion.div>
        <motion.div initial={{ clipPath: "inset(100% 0 0 0 round 24px)" }} animate={{ clipPath: "inset(0% 0 0 0 round 24px)" }} transition={{ duration: 1, delay: 0.25, ease: [0.76, 0, 0.24, 1] }} className="relative col-span-5 hidden min-h-[160px] overflow-hidden rounded-[24px] sm:col-span-2 sm:block">
          <Img src="/images/woman-pan.webp" alt="A woman from the collective carrying a basin" className="absolute inset-0 size-full object-cover" />
        </motion.div>
      </div>
      <VideoModal open={video} onClose={() => setVideo(false)} />
      <div className="border-t border-line pt-8 lg:col-span-2">
        <Testimonials />
      </div>
    </div>
  );
}

const STAT_ICONS = [Users, Sprout, Briefcase, GraduationCap];

function ImpactPanel() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {IMPACT_STATS.map((s, i) => {
          const Icon = STAT_ICONS[i];
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.6, ease: EASE }} className="rounded-[22px] bg-cocoa p-5 text-cream">
              <Icon className="size-5 text-honey" />
              <Counter to={s.value} className="mt-3 block font-display text-[clamp(2.2rem,4vw,3.2rem)] font-extrabold leading-none tabular-nums" />
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-cream/65">{s.label}</span>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {IMPACT_AREAS.map((a, i) => (
          <motion.article key={a.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: EASE }} className="group overflow-hidden rounded-[22px] border border-line bg-bg">
            <div className="aspect-[16/9] overflow-hidden">
              <Img src={a.image} alt={a.title} className="size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
            </div>
            <div className="p-5">
              <h4 className="text-lg font-bold leading-tight">{a.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{a.text}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {a.points.map((pt) => (
                  <li key={pt} className="chip gap-1 !text-[0.7rem]">
                    <Check className="size-3 text-leaf" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function TeamPanel() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {TEAM.map((m, i) => (
        <motion.article key={m.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.6, ease: EASE }} className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-bg sm:flex-row">
          <div className="aspect-square shrink-0 overflow-hidden sm:aspect-auto sm:w-[38%]">
            <Img src={m.image} alt={m.name} className="size-full object-cover object-top transition-transform duration-[1.1s] ease-out-expo group-hover:scale-110" />
          </div>
          <div className="flex flex-1 flex-col p-4">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-deep">{m.role}</p>
            <h4 className="mt-1 font-bold leading-tight sm:text-lg">{m.name}</h4>
            <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-ink-2 sm:line-clamp-3 sm:text-sm">{m.bio}</p>
            {m.social && (
              <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                {(Object.entries(m.social) as [SocialKey, string][]).map(([k, url]) => (
                  <a key={k} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on ${SOCIAL_LABEL[k]}`} className="grid size-8 place-items-center rounded-full bg-bg-2 text-ink-2 transition hover:bg-gold hover:text-cocoa">
                    <SocialIcon name={k} className="size-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function SupportersPanel() {
  const s = SUPPORTERS[0];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="grid items-center gap-6 md:grid-cols-[200px_1fr_auto]">
      <Img src={s.image} alt={s.name} className="aspect-square w-40 rounded-[24px] object-cover md:w-full" />
      <div>
        <h3 className="font-display text-3xl font-extrabold">{s.name}</h3>
        <p className="text-sm font-bold text-gold-deep">{s.role}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{s.bio}</p>
      </div>
      <Link href="/contact/?topic=supporter" className="btn-gold">
        <HeartHandshake className="size-4" /> Become a supporter
      </Link>
    </motion.div>
  );
}

const PANELS: Record<Tab, () => React.ReactNode> = {
  story: StoryPanel,
  impact: ImpactPanel,
  team: TeamPanel,
  supporters: SupportersPanel,
};

export function About() {
  const [tab, setTab] = useState<Tab>("story");
  // Tabs can be opened by link, like /about/#team.
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1) as Tab;
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const choose = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
  };
  const Panel = PANELS[tab];
  return (
    <section id="about" className="pb-16 sm:pb-20">
      <div className="container-x">
        <div role="tablist" aria-label="About Naa-Wuni Vela" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-auto sm:w-fit sm:gap-1 sm:rounded-full sm:border sm:border-line sm:bg-surface sm:p-1.5 sm:shadow-sm">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active}
                aria-controls="about-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => choose(t.id)}
                onKeyDown={(e) => {
                  const i = TABS.findIndex((x) => x.id === tab);
                  const to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : null;
                  if (to === null) return;
                  e.preventDefault();
                  const n = TABS[(to + TABS.length) % TABS.length].id;
                  choose(n);
                  document.getElementById(`tab-${n}`)?.focus();
                }}
                className={"relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:px-6 sm:py-3 " + (active ? "text-cocoa" : "border border-line bg-surface text-ink-2 hover:text-ink sm:border-0 sm:bg-transparent")}
              >
                {active && <motion.span layoutId="about-tab" className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f3d98c] to-gold shadow-[0_6px_16px_-8px_rgba(159,122,34,0.9)]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <t.icon className="relative size-4" />
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div id="about-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="card mt-6 p-5 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}>
              <Panel />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
