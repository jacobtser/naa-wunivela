"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, Check, GraduationCap, HeartHandshake, Play, Sprout, Users, Workflow, HandHeart, Globe2 } from "lucide-react";
import { useRef, useState } from "react";
import { IMPACT_AREAS, IMPACT_STATS, PROCESS_STEPS, STORY, SUPPORTERS, TEAM, type SocialKey } from "@/lib/data";
import { VideoModal } from "../video-modal";
import { Img } from "../ui/img";
import { Counter, EASE, Reveal, SectionHead } from "../ui/motion";
import { SOCIAL_LABEL, SocialIcon } from "../ui/social";

const TABS = [
  { id: "story", label: "Our story", icon: BookOpen },
  { id: "craft", label: "Our craft", icon: Workflow },
  { id: "impact", label: "Our impact", icon: Globe2 },
  { id: "team", label: "Our team", icon: Users },
  { id: "supporters", label: "Supporters", icon: HandHeart },
] as const;
type Tab = (typeof TABS)[number]["id"];

const prefill = (subject: string, message: string) =>
  window.dispatchEvent(new CustomEvent("nwv:prefill", { detail: { subject, message } }));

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
    </div>
  );
}

function CraftPanel() {
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const nudge = (d: number) => track.current?.scrollBy({ left: d * (track.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-tight">
            From nut <span className="gold-text italic">to butter</span>
          </h3>
          <p className="mt-2 max-w-xl text-ink-2">Every jar starts with shea nuts gathered in our community and ends in the hands of the women who make it.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => nudge(-1)} aria-label="Previous steps" className="grid size-11 place-items-center rounded-full border border-line bg-surface transition hover:border-gold">
            <ArrowLeft className="size-5" />
          </button>
          <button onClick={() => nudge(1)} aria-label="Next steps" className="grid size-11 place-items-center rounded-full border border-line bg-surface transition hover:border-gold">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        data-lenis-prevent-horizontal
        onScroll={(e) => {
          const el = e.currentTarget;
          setP(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
        }}
        className="no-scrollbar -mx-1 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2"
      >
        {PROCESS_STEPS.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, duration: 0.6, ease: EASE }}
            className="group w-[72%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-bg-2">
              <Img src={s.image} alt={s.title} className="size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
              <span className="absolute left-3 top-2 font-display text-4xl font-extrabold italic text-white drop-shadow-lg">0{i + 1}</span>
            </div>
            <h4 className="mt-3 text-lg font-bold">{s.title}</h4>
            <p className="text-sm leading-snug text-ink-2">{s.text}</p>
          </motion.article>
        ))}
      </div>
      <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-line">
        <motion.div className="h-full origin-left bg-gradient-to-r from-gold-deep to-honey" animate={{ scaleX: Math.max(0.12, p) }} transition={{ type: "spring", stiffness: 200, damping: 30 }} />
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
      <a href="#contact" onClick={() => prefill("Becoming a supporter", "Hello! I would love to support the Naa-Wuni Vela project. Please tell me how I can help.")} className="btn-gold">
        <HeartHandshake className="size-4" /> Become a supporter
      </a>
    </motion.div>
  );
}

const PANELS: Record<Tab, () => React.ReactNode> = {
  story: StoryPanel,
  craft: CraftPanel,
  impact: ImpactPanel,
  team: TeamPanel,
  supporters: SupportersPanel,
};

export function About() {
  const [tab, setTab] = useState<Tab>("story");
  const Panel = PANELS[tab];
  return (
    <section id="about" className="relative bg-bg-2 py-16 sm:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHead eyebrow="Our essence" title="About Naa-Wuni Vela" italicFrom={1} />
          <Reveal delay={0.1} className="max-w-sm">
            <p className="leading-relaxed text-ink-2">Discover our journey, the way we make our shea, the people behind it and the difference it makes.</p>
          </Reveal>
        </div>

        <Reveal>
          <div role="tablist" aria-label="About Naa-Wuni Vela" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:w-fit sm:rounded-full sm:border sm:border-line sm:bg-surface sm:p-1.5">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={active}
                  aria-controls="about-panel"
                  onClick={() => setTab(t.id)}
                  className={"relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:px-5 " + (active ? "text-bg" : "border border-line bg-surface text-ink-2 hover:text-ink sm:border-0 sm:bg-transparent")}
                >
                  {active && <motion.span layoutId="about-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <t.icon className="relative size-4" />
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="about-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="card mt-5 p-5 sm:p-8">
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
