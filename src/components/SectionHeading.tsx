type SectionHeadingProps = {
  title: string
  eyebrow: string
  description?: string
}

export function SectionHeading({ title, eyebrow, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-4xl">
      <p className="text-sm font-semibold tracking-[0.08em] text-accent uppercase">{eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl leading-[0.95] font-extrabold tracking-tight md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted md:text-lg dark:text-[#b7c0c9]">
          {description}
        </p>
      ) : null}
    </div>
  )
}
