"use client";
import {useRef} from "react";
import Image from "next/image";
import Link from "next/link";
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion";
import {ArrowDown,ArrowUpRight,ArrowRight,ChevronLeft,ChevronRight} from "lucide-react";
import Footer from "./components/footer";
import {useReviewStore} from "./components/reviewStore";
import "./portfolio-v5.css";

const projects=[
 {title:"BahanbaKu",role:"Product design",year:"2022",description:"Mobile interface design for ingredient sourcing and everyday cooking.",image:"/assets/bahanbaku-showcase2.png",alt:"Original BahanbaKu product design mockups",href:"/detailed/bahanbaku",theme:"bahan"},
 {title:"Coche",role:"Design and frontend concept",year:"2025",description:"A more intuitive experience for discovering and renting a car.",image:"/assets/coche-hero.png",alt:"Original Coche design mockup",href:"/detailed/coche",theme:"coche"},
 {title:"SIPASTI",role:"Public-sector frontend",year:"2024–26",description:"Reusable interfaces, procurement workflows and API integration.",image:"/assets/sipasti-synthetic.svg",alt:"Synthetic procurement workflow illustration, no operational data",href:"/detailed/sipasti",theme:"sipasti"}
] as const;
function ProjectScene({p}:{p:typeof projects[number]}) {
 const ref=useRef<HTMLElement>(null);
 const reduce=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
 const y=useTransform(scrollYProgress,[0,1],["-5%","5%"]);
 return <article ref={ref} className={"cin-project "+p.theme}>
  <Link href={p.href} className="cin-project-link" aria-label={"Read "+p.title+" case study"}>
   <div className="cin-project-art">
    <motion.div className="cin-project-image" style={{y:reduce?0:y}}>
     <Image src={p.image} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 88vw" />
    </motion.div>
    <span className="cin-open"><ArrowUpRight aria-hidden="true" size={27}/><span>View project</span></span>
   </div>
   <div className="cin-project-info"><div><h3>{p.title}</h3><p>{p.description}</p></div><div><span>{p.role}</span><span>{p.year}</span><ArrowUpRight size={32} aria-hidden="true"/></div></div>
  </Link>
 </article>
}
export default function Home(){
 const hero=useRef<HTMLElement>(null);
 const reduce=useReducedMotion();
 const {scrollYProgress}=useScroll({target:hero,offset:["start start","end start"]});
 const artY=useTransform(scrollYProgress,[0,1],["0%","16%"]);
 const {currentIndex,reviews,nextReview,prevReview}=useReviewStore();const review=reviews[currentIndex];
 return <div className="cinema">
 <section className="cin-hero" ref={hero} id="top">
  <header className="cin-header"><a className="cin-name" href="#top">Ais Farhan</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav><span className="cin-city">Jakarta, Indonesia</span></header>
  <div className="cin-hero-composition">
   <motion.figure className="cin-hero-art" initial={reduce?false:{clipPath:"inset(0 100% 0 0)"}} animate={{clipPath:"inset(0 0% 0 0)"}} transition={{duration:reduce?0:1.1,ease:[.22,1,.36,1]}}>
    <motion.div className="cin-art-inner" style={{y:reduce?0:artY}}><Image src="/assets/cinematic/creation.jpg" alt="Detail of Michelangelo's Creation of Adam, artwork retained from the original portfolio" fill priority sizes="(max-width: 760px) 100vw, 64vw"/></motion.div>
    <figcaption>Art meets engineering.</figcaption>
   </motion.figure>
   <div className="cin-hero-copy"><p>Frontend developer / Product designer</p>
    <div className="cin-title"><motion.h1 initial={reduce?false:{y:"105%"}} animate={{y:0}} transition={{duration:reduce?0:.8,delay:reduce?0:.15,ease:[.22,1,.36,1]}}>Design<br/>into code.</motion.h1></div>
    <p className="cin-intro">I build digital experiences that look intentional, feel natural, and work in the real world.</p>
    <a href="#work" className="cin-scroll"><span>Explore selected work</span><ArrowDown size={24} aria-hidden="true"/></a>
   </div>
  </div>
  <div className="cin-caption"><span>React · Next.js · TypeScript</span><span>Available for new opportunities</span></div>
 </section>
 <main>
 <section className="cin-work" id="work"><div className="cin-work-heading"><h2>Selected<br/>work.</h2><p>Product design, frontend engineering and the space between. Three projects from my practice.</p></div>{projects.map(p=><ProjectScene key={p.title} p={p}/>)}</section>
 <section id="about" className="cin-about"><div className="cin-about-art"><Image src="/assets/about.svg" alt="Sculptural detail from the original portfolio artwork" fill sizes="(max-width: 760px) 100vw, 40vw" unoptimized /></div><div className="cin-about-content"><p className="cin-subtitle">A little about me</p><h2>Curiosity is the through line.</h2><p>I started in UI/UX design at YouApp and AIDO Health, then moved into frontend development. At Indonesia's Ministry of Public Works, I work on interfaces for complex digital workflows using React, Next.js and TypeScript.</p><p>Based in Jakarta, I’m interested in teams that care about both how products feel and how they are built.</p><a href="https://www.linkedin.com/in/aisfarhan/" target="_blank" rel="noopener noreferrer">More on LinkedIn <ArrowUpRight aria-hidden="true" size={20}/></a></div></section>
 <section className="cin-lab"><h2>Beyond the day job.</h2><div><p>Personal experiments in Swift and AI-assisted development.</p><a href="https://github.com/aisfarhan415/BatteryHub" target="_blank" rel="noopener noreferrer">BatteryHub <ArrowUpRight size={20}/></a><a href="https://github.com/aisfarhan415" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={20}/></a></div></section>
 <section className="cin-reviews"><p>What collaborators say</p><div><blockquote>“{review.text}”</blockquote><div className="cin-review-meta"><span>{review.name} · {review.position}</span><div><button aria-label="Previous recommendation" onClick={prevReview}><ChevronLeft/></button><button aria-label="Next recommendation" onClick={nextReview}><ChevronRight/></button></div></div></div></section>
 </main>
 <div className="cin-contact-title"><h2>Let’s make<br/>something work.</h2><a href="mailto:aisfarhan.professional@gmail.com" aria-label="Email Ais Farhan"><ArrowRight size={46}/></a></div>
 <Footer/>
 </div>
}
