import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "JAMB Forge | Structured JAMB Preparation Platform",
  description:
    "Alfirdaus JAMB Forge helps students prepare for JAMB with structured practice, learning, and progress tracking. Version 2.0 is coming soon.",
  alternates: {
    canonical: "/products/jamb-forge",
  },
  openGraph: {
    title: "Alfirdaus JAMB Forge | Prepare With Purpose",
    description:
      "Structured JAMB preparation designed to help students practise with direction and understand their progress.",
    url: "/products/jamb-forge",
  },
};

const principles = [
  {
    number: "01",
    title: "Structured preparation",
    text: "Move beyond answering random questions by giving preparation a clearer path and rhythm.",
  },
  {
    number: "02",
    title: "Purposeful practice",
    text: "Use practice as part of a learning process rather than treating every session as an isolated test.",
  },
  {
    number: "03",
    title: "Visible progress",
    text: "Help students understand where they are improving and where more attention may be needed.",
  },
];

const v2Areas = [
  "A more focused student experience",
  "Improved practice workflows",
  "Clearer performance visibility",
  "Better preparation structure",
];

export default function JambForgePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-[-12rem] top-[-10rem] size-[36rem] rounded-full bg-emerald/15 blur-[150px]" />
          <div className="absolute right-[-10rem] top-8 size-[32rem] rounded-full bg-gold/[0.08] blur-[150px]" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="site-container relative flex min-h-[calc(90vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="mb-7 flex flex-wrap items-center gap-4">
                <p className="eyebrow">Alfirdaus JAMB Forge</p>

                <span className="rounded-full border border-gold/20 bg-gold/[0.06] px-3 py-1 text-[0.56rem] font-medium uppercase tracking-[0.13em] text-gold">
                  Version 2.0 coming soon
                </span>
              </div>

              <h1 className="text-balance text-[clamp(3.2rem,6vw,6rem)] font-light leading-[0.97] tracking-[-0.06em] text-ivory">
                Prepare with purpose.
                <br />
                <span className="gold-text">Practice with direction.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base font-light leading-8 text-white/48 md:text-[1.05rem]">
                JAMB Forge is a structured preparation platform designed to
                help students combine practice, learning, and progress
                awareness instead of simply working through questions without
                direction.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact?interest=jamb-forge"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-6 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
                >
                  Get Version 2.0 updates
                </Link>

                <a
                  href="#version-2"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] px-6 text-[0.75rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
                >
                  What&apos;s changing
                  <span className="ml-3 text-gold" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            {/* Abstract student dashboard */}
            <div className="relative hidden lg:block">
              <div
                className="absolute -inset-12 bg-gold/[0.05] blur-[100px]"
                aria-hidden="true"
              />

              <div className="relative border border-white/[0.08] bg-[#0a100c]/95 p-3 shadow-2xl shadow-black/40">
                <div className="flex h-11 items-center justify-between border-b border-white/[0.06] px-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-gold" />
                    <span className="text-[0.58rem] uppercase tracking-[0.15em] text-white/35">
                      Student preparation
                    </span>
                  </div>

                  <span className="text-[0.55rem] text-white/20">
                    JAMB Forge 2.0
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-[0.55rem] uppercase tracking-[0.16em] text-gold/65">
                    This week
                  </p>

                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-light text-ivory">
                        Preparation overview
                      </p>
                      <p className="mt-2 text-[0.6rem] text-white/25">
                        Your learning activity at a glance
                      </p>
                    </div>

                    <span className="text-sm text-emerald-light">
                      On track
                    </span>
                  </div>

                  <div className="mt-7 grid grid-cols-3 gap-2">
                    {[
                      ["72%", "Accuracy"],
                      ["180", "Questions"],
                      ["12h", "Study time"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="border border-white/[0.06] bg-white/[0.02] p-4"
                      >
                        <p className="text-xl font-light text-white/80">
                          {value}
                        </p>
                        <p className="mt-1 text-[0.52rem] text-white/25">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 border border-white/[0.06] bg-white/[0.018] p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.62rem] text-white/55">
                        Subject readiness
                      </p>
                      <p className="text-[0.55rem] text-white/25">
                        Current progress
                      </p>
                    </div>

                    <div className="mt-6 space-y-5">
                      {[
                        ["English", "82%", "82%"],
                        ["Mathematics", "74%", "74%"],
                        ["Physics", "68%", "68%"],
                        ["Chemistry", "77%", "77%"],
                      ].map(([subject, score, width]) => (
                        <div key={subject}>
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-[0.58rem] text-white/40">
                              {subject}
                            </span>
                            <span className="text-[0.56rem] text-gold/80">
                              {score}
                            </span>
                          </div>

                          <div className="h-1 overflow-hidden bg-white/[0.05]">
                            <div
                              className="h-full bg-emerald-light"
                              style={{ width }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="eyebrow">The challenge</p>

              <h2 className="mt-5 max-w-lg text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Access to questions is not the same as having a preparation
                strategy.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base font-light leading-8 text-white/45">
                Students can have textbooks, past questions, and online
                resources and still struggle to prepare consistently. The
                missing piece is often structure: knowing what to practise,
                understanding performance, and seeing where improvement is
                needed.
              </p>

              <div className="mt-11 border-t border-white/[0.07]">
                {principles.map((principle) => (
                  <article
                    key={principle.number}
                    className="grid gap-4 border-b border-white/[0.07] py-7 md:grid-cols-[4rem_0.9fr_1.2fr]"
                  >
                    <span className="font-mono text-[0.62rem] text-gold/50">
                      {principle.number}
                    </span>

                    <h3 className="text-sm font-medium text-ivory">
                      {principle.title}
                    </h3>

                    <p className="text-[0.78rem] font-light leading-6 text-white/35">
                      {principle.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Version 2 */}
      <section id="version-2" className="scroll-mt-24 bg-ink">
        <div className="site-container section-space">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="inline-flex rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold">
                Version 2.0
              </span>

              <h2 className="mt-7 max-w-lg text-[clamp(2.4rem,4.5vw,4.5rem)] font-light leading-[1.06] tracking-[-0.045em] text-ivory">
                The next version of Forge is almost here.
              </h2>

              <p className="mt-7 max-w-lg text-sm font-light leading-7 text-white/40">
                Version 2.0 is being upgraded around a more deliberate
                preparation experience. We&apos;ll publish the final feature
                set when the release is ready rather than promise functionality
                before it ships.
              </p>
            </div>

            <div className="grid border-t border-white/[0.07] sm:grid-cols-2">
              {v2Areas.map((item, index) => (
                <article
                  key={item}
                  className={`min-h-52 border-b border-white/[0.07] p-7 ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  }`}
                >
                  <span className="font-mono text-[0.6rem] text-gold/45">
                    V2.{index + 1}
                  </span>

                  <h3 className="mt-10 max-w-xs text-lg font-medium leading-7 text-ivory">
                    {item}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product philosophy */}
      <section className="border-y border-white/[0.06] bg-emerald-dark/20">
        <div className="site-container py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="eyebrow">The idea behind Forge</p>

            <blockquote className="mt-7 text-balance text-[clamp(2.2rem,4.5vw,4.4rem)] font-light leading-[1.1] tracking-[-0.045em] text-ivory">
              A student should know more than whether an answer was{" "}
              <span className="text-gold">right or wrong.</span>
            </blockquote>

            <p className="mt-8 max-w-2xl text-sm font-light leading-8 text-white/40">
              Good preparation also means understanding patterns, identifying
              weak areas, and building consistency over time. JAMB Forge is
              being developed around that principle.
            </p>
          </div>
        </div>
      </section>

      {/* Release CTA */}
      <section className="bg-ink-soft">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">Version 2.0</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                Be among the first to know when the new Forge goes live.
              </h2>
            </div>

            <Link
              href="/contact?interest=jamb-forge"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Get release updates
              <span className="ml-3" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <p className="mt-12 border-t border-white/[0.06] pt-5 text-[0.58rem] leading-5 text-white/22">
            JAMB Forge is an independent educational preparation product by
            Alfirdaus Technologies Limited and is not affiliated with or
            endorsed by the Joint Admissions and Matriculation Board (JAMB).
          </p>
        </div>
      </section>
    </>
  );
}