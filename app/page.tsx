import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden border-b border-white/[0.08]">
        {/* Cinematic background */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/video/alfirdaus-hero-poster.jpg"
            className="hero-background-video absolute inset-0 h-full w-full object-cover"
          >
            <source
              src="/video/alfirdaus-hero-final.mp4"
              type="video/mp4"
            />
          </video>

          {/* Global dark treatment */}
          <div className="absolute inset-0 bg-[#080c0a]/70" />

          {/* Stronger text-side contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080c0a]/95 via-[#080c0a]/75 to-[#080c0a]/45" />

          {/* Bottom transition */}
          <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

          {/* Brand ambience */}
          <div className="absolute left-[-12rem] top-[8rem] size-[30rem] rounded-full bg-emerald/15 blur-[140px]" />
          <div className="absolute right-[-8rem] top-[4rem] size-[24rem] rounded-full bg-gold/[0.07] blur-[130px]" />

          {/* Subtle technical grid */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="site-container relative flex min-h-screen items-center pb-16 pt-28">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[0.92fr_1.08fr]">
            {/* Hero copy */}
            <div className="max-w-3xl">
              <p className="eyebrow mb-6">
                Built from inside Islamic education
              </p>

              <h1 className="text-balance max-w-3xl text-[clamp(3rem,6.2vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
                Technology built for{" "}
                <span className="gold-text">Islamic education.</span>
              </h1>

              <p className="text-pretty mt-7 max-w-2xl text-[1rem] font-light leading-8 text-white/75 md:text-[1.08rem]">
                Alfirdaus builds practical technology around the real
                challenges of Islamic schools — from Qur&apos;an memorization
                and administration to teacher recruitment, student preparation,
                and digital presence.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/solutions"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold bg-gold px-6 text-[0.78rem] font-semibold text-black shadow-[0_10px_35px_rgba(201,160,61,0.08)] transition-all duration-200 hover:border-gold-light hover:bg-gold-light hover:shadow-[0_10px_40px_rgba(201,160,61,0.14)]"
                >
                  Explore our solutions
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.16] bg-black/15 px-6 text-[0.78rem] font-medium text-ivory backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.07]"
                >
                  Tell us your challenge

                  <span className="ml-3 text-gold" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-4 border-t border-white/[0.1] pt-6">
                <span
                  className="h-px w-8 bg-emerald-light"
                  aria-hidden="true"
                />

                <p className="text-[0.67rem] font-medium uppercase tracking-[0.13em] text-white/60">
                  Designed in Nigeria · Built from real educational experience
                </p>
              </div>
            </div>

            {/* Real Hifz V2 */}
            <div className="relative hidden lg:block">
              <div
                className="absolute -inset-16 bg-emerald/10 blur-[110px]"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="overflow-hidden border border-white/[0.12] bg-[#0b110d] shadow-[0_35px_100px_rgba(0,0,0,0.55)]">
                  {/* Browser frame */}
                  <div className="flex h-11 items-center justify-between border-b border-white/[0.08] bg-[#0b110d]/95 px-4 backdrop-blur-xl">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-1.5 rounded-full bg-white/20" />
                      <span className="size-1.5 rounded-full bg-white/15" />
                      <span className="size-1.5 rounded-full bg-white/10" />
                    </div>

                    <span className="text-[0.54rem] font-medium uppercase tracking-[0.16em] text-white/55">
                      Alfirdaus Hifz · Version 2.0
                    </span>

                    <span className="w-8" aria-hidden="true" />
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-white">
                    <Image
                      src="/products/hifz-v2/hifz-v2-dashboard.png"
                      alt="Alfirdaus Hifz Version 2 interface for managing student Qur'an memorization and Murajaah progress"
                      fill
                      priority
                      sizes="(max-width: 1024px) 0px, 55vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Hifz badge */}
                <div className="absolute -bottom-6 -left-6 border border-gold/30 bg-[#0c140f]/95 px-5 py-4 shadow-xl shadow-black/40 backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <span className="size-2 rounded-full bg-emerald-light shadow-[0_0_14px_rgba(26,122,90,.6)]" />

                    <p className="text-[0.54rem] font-medium uppercase tracking-[0.15em] text-gold">
                      Hifz 2.0
                    </p>
                  </div>

                  <p className="mt-2 max-w-[13rem] text-sm font-light leading-6 text-ivory">
                    Built around the Qur&apos;an classroom.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll marker is intentionally decorative */}
        <div
          className="absolute bottom-6 right-6 hidden items-center gap-3 xl:flex"
          aria-hidden="true"
        >
          <span className="text-[0.55rem] uppercase tracking-[0.18em] text-white/45">
            Scroll to discover
          </span>

          <span className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </section>

      {/* Why Alfirdaus */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            {/* Introduction */}
            <div>
              <p className="eyebrow">Why Alfirdaus</p>

              <div className="mt-6 h-px w-12 bg-emerald-light" />

              <p className="mt-6 max-w-xs text-sm font-light leading-7 text-white/65">
                Our approach did not begin in a boardroom. It began with the
                everyday realities of teaching, administration, and Islamic
                education.
              </p>
            </div>

            {/* Main positioning */}
            <div>
              <h2 className="text-balance max-w-4xl text-[clamp(2.4rem,4.5vw,4.6rem)] font-light leading-[1.06] tracking-[-0.045em] text-ivory">
                We understand the problem because{" "}
                <span className="text-white/65">we&apos;ve lived it.</span>
              </h2>

              <p className="mt-8 max-w-2xl text-[1rem] font-light leading-8 text-white/65">
                Before Alfirdaus was a technology company, its founder was
                teaching Qur&apos;an. Years spent in classrooms and school
                administration revealed where conventional tools fall short —
                and where thoughtful technology can make a real difference.
              </p>

              <div className="mt-14 grid border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08]">
                {[
                  {
                    number: "01",
                    title: "Teacher",
                    text: "Understanding the classroom, students, and the daily work behind Qur'an education.",
                  },
                  {
                    number: "02",
                    title: "Administrator",
                    text: "Experiencing the operational challenges schools manage behind the scenes.",
                  },
                  {
                    number: "03",
                    title: "Technologist",
                    text: "Turning those experiences into practical systems built around real workflows.",
                  },
                ].map((item) => (
                  <article
                    key={item.number}
                    className="group border-b border-white/[0.08] py-7 last:border-b-0 sm:border-b-0 sm:px-7 sm:first:pl-0 sm:last:pr-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.62rem] font-medium text-gold">
                        {item.number}
                      </span>

                      <span
                        className="h-px w-5 bg-white/20 transition-all duration-300 group-hover:w-8 group-hover:bg-gold/70"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-8 text-lg font-medium tracking-[-0.025em] text-ivory">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[0.78rem] font-light leading-6 text-white/65">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/our-story"
                  className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-white/70 transition-colors hover:text-ivory"
                >
                  Discover our story

                  <span
                    className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}