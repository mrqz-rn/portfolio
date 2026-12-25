import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight, Building2, ChevronLeft, ChevronRight, CodeXml, Cpu,
  ImageOff, Images, Maximize2, Minimize2, X, ZoomIn, ZoomOut,
} from "lucide-react";
import { EASE_OUT } from "./motion";
import { projectBackgrounds } from "./projectBackgrounds";
import "./ProjectDialog.css";

interface Project {
  name: string;
  desc?: string;
  company?: string;
  description: string;
  overview?: { preview: keyof typeof projectBackgrounds };
  details?: string[];
  involvement?: string[];
  tech: string[];
  images?: string[];
  link?: string;
  expandedImage?: number;
}

function ProjectInfo({ project }: { project: Project }) {
  const [showWork, setShowWork] = useState(false);
  const context = project.company && project.company !== project.name
    ? project.company
    : project.desc || "IoT prototype";
  const ContextIcon = !project.company ? Cpu : context === project.company ? Building2 : CodeXml;
  const hasDetails = !!project.details?.length;

  return (
    <section className="project-info bg-white text-zinc-950 dark:bg-[#101622] dark:text-zinc-50">
      <header>
        <div className="flex items-center gap-2 pr-10 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          <ContextIcon size={16} aria-hidden className="shrink-0" />
          {context}
        </div>
        <h2 id="project-title" className="mt-4 text-[clamp(1.8rem,3vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
          {project.name}
        </h2>
      </header>

      {hasDetails && (
        <div className="mt-6 flex gap-6 border-b border-zinc-200 dark:border-white/12" role="tablist" aria-label="Project information">
          {["Overview", "Contributions"].map((tab, i) => {
            const selected = showWork === (i === 1);
            return (
              <button
                key={tab}
                role="tab"
                id={`project-tab-${i}`}
                aria-controls="project-panel"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className="relative cursor-pointer pb-3 text-sm font-medium text-zinc-500 hover:text-zinc-900 aria-selected:text-zinc-950 dark:text-zinc-400 dark:hover:text-white dark:aria-selected:text-white"
                onClick={() => setShowWork(i === 1)}
                onKeyDown={(event) => {
                  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                  event.preventDefault();
                  event.stopPropagation();
                  const next = event.key === "Home" ? false : event.key === "End" ? true : !showWork;
                  setShowWork(next);
                  document.getElementById(`project-tab-${Number(next)}`)?.focus();
                }}
              >
                {tab}
                {selected && <motion.span layoutId="project-info-indicator" className="absolute inset-x-0 -bottom-px h-0.5 bg-current" />}
              </button>
            );
          })}
        </div>
      )}

      <div
        key={String(showWork)}
        role={hasDetails ? "tabpanel" : undefined}
        aria-labelledby={hasDetails ? `project-tab-${Number(showWork)}` : undefined}
        id="project-panel"
        tabIndex={hasDetails ? 0 : undefined}
        className="project-panel text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300"
      >
        {showWork ? (
          <ul className="list-disc space-y-4 pl-4 marker:text-zinc-400">
            {project.details?.map(detail => <li key={detail} className="pl-1">{detail}</li>)}
          </ul>
        ) : (
          <>
            <p>{project.description}</p>
            <h3 className="mt-6 mb-2.5 text-sm font-semibold text-zinc-900 dark:text-white">Tech stack</h3>
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map(tech => (
                <li key={tech} className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
                  {tech}
                </li>
              ))}
            </ul>
            {project.involvement?.length > 0 && (
              <>
                <h3 className="mt-5 mb-1 text-sm font-semibold text-zinc-900 dark:text-white">Involvement</h3>
                <p className="text-sm">{project.involvement.join(", ")}</p>
              </>
            )}
          </>
        )}
      </div>

      {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className="send-btn group mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl text-sm font-medium transition">
          Visit site
          <ArrowUpRight size={17} aria-hidden className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </section>
  );
}

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const [index, setIndex] = useState(project.expandedImage ?? 0);
  const [view, setView] = useState<"details" | "expanded" | "zoomed">(
    project.expandedImage == null ? "details" : "expanded"
  );
  const expanded = view !== "details";
  const zoomed = view === "zoomed";
  const [failed, setFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const images = project.images ?? [];
  const multiple = images.length > 1;
  const background = project.overview
    ? projectBackgrounds[project.overview.preview]
    : "from-[#edf2fc] to-[#c5d3ea] dark:from-[#151e30] dark:to-[#324561]";

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    const strip = thumbnails.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!thumb || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }, [index, expanded, reduceMotion]);

  function select(next: number) {
    const nextIndex = (next + images.length) % images.length;
    if (nextIndex === index) return;
    if (zoomed) setView("expanded");
    setFailed(false);
    setIndex(nextIndex);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!multiple || zoomed || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      select(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  const expandLabel = expanded ? "Return to project details" : "Expand image";
  const zoomLabel = zoomed ? "Fit image" : "Zoom in";
  const toggleZoom = () => setView(zoomed ? "expanded" : "zoomed");

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      className={`project-dialog bg-linear-to-br ${background}`}
      data-expanded={expanded}
      data-gallery={images.length > 0}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        if (zoomed) setView("expanded");
        else if (expanded) setView("details");
        else onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose();
      }}
    >
      <button onClick={onClose} aria-label="Close project" title="Close project" className="project-control project-close">
        <X size={20} />
      </button>
      <div className="project-layout">
        {images.length > 0 && (
          <section aria-label="Project gallery" className="project-gallery">
            <div className="project-toolbar flex items-center justify-between">
              <span className="flex items-center gap-2.5 font-mono text-xs font-medium tabular-nums" aria-live="polite" aria-atomic="true">
                <Images size={17} aria-hidden />
                {multiple ? (
                  <>
                    {String(index + 1).padStart(2, "0")}
                    <span className="opacity-50">/</span>
                    {String(images.length).padStart(2, "0")}
                  </>
                ) : "Preview"}
              </span>
              <div className="project-expand flex gap-2">
                {expanded && !failed && (
                  <button className="project-control" aria-label={zoomLabel} title={zoomLabel} onClick={toggleZoom}>
                    {zoomed ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
                  </button>
                )}
                <button className="project-control" aria-label={expandLabel} title={expandLabel} onClick={() => setView(expanded ? "details" : "expanded")}>
                  {expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
                </button>
              </div>
            </div>

            <div className="project-stage">
              {failed ? (
                <p role="status" className="flex items-center gap-2 text-sm"><ImageOff size={18} /> Image unavailable</p>
              ) : (
                <motion.button
                  aria-label={expanded ? (zoomed ? "Zoom out of image" : "Zoom into image") : "View larger image"}
                  className={`flex size-full min-h-0 min-w-0 ${zoomed ? "overflow-auto overscroll-contain cursor-zoom-out" : "touch-pan-y cursor-zoom-in"}`}
                  drag={multiple && !zoomed ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onPointerDown={() => { dragged.current = false; }}
                  onDragStart={() => { dragged.current = true; }}
                  onDragEnd={(_, { offset, velocity }) => {
                    if (offset.x < -50 || velocity.x < -400) select(index + 1);
                    else if (offset.x > 50 || velocity.x > 400) select(index - 1);
                  }}
                  onClick={(event) => {
                    if (event.detail && dragged.current) return;
                    if (expanded) toggleZoom();
                    else setView("expanded");
                  }}
                >
                  <motion.img
                    key={index}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE_OUT }}
                    src={images[index]}
                    alt={`${project.name}, image ${index + 1} of ${images.length}`}
                    className={`pointer-events-none m-auto shrink-0 rounded-lg object-contain ${zoomed ? "max-w-none" : "max-h-full max-w-full"}`}
                    draggable={false}
                    onError={() => setFailed(true)}
                  />
                </motion.button>
              )}
            </div>

            {multiple && (
              <div className="project-gallery-nav">
                <button className="project-control" aria-label="Previous image" onClick={() => select(index - 1)}>
                  <ChevronLeft size={20} />
                </button>
                <div ref={thumbnails} className="project-thumbnails">
                  {images.map((src, i) => (
                    <button key={i} aria-label={`Show image ${i + 1}`} aria-current={i === index} onClick={() => select(i)}>
                      <img src={src} alt="" draggable={false} className="size-full rounded-[4px] object-cover object-top" />
                    </button>
                  ))}
                </div>
                <button className="project-control" aria-label="Next image" onClick={() => select(index + 1)}>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </section>
        )}
        <ProjectInfo project={project} />
      </div>
    </dialog>
  );
}
