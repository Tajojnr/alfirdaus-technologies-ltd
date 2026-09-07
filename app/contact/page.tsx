import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Alfirdaus Technologies",
  description:
    "Talk to Alfirdaus Technologies about Hifz management, Islamic school websites, teacher recruitment, JAMB preparation, custom software, or scholar websites.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Alfirdaus Technologies",
    description:
      "Tell us what your school, institution, or educational project is trying to solve.",
    url: "/contact",
  },
};

const WHATSAPP_NUMBER = "2348142962299";

const interests = {
  hifz: {
    eyebrow: "Alfirdaus Hifz",
    title: "Let’s talk about your Qur’an programme.",
    description:
      "Tell us how your school currently tracks memorization and Murajaah, and where the process is becoming difficult.",
    message:
      "Assalamu alaikum. I’m interested in the Alfirdaus Hifz Management System. I would like to discuss how it could work for our Qur’an programme.",
  },

  "eduhire-school": {
    eyebrow: "EduHire Nigeria · Schools",
    title: "Tell us about your recruitment challenge.",
    description:
      "We’d like to understand how your school currently finds Qur’an, Arabic, Islamic Studies, Tahfiz, and other educators.",
    message:
      "Assalamu alaikum. I represent a school and I’m interested in EduHire Nigeria. I would like to discuss our teacher recruitment needs.",
  },

  "eduhire-teacher": {
    eyebrow: "EduHire Nigeria · Educators",
    title: "Interested in EduHire as an educator?",
    description:
      "Tell us what you teach and what you would want from a dedicated Islamic education recruitment platform.",
    message:
      "Assalamu alaikum. I’m an educator interested in EduHire Nigeria. I would like to receive updates and share information about what I teach.",
  },

  "jamb-forge": {
    eyebrow: "Alfirdaus JAMB Forge",
    title: "Interested in JAMB Forge 2.0?",
    description:
      "Version 2.0 is approaching release. Contact us if you’d like to discuss the platform or receive updates.",
    message:
      "Assalamu alaikum. I’m interested in Alfirdaus JAMB Forge Version 2.0. I would like to receive updates and learn more about the platform.",
  },

  "school-website": {
    eyebrow: "Islamic School Websites",
    title: "Let’s discuss your school’s online presence.",
    description:
      "Tell us about your school, its current website if it has one, and what you want parents and the wider community to experience online.",
    message:
      "Assalamu alaikum. I’m interested in a professional website for our school. I would like to discuss our requirements with Alfirdaus Technologies.",
  },

  "custom-software": {
    eyebrow: "Custom Software",
    title: "Start by telling us the problem.",
    description:
      "You do not need to know the technical solution. Describe the process your institution is struggling to manage.",
    message:
      "Assalamu alaikum. Our institution has a process we would like to improve with custom software. I would like to discuss the problem with Alfirdaus Technologies.",
  },

  "scholar-website": {
    eyebrow: "Scholar & Professor Websites",
    title: "Let’s give your work a digital home.",
    description:
      "Tell us about the books, research, lectures, publications, and other work you would like to bring together online.",
    message:
      "Assalamu alaikum. I’m interested in a professional scholar/professor website. I would like to discuss the project with Alfirdaus Technologies.",
  },

  general: {
    eyebrow: "Contact Alfirdaus",
    title: "What problem are you trying to solve?",
    description:
      "Tell us what your school, institution, or educational project is struggling with. We’ll help you determine the right next step.",
    message:
      "Assalamu alaikum. I would like to speak with Alfirdaus Technologies about a technology or digital solution.",
  },
};

type InterestKey = keyof typeof interests;

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

type ContactPageProps = {
  searchParams: Promise<{
    interest?: string;
  }>;
};

