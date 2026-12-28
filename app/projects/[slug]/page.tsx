
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Project = {
  number: string;
  category: string;
  title: string;
  subtitle: string;
  overview: string;
  challenge: string;
  approach: string[];
  technologies: string[];
  learning: string;
  architecture?: {
    steps: {
      title: string;
      description: string;
    }[];
  };
};

const projects: Record<string, Project> = {
  "enterprise-data-intelligence": {
    number: "01",
    category: "GENERATIVE AI · KNOWLEDGE GRAPHS",
    title: "Making enterprise data intelligent.",
    subtitle:
      "Connecting fragmented enterprise information through agentic workflows and knowledge graphs.",
    overview:
      "Enterprise systems often contain valuable information spread across disconnected databases and inconsistent records. This project explores an agentic approach to transforming part master data into structured, connected knowledge that supports downstream analytics.",
    challenge:
      "Part master data can contain inconsistent naming conventions, aliases, typographical errors, and cross-references. These inconsistencies make it difficult to establish reliable relationships and derive meaningful insights.",
    approach: [
      "Designed an ingestion workflow to bring part master data from Oracle into a processing pipeline.",
      "Used LangGraph-based agentic workflows to identify entities, resolve aliases, normalize records, and establish canonical part names.",
      "Represented entity relationships in Neo4j to create a connected knowledge graph.",
      "Explored distributed processing using Kafka and worker nodes, with AWS Bedrock supporting LLM-powered tasks.",
      "Added guardrails, hallucination filtering, and validation steps to improve the reliability of AI-generated results.",
      "Connected the structured information to downstream part lifecycle and MTBUR analytics use cases.",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "Neo4j",
      "Oracle",
      "Kafka",
      "AWS Bedrock",
    ],
    learning:
      "Building reliable agentic systems requires more than connecting LLMs. Data quality, deterministic validation, observability, and clear boundaries between AI reasoning and application logic are equally important.",
    architecture: {
      steps: [
        {
          title: "Data ingestion",
          description: "Oracle part master data",
        },
        {
          title: "Distributed processing",
          description: "Kafka and worker nodes",
        },
        {
          title: "Agentic data processing",
          description: "LangGraph, entity resolution, and validation",
        },
        {
          title: "Knowledge graph",
          description: "Neo4j entity relationships",
        },
        {
          title: "Business intelligence",
          description: "Part lifecycle and MTBUR analytics",
        },
      ],
    },
  },

  "intelligent-aviation-search": {
    number: "02",
    category: "NATURAL LANGUAGE SEARCH",
    title: "Finding meaning beyond keywords.",
    subtitle:
      "Making complex aviation maintenance information accessible through natural-language search.",
    overview:
      "This project explores a natural-language search experience for aviation maintenance information. Instead of requiring users to understand complex search syntax, the system translates questions into structured Elasticsearch queries and retrieves relevant information.",
    challenge:
      "Traditional keyword search can miss relevant information when users phrase questions differently from the terminology used in technical records. Complex filters and search syntax also create friction for users.",
    approach: [
      "Built an LLM-powered workflow that translates natural-language questions into Elasticsearch DSL.",
      "Used AWS Bedrock models to generate structured queries with confidence scoring.",
      "Combined lexical retrieval with dense vector search using 768-dimensional embeddings.",
      "Added deterministic query validation and fuzzy normalization to improve query reliability.",
      "Explored evaluation pipelines, prompt versioning, prompt caching, and token cost tracking.",
      "Used Elasticsearch-backed conversational memory to support contextual interactions.",
    ],
    technologies: [
      "Python",
      "Elasticsearch",
      "AWS Bedrock",
      "Vector Search",
      "KNN",
      "RAG",
    ],
    learning:
      "Natural-language search is not simply a prompt-to-query problem. Reliable retrieval depends on query validation, retrieval strategy, evaluation, and understanding the structure of the underlying data.",
  },

  "document-and-agent-intelligence": {
    number: "03",
    category: "DOCUMENT AI · MULTI-AGENT SYSTEMS",
    title: "Turning information into action.",
    subtitle:
      "Combining document intelligence, retrieval systems, and collaborative AI agents.",
    overview:
      "This work explores how technical documents and specialized AI agents can be used to automate information-heavy workflows. It includes document retrieval for aviation maintenance insights and multi-agent customer support systems.",
    challenge:
      "Technical information is often buried in lengthy manuals and documents. Extracting the right information, preserving context, and turning it into useful outputs can require significant manual effort.",
    approach: [
      "Built a LangGraph and MCP-based RAG workflow to retrieve OEM battery capacity information from technical manuals.",
      "Used retrieved information to support functionality reports and predictive maintenance insights.",
      "Explored document extraction and retrieval workflows for structured technical information.",
      "Developed a separate multi-agent customer support assistant using LangGraph, CrewAI, and LangChain.",
      "Explored MCP integrations and the OpenAI Agents SDK to coordinate tools and specialized agent workflows.",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "MCP",
      "RAG",
      "CrewAI",
      "LangChain",
      "OpenAI Agents SDK",
    ],
    learning:
      "Document intelligence requires careful retrieval and context preservation. Multi-agent systems also need well-defined responsibilities, controlled tool access, and clear communication between components.",
  },
};

