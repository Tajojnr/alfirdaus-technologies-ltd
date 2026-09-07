import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden border-b border-white/[0.06]">
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-[-12rem] top-[8rem] h-[30rem] w-[30rem] rounded-full bg-emerald/15 blur-[140px]" />
          <div className="absolute right-[-8rem] top-[4rem] h-[24rem] w-[24rem] rounded-full bg-gold/8 blur-[130px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="site-container relative flex min-h-screen items-center pt-28 pb-16">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Hero copy */}
            <div className="max-w-3xl">
              <p className="eyebrow mb-6">Built from inside Islamic education</p>

              <h1 className="text-balance max-w-3xl text-[clamp(3rem,6.2vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
                Technology built for{" "}
                <span className="gold-text">Islamic education.</span>
              </h1>

              <p className="text-pretty mt-7 max-w-2xl text-[1rem] font-light leading-8 text-white/55 md:text-[1.08rem]">
                Alfirdaus builds practical technology around the real
                challenges of Islamic schools — from Qur&apos;an memorization
                and administration to teacher recruitment, student preparation,
                and digital presence.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/solutions"
                  className="inline-flex min-h-12 items-center justify-center border border-gold bg-gold px-6 text-[0.78rem] font-semibold text-ink transition-colors duration-200 hover:border-gold-light hover:bg-gold-light"
                >
                  Explore our solutions
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center border border-white/12 bg-white/[0.025] px-6 text-[0.78rem] font-medium text-ivory transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.05]"
                >
                  Tell us your challenge
                  <span className="ml-3 text-gold" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-4 border-t border-white/[0.06] pt-6">
                <span
                  className="h-px w-8 bg-emerald-light"
                  aria-hidden="true"
                />
                <p className="text-[0.69rem] font-medium uppercase tracking-[0.13em] text-white/35">
                  Designed in Nigeria · Built for institutions that care about
                  excellence
                </p>
              </div>
            </div>

            {/* Product visual */}
            <div className="relative hidden lg:block">
              <div
                className="absolute -inset-16 bg-emerald/10 blur-[100px]"
                aria-hidden="true"
              />

              <div className="relative border border-white/[0.08] bg-[#0b110d]/90 p-3 shadow-2xl shadow-black/40">
                {/* Window header */}
                <div className="flex h-10 items-center justify-between border-b border-white/[0.06] px-3">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="size-1.5 rounded-full bg-white/15" />
                    <span className="size-1.5 rounded-full bg-white/15" />
                    <span className="size-1.5 rounded-full bg-white/15" />
                  </div>

                  <span className="text-[0.58rem] font-medium uppercase tracking-[0.16em] text-white/25">
                    Alfirdaus Hifz
                  </span>
                </div>

                <div className="grid grid-cols-[8.5rem_1fr]">
                  {/* Dashboard sidebar */}
                  <div className="border-r border-white/[0.06] px-3 py-5">
                    <div className="mb-7 flex items-center gap-2">
                      <span className="flex size-5 items-center justify-center bg-emerald text-[0.5rem] text-gold">
                        ◆
                      </span>
                      <span className="text-[0.62rem] font-medium text-white/60">
                        Hifz System
                      </span>
                    </div>

                    {["Overview", "Students", "Classes", "Records", "Reports"].map(
                      (item, index) => (
                        <div
                          key={item}
                          className={`mb-1 px-2 py-2 text-[0.6rem] ${
                            index === 0
                              ? "border-l border-gold bg-white/[0.04] text-white/75"
                              : "text-white/25"
                          }`}
                        >
                          {item}
                        </div>
                      ),
                    )}
                  </div>

                  {/* Dashboard content */}
                  <div className="min-w-0 p-5">
                    <div className="mb-5">
                      <p className="text-[0.55rem] uppercase tracking-[0.14em] text-gold/70">
                        School overview
                      </p>
                      <p className="mt-1 text-sm font-medium text-white/75">
                        Qur&apos;an Progress
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        ["Students", "248"],
                        ["Avg. progress", "72%"],
                        ["Need attention", "12"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="border border-white/[0.06] bg-white/[0.025] p-3"
                        >
                          <p className="text-[0.52rem] text-white/30">{label}</p>
                          <p className="mt-2 text-lg font-light tracking-tight text-white/80">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 border border-white/[0.06] bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[0.54rem] text-white/30">
                            Class performance
                          </p>
                          <p className="mt-1 text-[0.7rem] text-white/65">
                            Hifz Class A
                          </p>
                        </div>

                        <span className="text-xs font-medium text-gold">84%</span>
                      </div>

                      <div className="mt-4 h-1 overflow-hidden bg-white/[0.05]">
                        <div className="h-full w-[84%] bg-emerald-light" />
                      </div>

                      <div className="mt-5 space-y-3">
                        {[
                          ["Ahmad Ibrahim", "Al-Baqarah", "92%"],
                          ["Maryam Yusuf", "Ali 'Imran", "87%"],
                          ["Abdullah Musa", "An-Nisa", "78%"],
                        ].map(([name, surah, progress]) => (
                          <div
                            key={name}
                            className="grid grid-cols-[1fr_0.8fr_auto] items-center border-t border-white/[0.05] pt-3"
                          >
                            <span className="truncate text-[0.58rem] text-white/55">
                              {name}
                            </span>
                            <span className="truncate text-[0.55rem] text-white/25">
                              {surah}
                            </span>
                            <span className="text-[0.56rem] text-emerald-light">
                              {progress}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating context card */}
              <div className="absolute -bottom-8 -left-10 w-52 border border-gold/20 bg-[#101711] p-4 shadow-xl shadow-black/30">
                <p className="text-[0.55rem] font-medium uppercase tracking-[0.15em] text-gold">
                  Student progress
                </p>
                <p className="mt-2 text-xl font-light text-ivory">
                  8 Juz completed
                </p>
                <p className="mt-1 text-[0.58rem] text-white/30">
                  Revision consistency improving
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero footer marker */}
        <div className="absolute bottom-6 right-6 hidden items-center gap-3 xl:flex">
          <span className="text-[0.55rem] uppercase tracking-[0.18em] text-white/20">
            Scroll to discover
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </section>
            <section className="relative overflow-hidden border-b border-white/[0.06] bg-ink-soft">
        <div className="site-container section-space">
          <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
            {/* Section introduction */}
            <div>
              <p className="eyebrow">Why Alfirdaus</p>

              <div className="mt-6 h-px w-12 bg-emerald-light" />

              <p className="mt-6 max-w-xs text-sm font-light leading-7 text-white/40">
                Our approach did not begin in a boardroom. It began with the
                everyday realities of teaching, administration, and Islamic
                education.
              </p>
            </div>

            {/* Main positioning */}
            <div>
              <h2 className="text-balance max-w-4xl text-[clamp(2.4rem,4.5vw,4.6rem)] font-light leading-[1.06] tracking-[-0.045em] text-ivory">
                We understand the problem because{" "}
                <span className="text-white/30">we&apos;ve lived it.</span>
              </h2>

              <p className="mt-8 max-w-2xl text-[1rem] font-light leading-8 text-white/50">
                Before Alfirdaus was a technology company, its founder was
                teaching Qur&apos;an. Years spent in classrooms and school
                administration revealed where conventional tools fall short —
                and where thoughtful technology can make a real difference.
              </p>

              <div className="mt-14 grid border-y border-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-white/[0.06]">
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
                    className="group border-b border-white/[0.06] py-7 last:border-b-0 sm:border-b-0 sm:px-7 sm:first:pl-0 sm:last:pr-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.62rem] text-gold/60">
                        {item.number}
                      </span>

                      <span
                        className="h-px w-5 bg-white/10 transition-all duration-300 group-hover:w-8 group-hover:bg-gold/70"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-8 text-lg font-medium tracking-[-0.025em] text-ivory">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[0.78rem] font-light leading-6 text-white/35">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/our-story"
                  className="group inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-white/55 transition-colors hover:text-ivory"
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