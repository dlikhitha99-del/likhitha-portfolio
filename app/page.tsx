
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "GENERATIVE AI · KNOWLEDGE GRAPHS",
    title: "Making enterprise data intelligent.",
    description:
      "Building an agentic pipeline that transforms disconnected enterprise data into structured, connected knowledge for meaningful analytics.",
    technologies: ["LangGraph", "Neo4j", "Oracle", "Kafka", "AWS Bedrock"],
    slug: "enterprise-data-intelligence",
  },
  {
    number: "02",
    category: "NATURAL LANGUAGE SEARCH",
    title: "Finding meaning beyond keywords.",
    description:
      "Exploring natural-language interfaces that translate complex questions into structured search queries using hybrid retrieval and validation.",
    technologies: ["Elasticsearch", "AWS Bedrock", "KNN", "RAG"],
    slug: "intelligent-aviation-search",
  },
  {
    number: "03",
    category: "DOCUMENT AI · MULTI-AGENT SYSTEMS",
    title: "Turning information into action.",
    description:
      "Creating intelligent systems that extract knowledge from technical documents and coordinate specialized AI agents to solve complex tasks.",
    technologies: ["LangGraph", "MCP", "RAG", "CrewAI", "Python"],
    slug: "document-and-agent-intelligence",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight"
          >
            LD<span className="text-[var(--color-accent)]">.</span>
          </Link>

          <div className="flex items-center gap-7 text-sm text-[var(--color-text-secondary)]">
            <a href="#about" className="transition hover:text-[var(--color-accent)]">
              About
            </a>
            <a href="#work" className="transition hover:text-[var(--color-accent)]">
              Work
            </a>
            <a href="#contact" className="transition hover:text-[var(--color-accent)]">
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid min-h-[620px] max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-[1.4fr_0.6fr]">
        <div>
          <p className="mb-6 text-sm font-medium tracking-[0.2em] text-[var(--color-accent)]">
            AI ENGINEER · SOFTWARE DEVELOPER
          </p>

          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
            Likhitha
            <br />
            Durusoju<span className="text-[var(--color-accent)]">.</span>
          </h1>

          <p className="mt-5 text-lg font-light tracking-wide text-[var(--color-text-muted)]">
            Somewhere between becoming and belonging.
          </p>

          <p className="mt-9 max-w-xl text-lg leading-8 text-[var(--color-text-secondary)]">
            I build intelligent systems at the intersection of artificial
            intelligence, data engineering, and software development.
            Interested in turning complex problems into thoughtful,
            practical solutions.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="rounded-md bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--color-accent-hover)]"
            >
              Explore my work <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/likhitha-durusoju/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--color-text)] transition hover:text-[var(--color-accent)]"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Minimal identity visual */}
        <div className="hidden md:flex justify-center">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[var(--color-border)]">
            <div className="absolute h-56 w-56 rounded-full border border-[var(--color-border)]" />
            <div className="absolute h-40 w-40 rounded-full bg-[var(--color-surface)]" />
            <span className="relative text-8xl font-light tracking-tighter text-[var(--color-accent)]">
              L.
            </span>
            <span className="absolute right-5 top-12 h-3 w-3 rounded-full bg-[var(--color-accent)]" />
            <span className="absolute bottom-12 left-7 h-2 w-2 rounded-full bg-[var(--color-text-muted)]" />
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="bg-[var(--color-surface)] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
                SELECTED WORK
              </p>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Things I&apos;ve been building.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-[var(--color-text-secondary)]">
              A collection of ideas and engineering work across AI,
              information retrieval, and intelligent applications.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex min-h-[310px] flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]"
              >
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.16em] text-[var(--color-accent)]">
                      {project.category}
                    </span>
                    <span className="text-sm text-[var(--color-text-muted)]">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="max-w-md text-2xl font-semibold leading-snug tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--color-text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-[var(--color-surface)] px-3 py-1 text-xs text-[var(--color-text-secondary)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <span className="text-lg text-[var(--color-accent)] transition group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-3 text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
              A LITTLE ABOUT ME
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Curiosity drives the work.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[var(--color-text-secondary)]">
            <p>
              My journey spans data science and software engineering,
              with a growing focus on building reliable AI-powered
              applications.
            </p>

            <p>
              I enjoy exploring how systems work beneath the surface:
              how information is represented, how agents collaborate,
              and how software can make complex workflows simpler.
            </p>

            <p>
              Beyond engineering, I&apos;m someone who enjoys learning,
              reading, exploring new ideas, and finding meaning in the
              process of becoming.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-[var(--color-surface)] px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
            GET IN TOUCH
          </p>

          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Have an interesting idea?
            <br />
            Let&apos;s connect.
          </h2>

          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <a
              href="mailto:dlikhitha99@gmail.com"
              className="font-medium text-[var(--color-accent)] hover:underline"
            >
              dlikhitha99@gmail.com ↗
            </a>

            <a
              href="https://www.linkedin.com/in/likhitha-durusoju/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 text-xs text-[var(--color-text-muted)] md:flex-row">
          <p>© 2026 Likhitha Durusoju</p>
          <p>Designed with curiosity and built with code.</p>
        </div>
      </footer>
    </main>
  );
}
