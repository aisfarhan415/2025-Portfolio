"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, ChevronDown, ArrowUpRight, RotateCcw } from "lucide-react";
import Footer from "./components/footer";
import { useReviewStore } from "./components/reviewStore";
import "./portfolio-v4.css";

const ingredients = [
  { id: "salt", title: "Garam", amount: "1,5 sdt", english: "Salt" },
  { id: "garlic", title: "Bawang putih", amount: "3 siung", english: "Garlic" },
  { id: "coriander", title: "Ketumbar", amount: "1 sdt", english: "Coriander" },
  { id: "shallot", title: "Bawang merah", amount: "4 siung", english: "Shallot" },
] as const;

const studies = [
  { title: "SIPASTI", type: "Public-sector frontend", detail: "Role-based interfaces, multi-step procurement flows, and API integration.", image: "/assets/sipasti-synthetic.svg", alt: "Illustrative procurement workflow without operational data", href: "/detailed/sipasti", accent: "gov" },
  { title: "BahanbaKu", type: "Product design", detail: "Mobile product UI and interactive prototypes for ingredient sourcing.", image: "/assets/bahanbaku-showcase2.png", alt: "Original BahanbaKu mobile interface designs", href: "/detailed/bahanbaku", accent: "bahan" },
  { title: "Coche", type: "Design-to-code concept", detail: "Exploring a more intuitive car rental experience, from design to frontend.", image: "/assets/coche-hero.png", alt: "Original Coche car rental interfaces", href: "/detailed/coche", accent: "coche" },
] as const;

