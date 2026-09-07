import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Hifz", href: "/products/hifz" },
  { label: "Our Story", href: "/our-story" },
  { label: "Resources", href: "/resources" },
];

function BrandMark() {
  return (
    <span
      className="relative flex size-8 shrink-0 items-center justify-center border border-gold/25 bg-emerald"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        className="size-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 5.5L18.6 12.1L25.5 14.5L18.6 17L16 23.5L13.4 17L6.5 14.5L13.4 12.1L16 5.5Z"
          fill="#E8C068"
        />
        <circle cx="16" cy="14.5" r="2.25" fill="#0A3D2E" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/[0.06]">
      <div className="site-container flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Alfirdaus Technologies home"
        >
          <BrandMark />

          <span className="flex flex-col">
            <span className="text-[0.95rem] font-medium tracking-[-0.02em] text-ivory">
              Alfirdaus
            </span>
            <span className="text-[0.54rem] font-medium uppercase tracking-[0.18em] text-white/40">
              Technologies
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.78rem] font-medium text-white/55 transition-colors duration-200 hover:text-ivory"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="/contact"
            className="text-[0.78rem] font-medium text-white/55 transition-colors hover:text-ivory"
          >
            Contact
          </Link>

          <Link
            href="/contact"
            className="border border-gold bg-gold px-4 py-2.5 text-[0.72rem] font-semibold text-ink transition-colors duration-200 hover:border-gold-light hover:bg-gold-light"
          >
            Tell us your challenge
          </Link>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center border border-white/10 text-ivory lg:hidden"
          aria-label="Open navigation menu"
        >
          <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </div>
    </header>
  );
}