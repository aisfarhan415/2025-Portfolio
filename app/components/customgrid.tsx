import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { playSound } from "../utils/audio";

type Project = {
  imgSrc: string;
  altText: string;
  name: string;
  category: string;
  description: string;
  tech: string;
  year: string;
  link: string;
};

type ProjectGridProps = { projects: Project[] };

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { stiffness: 150, damping: 20 });

  const glareX = useSpring(useTransform(x, [0, 1], [0, 100]), { stiffness: 150, damping: 20 });
  const glareY = useSpring(useTransform(y, [0, 1], [0, 100]), { stiffness: 150, damping: 20 });
  const glareOpacity = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width);
    y.set(mouseY / height);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
    glareOpacity.set(0);
  };

  const handleMouseEnter = () => {
    playSound.playHover();
  };

  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 50%)`
  );

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full w-full"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="h-full w-full"
        >
          <Link
            href={project.link}
            className="portfolio-project ui-surface group relative flex h-full w-full flex-col overflow-hidden"
            style={{ transformStyle: "preserve-3d" }}
            onMouseEnter={handleMouseEnter}
            onClick={() => playSound.playClick()}
            {...(project.link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <div className="relative aspect-video overflow-hidden border-b border-slate-200 bg-slate-50" style={{ transform: "translateZ(20px)" }}>
              <Image
                src={project.imgSrc}
                alt={project.altText}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800" style={{ transform: "translateZ(30px)" }}>{project.category}</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 px-5 py-5 md:px-6 md:py-6 bg-white" style={{ transform: "translateZ(10px)" }}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl font-semibold text-slate-900">{project.name}</h3>
                <span className="code-font text-xs text-slate-600">{project.year}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{project.description}</p>
              <p className="text-xs font-medium text-blue-700">{project.tech}</p>
              <p className="mt-auto flex items-center gap-1 border-t border-slate-200 pt-3 text-sm font-semibold text-blue-700">{project.link.startsWith("http") ? "View public source" : "Read case study"} {project.link.startsWith("http") ? <ArrowUpRight size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}</p>
            </div>

            {/* Glare overlay */}
            <motion.div
              style={{
                position: "absolute",
                inset: 0,
                background: glareBg,
                opacity: glareOpacity,
                pointerEvents: "none",
                mixBlendMode: "overlay",
                zIndex: 20,
              }}
            />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={project.name} project={project} index={index} />
      ))}
    </div>
  );
};

export default ProjectGrid;