function RecipeStudy() {
  const [checked, setChecked] = useState<string[]>([]);
  const [referenceOpen, setReferenceOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const reduced = useReducedMotion();
  const count = checked.length;
  function toggleIngredient(id: string) {
    setChecked(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  }
  return (
    <section className="workbench" aria-label="Interactive design-to-code case study">
      <div className="workbench-title"><span><strong>BahanbaKu</strong> · Interaction study</span><button type="button" className="reference-toggle" aria-expanded={referenceOpen} aria-controls="original-design" onClick={() => setReferenceOpen(v => !v)}>{referenceOpen ? "Hide original" : "See original"} <ChevronDown size={15} className={referenceOpen ? "turned" : ""} aria-hidden="true" /></button></div>
      <div className="workbench-body">
        <figure id="original-design" className={"design-reference" + (referenceOpen ? " reference-open" : "")}>
          <span className="spec-label">Original design · 2022</span>
          <Image src="/assets/recipe-demo/original-recipe.png" alt="Original BahanbaKu recipe screen: four ingredient tiles and the cooking step" width={270} height={560} priority className="reference-image" />
          <figcaption>Actual portfolio artwork</figcaption>
        </figure>
        <div className="transition-mark" aria-hidden="true">
          <svg width="77" height="45" viewBox="0 0 77 45" fill="none"><path d="M3 28C20 4 39 5 67 20M58 12l12 9-15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4"/><circle cx="4" cy="28" r="3" fill="currentColor"/></svg>
          <span>translated<br/>into code</span>
        </div>
        <div className="live-study">
          <span className="spec-label"><span className="live-dot" /> Working study · try it</span>
          <div className="recipe-phone">
            <div className="recipe-heading"><span className="recipe-app-name">BahanbaKu</span><span className="demo-tag">Recreation</span></div>
            <h3>Spicy Chicken Wings</h3>
            <Image src="/assets/recipe-demo/prepare.jpg" alt="Cooking preparation image cropped from the original BahanbaKu design" width={226} height={82} className="recipe-photo" priority/>
            <div className="recipe-instructions"><span className="step-no">1</span><p>Haluskan garam, bawang putih, ketumbar, dan bawang merah.</p></div>
            <div className="recipe-progress-label"><strong>Bahan</strong><span aria-live="polite">{count}/4 ready</span></div>
            <div className="progress-track" aria-hidden="true"><div style={{transform: "scaleX(" + count/4 + ")"}} /></div>
            <div className="ingredients">
              {ingredients.map(ingredient => {
                const selected = checked.includes(ingredient.id);
                return <button type="button" key={ingredient.id} aria-pressed={selected} aria-label={ingredient.english + ", " + ingredient.amount + (selected ? ", ready" : ", not ready")} className={"ingredient " + (selected ? "ingredient-checked" : "")} onClick={() => toggleIngredient(ingredient.id)}>
                  <div className="ingredient-image"><Image src={"/assets/recipe-demo/" + ingredient.id + ".jpg"} alt="" width={108} height={68}/><span className="ingredient-check">{selected && <Check size={13} strokeWidth={3} aria-hidden="true"/>}</span></div>
                  <span className="ingredient-text"><strong>{ingredient.title}</strong><small>{ingredient.amount}</small></span>
                </button>;
              })}
            </div>
            <div className="recipe-bottom">
              <AnimatePresence mode="wait" initial={false}><motion.span key={count===4 ? "done" : "working"} initial={reduced ? {opacity:1} : {opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.17}} className={count===4 ? "recipe-complete" : "recipe-hint"}>{count===4 ? "All ingredients ready!" : "Tap the ingredients to mark them ready."}</motion.span></AnimatePresence>
              <button type="button" aria-label="Reset ingredient checklist" className="reset-recipe" onClick={() => setChecked([])} disabled={count===0}><RotateCcw size={16} aria-hidden="true"/></button>
            </div>
          </div>
          <span className="study-caption">A working React reconstruction, not the original production app.</span>
        </div>
      </div>
      <div className="workbench-foot"><p>Same visual intention. A little more behavior.</p><button type="button" aria-expanded={codeOpen} aria-controls="code-excerpt" onClick={() => setCodeOpen(v => !v)}>{codeOpen ? "Hide implementation" : "See implementation"} <ChevronDown size={15} className={codeOpen ? "turned" : ""} aria-hidden="true"/></button></div>
      {codeOpen && <div id="code-excerpt" className="code-excerpt"><p>The ingredients are a single source of truth. The component derives its ready count and accessible pressed state from that array.</p><pre><code>{`const [checked, setChecked] = useState<string[]>([]);
const count = checked.length;

function toggleIngredient(id: string) {
  setChecked(previous => previous.includes(id)
    ? previous.filter(item => item !== id)
    : [...previous, id]);
}`}</code></pre></div>}
    </section>
  );
}

export default function Home() {
  const { currentIndex, reviews, nextReview, prevReview } = useReviewStore();
  const review = reviews[currentIndex];
  return <div className="portfolio-v4">
    <header className="v4-header" id="hero">
      <a href="#hero" className="v4-name">ais farhan<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a className="v4-email" href="mailto:aisfarhan.professional@gmail.com">Email me <ArrowUpRight size={16} aria-hidden="true"/></a>
    </header>
    <main>
      <section className="v4-hero">
        <div className="v4-intro">
          <span className="v4-available"><i/> Open to opportunities</span>
          <h1>A design isn’t done until it works<span>.</span></h1>
          <p>I'm Ais Farhan, a frontend developer with a product design background. I build usable web interfaces with React, Next.js and TypeScript, shaped by actual workflows.</p>
          <div className="v4-intro-links"><a href="#projects" className="v4-primary">Explore my work <ChevronDown size={18} aria-hidden="true"/></a><a href="https://www.linkedin.com/in/aisfarhan/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true"/></a></div>
          <p className="v4-note">Try my BahanbaKu interaction study beside this introduction. It starts with one of my real original designs, not a stock mockup.</p>
        </div>
        <RecipeStudy />
      </section>
      <section id="projects" className="v4-projects">
        <div className="v4-section-heading"><h2>Selected work</h2><p>From product design to frontend delivery.</p></div>
        <div className="v4-study-list">
        {studies.map(study => <Link className={"v4-study " + study.accent} key={study.title} href={study.href}>
          <div className="v4-study-image"><Image src={study.image} alt={study.alt} width={720} height={480}/></div>
          <div className="v4-study-copy"><span>{study.type}</span><h3>{study.title}</h3><p>{study.detail}</p><div>Read case study <ArrowUpRight size={17} aria-hidden="true"/></div></div>
        </Link>)}
        </div>
        <div className="v4-lab"><div><h3>Personal experiments</h3><p>AI-assisted learning and Swift development. Personal prototypes, not production claims.</p></div><a href="https://github.com/aisfarhan415/BatteryHub" target="_blank" rel="noopener noreferrer">BatteryHub source <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://github.com/aisfarhan415" target="_blank" rel="noopener noreferrer">GitHub profile <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </section>
      <section className="v4-about" id="about">
        <div><h2>How I got here.</h2><p>Before frontend development, I designed digital product interfaces at YouApp, AIDO Health and BahanbaKu. I now bring those design instincts to modern web development, including public-sector procurement workflows at Indonesia's Ministry of Public Works.</p><p>My frontend toolkit is React, Next.js, TypeScript and Tailwind CSS; I work with REST APIs and collaborate with Laravel backend services.</p></div>
        <dl className="v4-experience"><div><dt>Ministry of Public Works</dt><dd>Frontend Developer · Contract roles, 2024–2026</dd></div><div><dt>AIDO Health Indonesia</dt><dd>UI/UX Design Intern · May–August 2024</dd></div><div><dt>YouApp</dt><dd>UI/UX Designer · November 2023–January 2024</dd></div><div><dt>Universitas Brawijaya</dt><dd>Bachelor of Information Technology · 2023</dd></div></dl>
      </section>
      <section id="testimonials" className="v4-testimonial"><h2>What collaborators say</h2><div className="v4-quote">
        <blockquote>“{review.text}”</blockquote><div className="v4-review-meta"><span>{review.name} · {review.position}</span><div><button type="button" aria-label="Previous recommendation" onClick={prevReview}><ChevronLeft size={20}/></button><button type="button" aria-label="Next recommendation" onClick={nextReview}><ChevronRight size={20}/></button></div></div>
      </div></section>
    </main>
    <Footer />
  </div>;
}
