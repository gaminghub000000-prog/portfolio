import { portfolio } from "@/data/portfolio";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(99,102,241,0.22),transparent_70%)]"
      />

      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-zinc-800/70 bg-zinc-950/75 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-zinc-100 transition hover:text-indigo-400"
          >
            {portfolio.name}
          </a>
          <div className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#projects" className="transition hover:text-zinc-100">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-zinc-100">
              Skills
            </a>
            <a href="#about" className="transition hover:text-zinc-100">
              About
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-700 px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-indigo-400 hover:bg-indigo-500/10"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-24 sm:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {portfolio.availability}
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
            {portfolio.role} crafting clean, modern products for the web.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            {portfolio.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
            >
              View Projects
            </a>
            <a
              href={`mailto:${portfolio.email}`}
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
            >
              Get in Touch
            </a>
            {portfolio.social.github && (
              <a
                href={portfolio.social.github}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2.5 text-sm text-zinc-400 transition hover:text-white"
              >
                GitHub →
              </a>
            )}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 border-t border-zinc-800/80 py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-indigo-400">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Projects
              </h2>
            </div>
            <p className="hidden text-sm text-zinc-500 sm:block">
              Edit <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-300">src/data/portfolio.ts</code>
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.projects.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition hover:border-zinc-700 hover:bg-zinc-900/80"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-medium text-white group-hover:text-indigo-300 transition">
                      {project.title}
                    </h3>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="text-zinc-500 transition hover:text-white"
                    >
                      ↗
                    </a>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 border-t border-zinc-800/80 py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-indigo-400">
            Toolkit
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Skills &amp; Technologies
          </h2>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {portfolio.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-200 transition hover:border-indigo-500/50 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-t border-zinc-800/80 py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-indigo-400">
            About
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            A quick introduction
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">
            {portfolio.about}
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-zinc-800/80 py-20">
          <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900/90 to-zinc-950 p-8 sm:p-12">
            <p className="text-xs font-medium uppercase tracking-widest text-indigo-400">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
              Have a project, collaboration, or opportunity in mind? Reach out anytime.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolio.email}`}
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
              >
                {portfolio.email}
              </a>
              {portfolio.social.github && (
                <a
                  href={portfolio.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
                >
                  GitHub
                </a>
              )}
              {portfolio.social.linkedin && (
                <a
                  href={portfolio.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {year} {portfolio.name}. All rights reserved.
          </p>
          <p>Built with Next.js &amp; Tailwind CSS · Deployed on Vercel</p>
        </div>
      </footer>
    </div>
  );
}
