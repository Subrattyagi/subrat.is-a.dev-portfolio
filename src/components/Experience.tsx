import { activities, education, experience, sections } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 border-t-2 border-[#1b2430] px-5 py-14 md:px-10 dark:border-[#d7dee6]">
      <Reveal>
        <SectionHeading
          title={sections.experience.title}
          eyebrow={sections.experience.eyebrow}
          description={sections.experience.description}
        />
      </Reveal>

      <div className="space-y-12">
        {experience.map((item, index) => (
          <Reveal key={item.company} delay={index * 0.05}>
            <article>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-accent">Role {String(index + 1).padStart(2, '0')}</p>
                {index === 0 ? (
                  <span className="border border-accent px-2 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
                    Current
                  </span>
                ) : null}
              </div>
              <div className="grid bg-[#1b2430] text-white sm:grid-cols-2 dark:bg-[#eef2f5] dark:text-[#121820]">
                {[
                  ['Company', item.company, false],
                  ['Role', item.role, false],
                  ['Period', item.period, true],
                  ['Location', item.location, false],
                ].map(([label, value, accent], cellIndex) => (
                  <div
                    key={String(label)}
                    className={`px-4 py-4 ${cellIndex % 2 === 1 ? 'sm:border-l sm:border-white/15 dark:sm:border-[#121820]/15' : ''} ${
                      cellIndex > 1 ? 'border-t border-white/15 dark:border-[#121820]/15' : cellIndex === 1 ? 'border-t border-white/15 sm:border-t-0 dark:border-[#121820]/15' : ''
                    }`}
                  >
                    <p className="text-xs tracking-wide uppercase opacity-70">{label}</p>
                    <p
                      className={`mt-1 font-display text-2xl leading-tight font-extrabold ${
                        accent ? 'text-[#f0a089]' : ''
                      }`}
                    >
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 max-w-3xl text-base leading-7 text-muted dark:text-[#b7c0c9]">
                {item.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="grid grid-cols-[14px_1fr] gap-2 text-sm leading-7 md:text-base">
                    <span aria-hidden="true">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <p className="text-sm font-semibold">Technologies</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div id="education" className="mt-14 scroll-mt-28">
        <Reveal>
          <SectionHeading
            title={sections.education.title}
            eyebrow={sections.education.eyebrow}
            description={sections.education.description}
          />
        </Reveal>

        <div className="space-y-6">
          {education.map((item) => (
            <Reveal key={item.school}>
              <article className="border-t-2 border-[#1b2430] pt-5 dark:border-[#d7dee6]">
                <p className="text-sm font-semibold text-accent">{item.period}</p>
                <h3 className="mt-2 font-display text-3xl font-extrabold">{item.school}</h3>
                <p className="mt-2 text-base">
                  {item.degree} · {item.location}
                </p>
              </article>
            </Reveal>
          ))}

          {activities.map((item) => (
            <Reveal key={item.title} delay={0.05}>
              <article className="border-t-2 border-[#1b2430] pt-5 dark:border-[#d7dee6]">
                <p className="text-sm font-semibold text-accent">{item.period}</p>
                <h3 className="mt-2 font-display text-3xl font-extrabold">{item.title}</h3>
                <p className="mt-2 text-base">
                  {item.role} · {item.location}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
