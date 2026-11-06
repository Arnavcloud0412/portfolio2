import Link from "next/link";
import { notFound } from "next/navigation";
import { SystemInterfaceCapture } from "@/components/systems/SystemInterfaceCapture";
import { SystemPulseSection } from "@/components/systems/SystemPulseSection";
import { SystemTechStack } from "@/components/systems/SystemTechStack";
import { FadeIn } from "@/components/motion/FadeIn";
import { Burst, Squiggle } from "@/components/zine/Doodles";
import { TornEdge } from "@/components/zine/TornEdge";
import { getSystemHighlight } from "@/data/system-highlights";
import {
  allSystems,
  getSystemById,
  getSystemPath,
} from "@/data/systems";
import { getCanonicalUrl } from "@/lib/site-url";

const PAGE_THEMES = [
  {
    bg: "bg-hot",
    text: "text-white",
    chip: "border-white/40 bg-black/20 text-white",
    backHover: "hover:bg-black hover:text-[#cfff00] hover:border-[#cfff00]",
    tape: "pink" as const,
    edge: "text-hot",
  },
  {
    bg: "bg-cobalt",
    text: "text-white",
    chip: "border-white/40 bg-black/20 text-white",
    backHover: "hover:bg-black hover:text-[#cfff00] hover:border-[#cfff00]",
    tape: "white" as const,
    edge: "text-cobalt",
  },
  {
    bg: "bg-acid",
    text: "text-black",
    chip: "border-black/30 bg-black/10 text-black",
    backHover: "hover:bg-black hover:text-[#cfff00] hover:border-black",
    tape: "pink" as const,
    edge: "text-acid",
  },
  {
    bg: "bg-pink",
    text: "text-black",
    chip: "border-black/30 bg-black/10 text-black",
    backHover: "hover:bg-black hover:text-[#cfff00] hover:border-black",
    tape: "white" as const,
    edge: "text-pink",
  },
];

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return allSystems.map((system) => ({ id: system.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const system = getSystemById(id);
  if (!system) return { title: "System not found" };

  return {
    title: `${system.title} — System ${system.id}`,
    description: system.description,
    alternates: {
      canonical: getCanonicalUrl(`/systems/${system.id}`),
    },
    openGraph: {
      title: `${system.title} · System ${system.id}`,
      description: system.description,
      url: getCanonicalUrl(`/systems/${system.id}`),
      type: "article",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function SystemPage({ params }: PageProps) {
  const { id } = await params;
  const system = getSystemById(id);
  if (!system) notFound();

  const highlight = getSystemHighlight(id);

  const index = allSystems.findIndex((s) => s.id === id);
  const prev = index > 0 ? allSystems[index - 1] : null;
  const next = index < allSystems.length - 1 ? allSystems[index + 1] : null;
  const theme = PAGE_THEMES[index % PAGE_THEMES.length];

  return (
    <article>
      {/* Coloured cover page */}
      <header className={`relative ${theme.bg} ${theme.text}`}>
        <div className="page-padding pt-28 pb-20 md:pt-36 md:pb-28">
          <FadeIn>
            <Link
              href="/#work"
              className={`group inline-flex items-center gap-2 border-[3px] border-current px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${theme.backHover}`}
            >
              <span className="transition-transform group-hover:-translate-x-1">←</span>
              All projects
            </Link>
          </FadeIn>

          <div className="mt-12 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <FadeIn delay={0.05}>
                <p
                  className={`mb-5 inline-block -rotate-1 border px-2 py-0.5 font-mono text-[11px] tracking-[0.1em] uppercase ${theme.chip}`}
                >
                  Project {system.id}
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="zine-mega text-[clamp(3.75rem,11vw,10rem)] break-words">
                  {system.title}
                </h1>
              </FadeIn>

              <FadeIn delay={0.2} className="mt-6 flex flex-wrap gap-2">
                {[...system.tags, system.year].map((tag) => (
                  <span
                    key={tag}
                    className={`inline-block border px-2 py-0.5 font-mono text-[11px] tracking-[0.1em] uppercase ${theme.chip}`}
                  >
                    {tag}
                  </span>
                ))}
              </FadeIn>

              <FadeIn
                delay={0.25}
                className="print-shadow mt-10 grid max-w-xl gap-6 border-[3px] border-ink bg-offwhite p-6 text-ink sm:grid-cols-2"
              >
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                    Status
                  </p>
                  <p className="mt-1 text-sm font-medium md:text-base">{system.status}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                    Scope
                  </p>
                  <p className="mt-1 text-sm font-medium md:text-base">{system.scope}</p>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.3} direction="left" className="relative">
              <SystemInterfaceCapture id={system.id} title={system.title} tape={theme.tape} />
              <Burst className="absolute -top-8 -right-3 h-14 w-14 text-current" delay={0.5} />
            </FadeIn>
          </div>
        </div>
      </header>

      {/* Paper body */}
      <div className="relative bg-seashell">
        <TornEdge position="top" className="text-white" seed={index + 2} />

        <div className="page-padding pt-16 pb-24 md:pt-24 md:pb-32">
          <FadeIn>
            <section className="grid gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-20">
              <div>
                <h2 className="zine-display text-[clamp(2.5rem,5vw,4.5rem)]">
                  The
                  <br />
                  story
                </h2>
                <Squiggle className="mt-4 block h-4 w-40 text-hot" />
              </div>
              <div className="space-y-5 text-base leading-relaxed md:text-lg md:leading-8 lg:columns-1">
                {system.summary.map((paragraph, i) => (
                  <p key={paragraph.slice(0, 40)} className={i === 0 ? "text-xl font-medium md:text-2xl md:leading-9" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          </FadeIn>

          <section className="mt-20 md:mt-28">
            <FadeIn>
              <h2 className="zine-display mb-10 text-[clamp(2.5rem,5vw,4.5rem)]">
                Built with
              </h2>
            </FadeIn>
            <SystemTechStack technologies={system.technologies} />
          </section>

          {highlight && (
            <section className="mt-20 md:mt-28">
              <FadeIn delay={0.1}>
                <SystemPulseSection highlight={highlight} />
              </FadeIn>
            </section>
          )}

          <nav className="mt-20 grid gap-4 md:mt-28 md:grid-cols-2">
            {prev ? (
              <Link
                href={getSystemPath(prev.id)}
                className="group print-shadow-sm border-[3px] border-ink bg-offwhite p-6 text-ink transition-colors hover:bg-[#cfff00] hover:text-black"
              >
                <span className="font-mono text-xs tracking-[0.14em] uppercase group-hover:text-black/70">
                  ← {prev.id}
                </span>
                <span className="zine-display mt-2 block text-3xl md:text-4xl">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={getSystemPath(next.id)}
                className="group print-shadow-sm border-[3px] border-ink bg-offwhite p-6 text-right text-ink transition-colors hover:bg-pink hover:text-black"
              >
                <span className="font-mono text-xs tracking-[0.14em] uppercase group-hover:text-black/70">
                  {next.id} →
                </span>
                <span className="zine-display mt-2 block text-3xl md:text-4xl">{next.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
