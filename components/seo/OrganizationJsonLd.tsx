const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://alfirdaus.com.ng/#organization",

  name: "Alfirdaus Technologies Limited",
  alternateName: "Alfirdaus Technologies",

  url: "https://alfirdaus.com.ng",

  logo: {
    "@type": "ImageObject",
    url: "https://alfirdaus.com.ng/brand/alfirdaus-logo.png",
  },

  description:
    "Alfirdaus Technologies Limited builds practical technology for Islamic schools, educators, students, and scholars.",

  foundingDate: "2026",

  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+2348142962299",
    contactType: "customer service",
    availableLanguage: ["English"],
    areaServed: "NG",
  },

  sameAs: [
    "https://web.facebook.com/profile.php?id=61569029526297",
    "https://www.youtube.com/@Alfirdaus-o5t",
    "https://www.tiktok.com/@al_firdaustechnologies",
  ],
};

export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }}
    />
  );
}