export default async function ContactPage({
  searchParams,
}: ContactPageProps) {
  const params = await searchParams;

  const requestedInterest = params.interest;

  const interest: InterestKey =
    requestedInterest && requestedInterest in interests
      ? (requestedInterest as InterestKey)
      : "general";

  const content = interests[interest];
  const whatsappUrl = getWhatsAppUrl(content.message);

  return (
    <>
      <section className="relative min-h-screen overflow-hidden pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-[-14rem] top-[-10rem] size-[38rem] rounded-full bg-emerald/15 blur-[155px]" />
          <div className="absolute right-[-10rem] top-20 size-[30rem] rounded-full bg-gold/[0.07] blur-[145px]" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="site-container relative flex min-h-[calc(100vh-5rem)] items-center py-20 md:py-28">
          <div className="grid w-full gap-16 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            {/* Contact message */}
            <div>
              <p className="eyebrow">{content.eyebrow}</p>

              <h1 className="text-balance mt-7 max-w-4xl text-[clamp(3.2rem,6vw,5.8rem)] font-light leading-[0.98] tracking-[-0.055em] text-ivory">
                {content.title}
              </h1>

              <p className="mt-8 max-w-xl text-base font-light leading-8 text-white/48 md:text-[1.05rem]">
                {content.description}
              </p>

              <div className="mt-9">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366] px-7 text-[0.78rem] font-semibold text-[#07150c] shadow-[0_10px_40px_rgba(37,211,102,0.08)] transition-all duration-200 hover:bg-[#46e27d] hover:shadow-[0_10px_45px_rgba(37,211,102,0.15)]"
                >
                  Continue on WhatsApp

                  <span className="ml-3 text-base" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <span
                  className="size-2 rounded-full bg-[#25D366] shadow-[0_0_16px_rgba(37,211,102,.5)]"
                  aria-hidden="true"
                />

                <p className="text-[0.65rem] font-medium uppercase tracking-[0.13em] text-white/30">
                  We usually respond within a few hours
                </p>
              </div>
            </div>

            {/* Contact card */}
            <aside className="border border-white/[0.08] bg-[#0b120e]/90 p-7 backdrop-blur-xl md:p-9">
              <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-gold">
                Alfirdaus Technologies Limited
              </p>

              <h2 className="mt-5 text-2xl font-light tracking-[-0.035em] text-ivory">
                Start the conversation.
              </h2>

              <p className="mt-4 text-sm font-light leading-7 text-white/38">
                You don&apos;t need to prepare a formal proposal before
                speaking with us. A clear explanation of the challenge is
                enough to begin.
              </p>

              <div className="mt-8 border-t border-white/[0.07]">
                <div className="flex items-center justify-between border-b border-white/[0.07] py-5">
                  <span className="text-[0.65rem] text-white/28">
                    WhatsApp
                  </span>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/65 transition-colors hover:text-gold"
                  >
                    +234 814 296 2299
                  </a>
                </div>

                <div className="flex items-center justify-between border-b border-white/[0.07] py-5">
                  <span className="text-[0.65rem] text-white/28">
                    Website
                  </span>

                  <span className="text-sm text-white/65">
                    alfirdaus.com.ng
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-white/[0.07] py-5">
                  <span className="text-[0.65rem] text-white/28">
                    Based in
                  </span>

                  <span className="text-sm text-white/65">
                    Nigeria
                  </span>
                </div>

                <div className="flex items-center justify-between py-5">
                  <span className="text-[0.65rem] text-white/28">
                    Response
                  </span>

                  <span className="text-sm text-white/65">
                    Usually within a few hours
                  </span>
                </div>
              </div>

              <p className="mt-6 text-[0.6rem] leading-5 text-white/22">
                WhatsApp will open with a prepared message based on the
                solution you were viewing. You can edit the message before
                sending it.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Other routes */}
      <section className="border-t border-white/[0.06] bg-ink-soft">
        <div className="site-container py-16 md:py-20">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="eyebrow">Still exploring?</p>

              <p className="mt-4 text-xl font-light text-ivory">
                See what Alfirdaus can help you solve.
              </p>
            </div>

            <Link
              href="/solutions"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/[0.1] px-6 text-[0.7rem] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-ivory"
            >
              Explore our solutions
              <span className="ml-3 text-gold" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}