import { motion, useReducedMotion } from 'framer-motion'
import { hero, projects, site, socials } from '../data/portfolio'
import { ProjectPreview } from './ProjectPreview'

const titleBlock = [
  ['Drawn by', site.name],
  ['Role', site.title],
  ['Location', site.location],
  ['Education', 'RJIT, B.Tech CSE'],
  ['Current', 'SDE-1, XGrowth LLC'],
  ['Sheets', `${projects.length} projects`],
] as const

export function Hero() {
  const reduceMotion = useReducedMotion()
  const featured = projects[0]

  return (
    <section id="hero" className="scroll-mt-28 px-5 pt-10 pb-12 md:px-10 md:pt-12">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-display text-[clamp(3.6rem,9.4vw,6.8rem)] leading-[0.84] font-black tracking-tight">
          {site.shortName}
          <span className="block">Tyagi</span>
        </h1>
        <p className="mt-5 text-xl font-medium text-accent md:text-2xl">{hero.kicker}</p>
        <p className="mt-7 max-w-3xl font-display text-3xl leading-[1.05] font-extrabold md:text-5xl">
          {hero.headline}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg dark:text-[#b7c0c9]">
          {hero.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#experience" className="btn-primary">
            Explore Systems
          </a>
          <a href="#contact" className="btn-secondary">
            Get In Touch
          </a>
          {socials
            .filter((item) => item.label !== 'Email')
            .map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-link px-1"
              >
                {item.label}
              </a>
            ))}
        </div>
      </motion.div>

      {featured ? (
        <a
          href="#projects"
          className="mt-10 block border-2 border-[#1b2430] transition-colors hover:border-accent dark:border-[#d7dee6]"
        >
          <ProjectPreview project={featured} />
          <div className="grid gap-2 border-t-2 border-[#1b2430] px-5 py-5 md:grid-cols-[auto_1fr] md:items-end md:gap-5 dark:border-[#d7dee6]">
            <p className="text-sm font-semibold text-accent">Sheet {featured.index}</p>
            <div>
              <h2 className="font-display text-4xl font-extrabold md:text-5xl">{featured.title}</h2>
              <p className="mt-1 text-lg text-muted dark:text-[#b7c0c9]">{featured.subtitle}</p>
            </div>
          </div>
        </a>
      ) : null}

      <div className="grid border-2 border-t-0 border-[#1b2430] sm:grid-cols-2 dark:border-[#d7dee6]">
        {titleBlock.map(([label, value], index) => (
          <div
            key={label}
            className={`px-5 py-4 ${index % 2 === 1 ? 'sm:border-l-2' : ''} ${
              index > 1 ? 'border-t-2' : index === 1 ? 'border-t-2 sm:border-t-0' : ''
            } border-[#1b2430] dark:border-[#d7dee6]`}
          >
            <p className="text-sm text-muted dark:text-[#b7c0c9]">{label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold md:text-3xl">{value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
