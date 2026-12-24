import { SOCIAL_LINKS } from '../data/content'

function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0 text-navy-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt-light"
    >
      <path
        d="M5.25 3.75H12.25V10.75M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function ContactLinks() {
  return (
    <section id="links" className="scroll-mt-20 bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[2.25rem] leading-[1.12] font-light tracking-[-0.025em] text-white sm:text-[2.85rem]">
              Elsewhere
            </h2>
            <p className="mt-4 max-w-[38ch] font-sans text-[16px] leading-[1.65] text-navy-muted">
              Follow ongoing work on data product platforms, Agentic AI, open data standards, and
              community events across these profiles.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-navy-rule border-t border-b border-navy-rule">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-5 transition-colors"
                  >
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-6">
                      <span className="font-sans text-[16px] font-medium text-white transition-colors duration-150 group-hover:text-cobalt-light sm:min-w-[200px]">
                        {link.name}
                      </span>
                      <span className="font-sans text-[14px] text-navy-muted">
                        {link.context}
                      </span>
                    </div>
                    <ExternalIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-20 flex flex-col justify-between gap-2 pt-8 font-sans text-[13.5px] text-navy-muted/85 sm:flex-row sm:items-center">
          <span>Tom De Wolf</span>
          <span>Flemish Region, Belgium</span>
        </footer>
      </div>
    </section>
  )
}
