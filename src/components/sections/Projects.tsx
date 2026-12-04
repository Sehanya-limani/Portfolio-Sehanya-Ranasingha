import { useEffect, useState } from "react";
import { ExternalLink, Eye, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

import { projects } from "../../data/projects";
import type { Project } from "../../types/portfolio";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import Reveal from "../common/Reveal";

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const markImageFailed = (id: number) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <Section id="projects">
      <SectionHeader
        badge="Portfolio"
        title="Featured Projects"
        description="Selected projects across commerce, legal services, pharmacy inventory, and full stack application development."
        variant="alt"
      />

      <div className="card-grid card-grid-2">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="project-card premium-card card-inner flex h-full flex-col gap-5 overflow-hidden"
            >
                <div className="project-preview relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.03]">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-90`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_30%)]" />

                  <div className="relative z-10 flex h-full flex-col gap-4 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2">
                          {project.category && (
                            <span
                              className={`badge-tech border text-[10px] uppercase tracking-[0.18em] ${project.categoryClass}`}
                            >
                              {project.category}
                            </span>
                          )}
                          {project.featured && (
                            <span className="badge-tech border border-white/15 bg-white/10 text-[10px] uppercase tracking-[0.18em] text-white/80">
                              Featured Demo
                            </span>
                          )}
                          {project.contribution && (
                            <span className="badge-tech border border-amber-400/25 bg-amber-400/10 text-[10px] uppercase tracking-[0.16em] text-amber-200">
                              {project.contribution}
                            </span>
                          )}
                        </div>
                        <h3 className="text-card-title-lg text-white">{project.title}</h3>
                      </div>

                      {project.icon && (
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-base font-bold text-white shadow-lg ${project.iconGradient}`}
                        >
                          {project.icon}
                        </div>
                      )}
                    </div>

                    <div className="mt-auto rounded-[1.1rem] border border-white/10 bg-slate-950/35 p-3 shadow-inner shadow-black/20 backdrop-blur-sm">
                      {project.previewImage && !failedImages[project.id] ? (
                        <img
                          src={project.previewImage}
                          alt={project.previewAlt ?? `${project.title} preview`}
                          loading="lazy"
                          onError={() => markImageFailed(project.id)}
                          className="project-demo-image rounded-[0.9rem]"
                        />
                      ) : (
                        <div className="project-demo-fallback flex flex-col justify-between rounded-[0.9rem] bg-slate-950/50 p-4">
                          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/65">
                            <span>Live layout</span>
                            <span>{project.icon ?? "UI"}</span>
                          </div>
                          <div className="space-y-3">
                            <div className="h-3 w-24 rounded-full bg-white/20" />
                            <div className="h-20 rounded-2xl bg-white/10" />
                            <div className="grid grid-cols-3 gap-3">
                              <div className="h-16 rounded-2xl bg-white/10" />
                              <div className="h-16 rounded-2xl bg-white/10" />
                              <div className="h-16 rounded-2xl bg-white/10" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {project.demoHighlights && (
                      <div className="flex flex-wrap gap-2">
                        {project.demoHighlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4">
                  <p className="text-body-sm text-slate-300">
                    {project.longDescription ?? project.description}
                  </p>

                  <div className="tag-group">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="badge-tech text-[10px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-actions mt-auto border-t border-white/[0.08] pt-4">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action project-action--secondary"
                      >
                        <FaGithub size={14} />
                        Source Code
                      </a>
                    ) : (
                      <span className="project-action project-action--disabled">
                        <FaGithub size={14} />
                        GitHub not published
                      </span>
                    )}
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action project-action--primary"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    ) : project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-action project-action--primary"
                      >
                        <ExternalLink size={14} />
                        Demo Preview
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="project-action project-action--primary"
                      >
                        <Eye size={14} />
                        View Details
                      </button>
                    )}
                  </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="premium-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                {selectedProject.category && (
                  <span
                    className={`badge-tech border text-[10px] uppercase tracking-[0.18em] ${selectedProject.categoryClass}`}
                  >
                    {selectedProject.category}
                  </span>
                )}
                {selectedProject.contribution && (
                  <span className="badge-tech border border-amber-400/25 bg-amber-400/10 text-[10px] uppercase tracking-[0.16em] text-amber-200">
                    {selectedProject.contribution}
                  </span>
                )}
              </div>

              <h3 id="project-modal-title" className="mt-3 text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              {selectedProject.previewImage && !failedImages[selectedProject.id] && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/50 p-2">
                  <img
                    src={selectedProject.previewImage}
                    alt={selectedProject.previewAlt ?? `${selectedProject.title} preview`}
                    onError={() => markImageFailed(selectedProject.id)}
                    className="project-demo-image rounded-xl"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.longDescription ?? selectedProject.description}
              </p>

              {selectedProject.demoHighlights && selectedProject.demoHighlights.length > 0 && (
                <div className="mt-5">
                  <p className="section-label text-[10px] text-slate-400">Key Highlights</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.demoHighlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <p className="section-label text-[10px] text-slate-400">Tech Stack</p>
                <div className="tag-group mt-2.5">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="badge-tech text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions mt-6 border-t border-white/10 pt-5">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-action project-action--secondary"
                  >
                    <FaGithub size={14} />
                    Source Code
                  </a>
                )}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-action project-action--primary"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
