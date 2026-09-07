import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hifz Management System for Islamic Schools",
  description:
    "Track Qur'an memorization, revision, student progress, class performance, and Hifz records with Alfirdaus Hifz, built around the real workflows of Islamic schools.",
  alternates: {
    canonical: "/products/hifz",
  },
  openGraph: {
    title: "Alfirdaus Hifz | Qur'an Memorization Management System",
    description:
      "Know where every student stands. Manage Qur'an memorization and revision with a system designed around Islamic schools.",
    url: "/products/hifz",
  },
};

const challenges = [
  {
    number: "01",
    title: "Records become fragmented",
    text: "Paper notebooks and separate class records make it difficult to maintain one reliable picture of a student's memorization journey.",
  },
  {
    number: "02",
    title: "Problems appear too late",
    text: "Without a clear overview, struggling students can go unnoticed until their memorization or revision has already fallen behind.",
  },
  {
    number: "03",
    title: "Progress is difficult to analyse",
    text: "School leaders need more than stored records. They need to understand how students, classes, and programmes are progressing.",
  },
];

const capabilities = [
  "Memorization progress tracking",
  "Revision and consistency records",
  "Student-level Hifz history",
  "Class performance overview",
  "Students requiring attention",
  "Teacher and management visibility",
];

export default function HifzPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden border-b border-white/[0.06] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-[-14rem] top-16 size-[35rem] rounded-full bg-emerald/15 blur-[150px]" />
          <div className="absolute right-[-10rem] top-[-4rem] size-[32rem] rounded-full bg-gold/[0.07] blur-[150px]" />

          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="site-container relative flex min-h-[calc(100vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-emerald-light" />
                <p className="eyebrow">Alfirdaus Hifz</p>
              </div>

              <h1 className="text-balance text-[clamp(3.2rem,6vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
                Know where every{" "}
                <span className="gold-text">student stands.</span>
              </h1>

              <p className="text-pretty mt-8 max-w-xl text-base font-light leading-8 text-white/50 md:text-[1.05rem]">
                A Hifz management system designed to help Islamic schools track
                Qur&apos;an memorization, revision, student progress, and class
                performance without depending on scattered paper records.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-6 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
                >
                  Discuss Hifz with us
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.025] px-6 text-[0.75rem] font-medium text-white/65 transition-colors hover:bg-white/[0.05] hover:text-ivory"
                >
                  See how it works
                  <span className="ml-3 text-gold" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>

              <p className="mt-8 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-white/25">
                Designed from real Qur&apos;an classroom experience
              </p>
            </div>

            {/* Product interface */}
            <div className="relative">
              <div
                className="absolute -inset-16 bg-emerald/[0.08] blur-[120px]"
                aria-hidden="true"
              />

              <div className="relative border border-white/[0.08] bg-[#0a100c]/95 p-3 shadow-2xl shadow-black/40">
                <div className="flex h-11 items-center justify-between border-b border-white/[0.06] px-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-light" />
                    <span className="text-[0.58rem] font-medium uppercase tracking-[0.14em] text-white/35">
                      Hifz overview
                    </span>
                  </div>

                  <span className="text-[0.55rem] text-white/20">
                    Academic session
                  </span>
                </div>

                <div className="p-5 md:p-7">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-[0.58rem] uppercase tracking-[0.15em] text-gold/65">
                        Qur&apos;an programme
                      </p>
                      <p className="mt-2 text-xl font-light text-ivory">
                        School performance
                      </p>
                    </div>

                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-light tracking-[-0.04em] text-ivory">
                        84
                      </span>
                      <span className="pb-1 text-xs text-gold">%</span>
                    </div>
                  </div>

                  <div className="mt-7 h-1.5 overflow-hidden bg-white/[0.05]">
                    <div className="h-full w-[84%] bg-gradient-to-r from-emerald to-emerald-light" />
                  </div>

                  <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      ["248", "Students"],
                      ["12", "Classes"],
                      ["31", "Juz this term"],
                      ["12", "Need attention"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="border border-white/[0.06] bg-white/[0.02] p-4"
                      >
                        <p className="text-lg font-light text-white/80">
                          {value}
                        </p>
                        <p className="mt-1 text-[0.52rem] text-white/25">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 border border-white/[0.06] bg-white/[0.018]">
                    {[
                      ["Ahmad Ibrahim", "Al-Baqarah", "8 Juz", "92%"],
                      ["Maryam Yusuf", "Ali 'Imran", "7 Juz", "87%"],
                      ["Abdullah Musa", "An-Nisa", "6 Juz", "78%"],
                      ["Aisha Sani", "Al-Ma'idah", "5 Juz", "74%"],
                    ].map(([name, surah, juz, score], index) => (
                      <div
                        key={name}
                        className={`grid grid-cols-[1.25fr_1fr_0.55fr_auto] items-center gap-3 px-4 py-3 ${
                          index !== 0 ? "border-t border-white/[0.05]" : ""
                        }`}
                      >
                        <span className="truncate text-[0.6rem] text-white/60">
                          {name}
                        </span>
                        <span className="truncate text-[0.56rem] text-white/25">
                          {surah}
                        </span>
                        <span className="text-[0.56rem] text-white/35">
                          {juz}
                        </span>
                        <span
                          className={`text-[0.58rem] ${
                            Number.parseInt(score) >= 80
                              ? "text-emerald-light"
                              : "text-gold"
                          }`}
                        >
                          {score}
                        </span>
                      </div>
                    ))}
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
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="eyebrow">The problem</p>

              <h2 className="mt-5 max-w-md text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Paper records can only tell you so much.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base font-light leading-8 text-white/45">
                Qur&apos;an memorization creates valuable information every
                day. When that information lives only in notebooks, it becomes
                difficult for teachers and school leaders to see the complete
                picture.
              </p>

              <div className="mt-10 border-t border-white/[0.07]">
                {challenges.map((challenge) => (
                  <article
                    key={challenge.number}
                    className="grid gap-4 border-b border-white/[0.07] py-7 md:grid-cols-[4rem_0.8fr_1.2fr]"
                  >
                    <span className="font-mono text-[0.62rem] text-gold/50">
                      {challenge.number}
                    </span>

                    <h3 className="text-sm font-medium text-ivory">
                      {challenge.title}
                    </h3>

                    <p className="text-[0.78rem] font-light leading-6 text-white/35">
                      {challenge.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 bg-ink">
        <div className="site-container section-space">
          <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">The solution</p>

              <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
                Turn daily records into{" "}
                <span className="text-white/30">useful visibility.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm font-light leading-7 text-white/40">
                Teachers record the work they already do. Alfirdaus Hifz
                organizes those records so progress is easier to understand
                across students and classes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <div
                  key={capability}
                  className={`min-h-44 border-b border-white/[0.07] p-6 ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  } ${index < 2 ? "sm:border-t" : ""}`}
                >
                  <span className="font-mono text-[0.58rem] text-gold/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-8 max-w-[15rem] text-base font-medium leading-6 text-ivory">
                    {capability}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Origin */}
      <section className="border-y border-white/[0.06] bg-emerald-dark/20">
        <div className="site-container py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="eyebrow">Why it exists</p>

            <blockquote className="mt-7 text-balance text-[clamp(2rem,4vw,4rem)] font-light leading-[1.12] tracking-[-0.04em] text-ivory">
              “Alfirdaus Hifz did not begin as a software idea.{" "}
              <span className="text-gold">
                It began as a classroom problem.
              </span>
              ”
            </blockquote>

            <p className="mt-8 max-w-2xl text-sm font-light leading-7 text-white/40">
              After years of teaching Qur&apos;an and later working in school
              administration, the need for a clearer way to manage memorization
              progress became impossible to ignore. The first version was built
              for one classroom. The vision grew from there.
            </p>

            <Link
              href="/our-story"
              className="mt-8 inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-white/55 transition-colors hover:text-ivory"
            >
              Read the Alfirdaus story
              <span className="text-gold" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink-soft">
        <div className="site-container py-20 md:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">For your Qur&apos;an programme</p>

              <h2 className="mt-4 max-w-2xl text-3xl font-light tracking-[-0.04em] text-ivory md:text-4xl">
                See whether Alfirdaus Hifz fits the way your school works.
              </h2>
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-7 text-[0.75rem] font-semibold text-ink transition-colors hover:border-gold-light hover:bg-gold-light"
            >
              Discuss your Hifz programme
              <span className="ml-3" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}