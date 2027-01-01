"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "./components/navbar";
import "./globals.css";
import ProjectGrid from "./components/customgrid";
import Footer from "./components/footer";
import { ArrowLeft, ArrowRight, ArrowUpRight, Linkedin, Sparkles, Workflow } from "lucide-react";
import Image from "next/image";
import { useReviewStore } from "./components/reviewStore";
import Magnetic from "./components/magnetic";
import { playSound } from "./utils/audio";

const projects = [
  { imgSrc: "/assets/sipasti-workflow.svg", altText: "Illustrative four-step procurement workflow, not a production screenshot", name: "SIPASTI", year: "2024–25", category: "GovTech · Frontend", description: "Structured multi-step procurement planning into reusable forms, role-based interfaces and API-backed data tables.", tech: "React · Next.js · TypeScript", link: "/detailed/sipasti" },
  { imgSrc: "/assets/bahanbaku-showcase2.png", altText: "BahanbaKu mobile application design", name: "BahanbaKu", year: "2022", category: "Product Design", description: "Designed responsive website interfaces and mobile application prototypes for ingredient sourcing.", tech: "Figma · Material Design 3", link: "/detailed/bahanbaku" },
  { imgSrc: "/assets/batteryhub-concept.svg", altText: "Illustrative battery monitoring concept for phone and watch", name: "BatteryHub", year: "Prototype", category: "Personal Engineering", description: "Explored an Apple-device battery monitoring concept with iOS, widget and watchOS targets. Early-stage, AI-assisted learning project.", tech: "Swift · Xcode", link: "https://github.com/aisfarhan415/BatteryHub" },
  { imgSrc: "/assets/coche-hero.png", altText: "Coche car rental interface concept", name: "Coche", year: "2021", category: "Design-to-code · Concept", description: "Explored a clearer car rental experience, from browsing to booking, with an interface prototype and frontend implementation.", tech: "Figma · React · Next.js", link: "/detailed/coche" },
];

const modes = {
  recruiter: { label: "Recruiter", text: "See my experience, engineering contribution, and selected case studies.", href: "/#projects" },
  founder: { label: "Founder", text: "I can help translate product requirements into usable, responsive interfaces.", href: "/#about" },
  engineer: { label: "Engineer", text: "Explore reusable components, API integration, and my experiments with AI-assisted development.", href: "/#projects" },
} as const;

type Mode = keyof typeof modes;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
} as const;

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
} as const;

