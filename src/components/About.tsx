import { about, mindset } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="scroll-mt-28 border-t-2 border-[#1b2430] px-5 py-14 md:px-10 dark:border-[#d7dee6]">
      <Reveal>
        <SectionHeading title={about.title} eyebrow={about.eyebrow} description={about.body[0]} />
      </Reveal>

      <Reveal className="space-y-4 text-base leading-7 text-muted md:text-lg dark:text-[#b7c0c9]">
        {about.body.slice(1).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>

      <div className="mt-8 grid border-2 border-[#1b2430] sm:grid-cols-2 dark:border-[#d7dee6]">
        {about.highlights.map((item, index) => (
          <article
            key={item.label}
            className={`px-5 py-5 ${index % 2 === 1 ? 'sm:border-l-2' : ''} ${
              index > 0 ? 'border-t-2' : ''
            } ${index === 1 ? 'sm:border-t-0' : ''} border-[#1b2430] dark:border-[#d7dee6]`}
          >
            <p className="text-sm text-muted dark:text-[#b7c0c9]">{item.label}</p>
            <p className="mt-2 font-display text-2xl leading-tight font-extrabold md:text-3xl">
              {item.value}
            </p>
          </article>
        ))}
        <article className="border-t-2 border-[#1b2430] px-5 py-5 sm:border-l-2 dark:border-[#d7dee6]">
          <p className="text-sm text-muted dark:text-[#b7c0c9]">Education</p>
          <p className="mt-2 font-display text-2xl leading-tight font-extrabold md:text-3xl">
            RJIT · B.Tech CSE · Oct 2022 – Jun 2026
          </p>
        </article>
      </div>

      <Reveal className="mt-8">
        <div className="border-2 border-[#1b2430] px-5 py-5 dark:border-[#d7dee6]">
          <p className="text-sm text-muted dark:text-[#b7c0c9]">Core Principle</p>
          <p className="mt-3 font-display text-2xl leading-tight font-extrabold md:text-3xl">
            {mindset.principle}
          </p>
        </div>
      </Reveal>
    </section>
  )
}
