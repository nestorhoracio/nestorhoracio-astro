const SITE_URL = "https://nestorhoracio.com";

export const AUTHOR = {
  "@type": "Person" as const,
  name: "Néstor Horacio Díaz",
  url: SITE_URL,
  jobTitle: "Diseñador y desarrollador web freelance",
  address: {
    "@type": "PostalAddress" as const,
    addressCountry: "UY",
  },
  sameAs: ["https://www.facebook.com/nhdigitalspace", "https://www.instagram.com/nh_digital_space/", "https://www.linkedin.com/in/nh-digital-space/"],
};

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Néstor Horacio Díaz",
    url: SITE_URL,
    author: AUTHOR,
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    datePublished: opts.datePublished,
    author: AUTHOR,
  };
}

export function creativeWorkSchema(opts: { title: string; description: string; url: string; image: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: opts.title,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    creator: AUTHOR,
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "NH Digital Space",
    url: SITE_URL,
    image: `${SITE_URL}/images/logo/isotipo-full-color.png`,
    telephone: "+59899474094",
    address: {
      "@type": "PostalAddress",
      streetAddress: "18 de Julio 1282",
      addressLocality: "Paso de los Toros",
      addressRegion: "Tacuarembó",
      addressCountry: "UY",
    },
    areaServed: ["UY", "Latinoamérica"],
    founder: AUTHOR,
    sameAs: AUTHOR.sameAs,
  };
}

export function serviceSchema(opts: { name: string; description: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: AUTHOR,
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}
