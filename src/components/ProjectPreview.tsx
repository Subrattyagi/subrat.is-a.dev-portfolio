import type { ProjectItem } from '../data/portfolio'

type ProjectPreviewProps = {
  project: ProjectItem
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div className="bg-[#f7f4ee] p-4 text-[#1b2430] md:p-5 dark:bg-[#1a222c] dark:text-[#eef2f5]">
      <div className="border border-[#1b2430] bg-[#fffdf8] dark:border-[#d7dee6] dark:bg-[#121820]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b2430] px-4 py-3 dark:border-[#d7dee6]">
          <div>
            <p className="text-sm font-semibold text-accent">Sheet {project.index}</p>
            <p className="text-xs text-[#5c6773] dark:text-[#b7c0c9]">{project.period}</p>
          </div>
          <span className="border border-[#1b2430] px-2 py-1 text-[11px] font-semibold dark:border-[#d7dee6]">
            {project.spec}
          </span>
        </div>
        <div className="grid gap-3 p-4 md:grid-cols-3">
          {project.technologies.slice(0, 3).map((tech) => (
            <div key={tech} className="border border-[#1b2430] bg-white p-3 dark:border-[#d7dee6] dark:bg-[#18212b]">
              <p className="font-display text-2xl font-extrabold">{tech}</p>
            </div>
          ))}
        </div>
        <div className="px-4 pb-4">
          <p className="border border-[#1b2430] bg-white px-4 py-3 text-sm leading-6 dark:border-[#d7dee6] dark:bg-[#18212b]">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  )
}