export default function Home() {
  const [mode, setMode] = useState<Mode>("recruiter");
  const reduceMotion = useReducedMotion();
  const active = useMemo(() => modes[mode], [mode]);
  const { currentIndex, reviews, nextReview, prevReview } = useReviewStore();

  return (
    <div className="relative overflow-hidden">
      <Navbar />

      <motion.main
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        className="portfolio-main relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-28 md:gap-14 md:px-8 md:pt-32"
      >
        <motion.section id="hero" variants={item} whileHover={{ y: -2 }} className="portfolio-hero ui-fancy p-6 md:p-10 lg:p-12">
          {/* Top cockpit status bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/60 pb-5 text-xs uppercase tracking-wider text-slate-600 code-font">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open to new opportunities</span>
            </div>
            <div className="hidden sm:block">
              <span>Jakarta · Hybrid / Remote / On-site</span>
            </div>
            <div>
              <span className="rounded bg-slate-200 px-2 py-0.5 text-slate-700 font-semibold">Portfolio</span>
            </div>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Panel */}
            <div className="min-w-0 lg:col-span-7 flex flex-col justify-center">
              <motion.p className="code-font text-xs font-semibold uppercase tracking-wider text-blue-700" initial={reduceMotion ? false : { opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                AIS FARHAN / FRONTEND ENGINEER
              </motion.p>
              <motion.h1 className="portfolio-headline mt-4 max-w-2xl text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                I turn complex workflows into interfaces people can use.
              </motion.h1>
              <motion.p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 md:text-lg" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                Frontend engineer with a product design background. I bridge Figma and React, building responsive, API-integrated web applications for real operational needs.
              </motion.p>
              <motion.div className="mt-8 flex flex-wrap gap-3" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                <Magnetic>
                  <motion.a 
                    whileHover={{ scale: 1.04 }} 
                    whileTap={{ scale: 0.98 }} 
                    onMouseEnter={() => playSound.playHover()}
                    onClick={() => playSound.playClick()}
                    href="/#projects" 
                    className="portfolio-primary inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    Explore selected work <ArrowRight size={16} />
                  </motion.a>
                </Magnetic>
                <Magnetic>
                  <motion.a 
                    whileHover={{ scale: 1.04 }} 
                    whileTap={{ scale: 0.98 }} 
                    onMouseEnter={() => playSound.playHover()}
                    onClick={() => playSound.playClick()}
                    href="mailto:aisfarhan.professional@gmail.com" 
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100/50"
                  >
                    Email me
                  </motion.a>
                </Magnetic>
              </motion.div>
            </div>

            {/* Engineering profile: real capabilities, not simulated telemetry */}
            <div className="lg:col-span-5">
              <div className="portfolio-profile ui-console p-6 space-y-6 md:p-7">
                <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                  <p className="code-font text-xs uppercase tracking-wider text-slate-300">Engineering profile</p>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">Open to work</span>
                </div>
                <div>
                  <p className="code-font text-xs uppercase tracking-wider text-blue-200">01 / Build</p>
                  <p className="mt-2 text-xl font-semibold text-white">React · Next.js · TypeScript</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">Reusable UI, forms, data tables and API integration.</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-blue-300">02 / Design</p>
                  <p className="mt-2 text-lg font-semibold text-white">Figma → working interfaces</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">Product thinking, prototypes and responsive interaction.</p>
                </div>
                <div className="flex flex-wrap gap-3 border-t border-slate-700 pt-4 text-sm">
                  <a href="https://github.com/aisfarhan415" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-slate-600 px-3 py-2 text-white hover:bg-slate-800">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
                  <a href="https://www.linkedin.com/in/aisfarhan/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-slate-600 px-3 py-2 text-white hover:bg-slate-800">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section variants={item} className="grid gap-5 lg:grid-cols-3">
          <motion.article whileHover={{ y: -2 }} className="ui-surface rounded-2xl p-6 lg:col-span-2">
            <p className="code-font text-xs uppercase tracking-wider text-blue-600">Quick Intro</p>
            <p className="mt-3 text-sm text-slate-600">Choose a perspective to see what I bring to your team:</p>
            <div className="mt-3 ui-pressed rounded-xl p-2.5 flex flex-wrap gap-2">
              {(Object.keys(modes) as Mode[]).map((key) => (
                <Magnetic key={key} range={60} strength={0.25}>
                  <motion.button
                    aria-pressed={mode === key}
                    onClick={() => {
                      playSound.playClick();
                      setMode(key);
                    }}
                    onMouseEnter={() => playSound.playHover()}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${mode === key ? "bg-slate-900 text-white shadow-inner" : "bg-white/40 text-slate-700 shadow-sm border border-white/50 hover:bg-white/60"}`}
                  >
                    {modes[key].label}
                  </motion.button>
                </Magnetic>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 ui-pressed rounded-xl px-4 py-3 text-sm text-slate-700"
              >
                {active.text}
              </motion.div>
            </AnimatePresence>
          </motion.article>

          <motion.article whileHover={{ y: -2 }} className="ui-surface rounded-2xl p-6">
            <p className="code-font text-xs uppercase tracking-wider text-blue-600">Core strengths</p>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-700">
              <motion.li initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="flex items-center gap-2"><Sparkles size={15} className="text-blue-600" /> Product-minded interface design</motion.li>
              <motion.li initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="flex items-center gap-2"><Workflow size={15} className="text-blue-600" /> Reusable frontend components</motion.li>
              <motion.li initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.19 }} className="flex items-center gap-2"><Sparkles size={15} className="text-blue-600" /> API integration and interaction polish</motion.li>
            </ul>
          </motion.article>
        </motion.section>

        <motion.section id="about" variants={item} className="grid gap-5 md:grid-cols-3">
          {[
            { label: "Frontend", value: "React", note: "Next.js · TypeScript · Tailwind CSS" },
            { label: "Product Design", value: "Figma", note: "UI/UX · Design systems · Prototyping" },
            { label: "Domain experience", value: "GovTech", note: "Procurement workflows · REST APIs" },
          ].map((stat) => (
            <motion.div key={stat.label} whileHover={{ y: -4, scale: 1.01 }} className="ui-surface rounded-2xl p-6">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
            </motion.div>
          ))}
        </motion.section>

        <motion.section id="projects" variants={item} className="space-y-7">
          <div className="flex flex-col gap-3 border-b border-slate-300/60 pb-5 md:flex-row md:items-end md:justify-between">
            <div><p className="code-font text-xs font-semibold uppercase tracking-wider text-blue-700">01 / Selected work</p><h2 className="mt-2 text-3xl font-semibold text-slate-900 md:text-5xl">Design into delivery.</h2></div>
            <p className="max-w-md text-sm text-slate-600 md:text-base">Selected projects with concrete contributions, technologies, and links to available work.</p>
          </div>
          <ProjectGrid projects={projects} />
          <div className="ui-surface rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="code-font text-xs font-medium uppercase tracking-wider text-blue-700">Exploring applied AI</p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">Learning through personal prototypes</h3>
              </div>
              <span className="liquid-chip rounded-full px-3 py-1 text-xs">Experiments · not production claims</span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-300/70 p-4">
                <h4 className="text-sm font-semibold text-slate-900">Ollama Chat Client</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">A personal exploration of local language-model interfaces. Source is private.</p>
              </div>
              <div className="rounded-xl border border-slate-300/70 p-4">
                <h4 className="text-sm font-semibold text-slate-900">AI Manager Bot</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">A personal exploration of AI-assisted productivity. Source is private.</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-700">This website itself is built with Next.js and TypeScript. <a href="https://github.com/aisfarhan415/2025-Portfolio" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 underline underline-offset-4">View portfolio source <ArrowUpRight size={14} aria-hidden="true" /></a></p>
          </div>
        </motion.section>

        <motion.section id="experience" variants={item} className="ui-fancy rounded-3xl p-6 md:p-10 space-y-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="code-font text-xs uppercase tracking-wider text-blue-700">02 / Experience</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-5xl">Experience</h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">From digital product design to frontend development in the public sector.</p>
          </div>

          <div className="relative border-l border-slate-200 pl-6 ml-4 space-y-8">
            {[
              {
                role: "Frontend Developer",
                company: "Kementerian Pekerjaan Umum",
                date: "2025–2026 (contract roles)",
                type: "Dev",
                color: "bg-blue-50 text-blue-700 border-blue-200",
              },
              {
                role: "Fullstack Developer",
                company: "Kementerian Pekerjaan Umum",
                date: "Sep – Dec 2024",
                type: "Dev",
                color: "bg-blue-50 text-blue-700 border-blue-200",
              },
              {
                role: "UI/UX Design Intern",
                company: "AIDO Health",
                date: "May - Aug 2024",
                type: "Design",
                color: "bg-emerald-50 text-emerald-700 border-emerald-200",
              },
              {
                role: "UI/UX Designer",
                company: "YouApp",
                date: "Nov 2023 - Jan 2024",
                type: "Design",
                color: "bg-emerald-50 text-emerald-700 border-emerald-200",
              },
            ].map((job) => (
              <motion.div 
                key={job.role} 
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-white bg-blue-600 shadow-sm" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-lg">{job.role}</h3>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${job.color}`}>
                        {job.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{job.company}</p>
                  </div>
                  <span className="code-font text-xs text-slate-500">{job.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="testimonials" variants={item} className="ui-fancy rounded-3xl p-6 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <p className="code-font text-xs uppercase tracking-wider text-blue-700">03 / Recommendations</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-5xl">What collaborators say</h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">What colleagues and collaborators say about working with me.</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="ui-surface rounded-2xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-blue-100 shadow-sm bg-slate-100">
                    <Image
                      src={reviews[currentIndex].photo}
                      alt={reviews[currentIndex].name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      {reviews[currentIndex].name}
                      <a href={reviews[currentIndex].linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition" aria-label="LinkedIn Profile">
                        <Linkedin size={16} />
                      </a>
                    </h4>
                    <p className="text-xs text-slate-500">{reviews[currentIndex].position}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      playSound.playClick();
                      prevReview();
                    }} 
                    onMouseEnter={() => playSound.playHover()}
                    className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 hover:bg-slate-50 transition" 
                    aria-label="Previous review"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button 
                    onClick={() => {
                      playSound.playClick();
                      nextReview();
                    }} 
                    onMouseEnter={() => playSound.playHover()}
                    className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 hover:bg-slate-50 transition" 
                    aria-label="Next review"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-6">
                <p className="text-sm md:text-base leading-relaxed text-slate-700 italic">
                  &ldquo;{reviews[currentIndex].text}&rdquo;
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.section>
      </motion.main>
      <Footer />
    </div>
  );
}
