import { site, socials } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t-2 border-[#1b2430] px-5 py-6 md:px-10 dark:border-[#d7dee6]">
      <div className="flex flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {site.name} · {site.title}
        </p>
        <div className="flex flex-wrap gap-4">
          <a href={site.resumePath} download={site.resumeFileName} className="text-link">
            Resume
          </a>
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              className="text-link"
            >
              {item.label}
            </a>
          ))}
          <a href="#hero" className="text-link">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
