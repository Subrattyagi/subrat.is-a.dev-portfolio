import { projects, sections } from '../data/portfolio'
import { ProjectPreview } from './ProjectPreview'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 border-t-2 border-[#1b2430] px-5 py-14 md:px-10 dark:border-[#d7dee6]">
      <Reveal>
        <SectionHeading
          title={sections.projects.title}
          eyebrow={sections.projects.eyebrow}
          description={sections.projects.description}
        />
      </Reveal>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.05}>
            <article className="border-2 border-[#1b2430] dark:border-[#d7dee6]">
              <ProjectPreview project={project} />
              <div className="border-t-2 border-[#1b2430] px-5 py-6 dark:border-[#d7dee6]">
                <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-accent">Sheet {project.index}</p>
                    <h3 className="font-display text-4xl font-extrabold md:text-5xl">{project.title}</h3>
                    <p className="mt-1 text-lg text-muted dark:text-[#b7c0c9]">
                      {project.subtitle} · {project.period}
                    </p>
                  </div>
                  <p className="font-display text-2xl font-extrabold text-accent">{project.spec}</p>
                </div>
                <p className="mt-4 max-w-3xl text-base leading-7">{project.description}</p>
                <ul className="mt-4 space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="grid grid-cols-[14px_1fr] gap-2 text-sm leading-7 md:text-base">
                      <span aria-hidden="true">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.liveUrl || project.githubUrl ? (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                        Live Demo
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                        Source
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