function LoadingProject() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] px-6 py-32">
      <div className="mx-auto max-w-5xl text-[var(--color-text-secondary)]">
        Loading project...
      </div>
    </main>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<LoadingProject />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      {/* Navigation */}
      <header className="border-b border-[var(--color-border)]">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            LD<span className="text-[var(--color-accent)]">.</span>
          </Link>

          <Link
            href="/#work"
            className="text-sm text-[var(--color-text-secondary)] transition hover:text-[var(--color-accent)]"
          >
            ← Back to work
          </Link>
        </nav>
      </header>

      {/* Project Hero */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-6 text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
          PROJECT {project.number} / {project.category}
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          {project.title}
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--color-text-secondary)]">
          {project.subtitle}
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-secondary)]"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="bg-[var(--color-surface)] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
              01 — OVERVIEW
            </p>
            <h2 className="mt-4 text-3xl font-semibold">
              The idea behind it.
            </h2>
          </div>

          <p className="text-base leading-8 text-[var(--color-text-secondary)]">
            {project.overview}
          </p>
        </div>
      </section>

      {/* Architecture */}
      {project.architecture && (
        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
              02 — SYSTEM DESIGN
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              How the system works.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-[var(--color-text-secondary)]">
              A conceptual view of the major components and how information
              moves through the system.
            </p>

            <div className="mt-12 space-y-3">
              {project.architecture.steps.map((step, index) => (
                <div key={step.title}>
                  <div className="flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-5">
                      <span className="text-sm font-medium text-[var(--color-accent)]">
                        0{index + 1}
                      </span>
                      <h3 className="font-semibold">{step.title}</h3>
                    </div>

                    <p className="text-sm text-[var(--color-text-secondary)] md:text-right">
                      {step.description}
                    </p>
                  </div>

                  {index !== project.architecture.steps.length - 1 && (
                    <div className="py-2 text-center text-[var(--color-accent)]">
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Challenge */}
      <section className="bg-[var(--color-surface)] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
              {project.architecture ? "03" : "02"} — THE CHALLENGE
            </p>
            <h2 className="mt-4 text-3xl font-semibold">
              What needed solving?
            </h2>
          </div>

          <p className="text-base leading-8 text-[var(--color-text-secondary)]">
            {project.challenge}
          </p>
        </div>
      </section>

      {/* Approach */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
            {project.architecture ? "04" : "03"} — APPROACH
          </p>

          <h2 className="mt-4 text-3xl font-semibold">
            Engineering the solution.
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {project.approach.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-7"
              >
                <span className="text-sm font-medium text-[var(--color-accent)]">
                  0{index + 1}
                </span>

                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-[var(--color-surface)] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
              {project.architecture ? "05" : "04"} — TECHNOLOGIES
            </p>
            <h2 className="mt-4 text-3xl font-semibold">
              Tools behind the work.
            </h2>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium tracking-[0.18em] text-[var(--color-accent)]">
            {project.architecture ? "06" : "05"} — REFLECTION
          </p>

          <h2 className="mt-4 text-3xl font-semibold">
            What I learned.
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--color-text-secondary)]">
            {project.learning}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-[var(--color-text-muted)] md:flex-row">
          <p>© 2026 Likhitha Durusoju</p>

          <Link
            href="/"
            className="transition hover:text-[var(--color-accent)]"
          >
            Back to homepage ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}
