import { sections, skills } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 border-t-2 border-[#1b2430] px-5 py-14 md:px-10 dark:border-[#d7dee6]">
      <Reveal>
        <SectionHeading
          title={sections.skills.title}
          eyebrow={sections.skills.eyebrow}
          description={sections.skills.description}
        />
      </Reveal>

      <div className="border-2 border-[#1b2430] dark:border-[#d7dee6]">
        {skills.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.03}>
            <article
              className={`grid gap-3 px-5 py-5 md:grid-cols-[180px_1fr] md:items-start ${
                index > 0 ? 'border-t-2 border-[#1b2430] dark:border-[#d7dee6]' : ''
              }`}
            >
              <h3 className="font-display text-2xl font-extrabold">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
