const SITE_URL = "https://nestorhoracio.com";

const PERSON_ID = `${SITE_URL}/#persona`;
const BUSINESS_ID = `${SITE_URL}/#negocio`;
const WEBSITE_ID = `${SITE_URL}/#sitio`;

export const AUTHOR = {
  "@type": "Person" as const,
  "@id": PERSON_ID,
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
    "@id": WEBSITE_ID,
    name: "Néstor Horacio Díaz",
    alternateName: "NH Digital Space",
    inLanguage: "es",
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
    inLanguage: "es",
    mainEntityOfPage: opts.url,
    author: AUTHOR,
    publisher: AUTHOR,
    isPartOf: { "@id": WEBSITE_ID },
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

export function professionalServiceSchema(services: { name: string; description: string }[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: "NH Digital Space",
    url: SITE_URL,
    image: `${SITE_URL}/images/logo/isotipo-full-color.png`,
    telephone: "+59899474094",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Paso de los Toros",
      addressRegion: "Tacuarembó",
      addressCountry: "UY",
    },
    areaServed: ["UY", "Latinoamérica"],
    founder: { "@id": PERSON_ID },
    sameAs: AUTHOR.sameAs,
    ...(services.length && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", ...s } })),
      },
    }),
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

export function personSchema() {
  return { "@context": "https://schema.org", ...AUTHOR, image: `${SITE_URL}/images/logo/isotipo-full-color.png` };
}

export function projectListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Proyectos",
    itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: p.url })),
  };
}

// Recibe las migas sin el inicio; la última es la página actual.
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Inicio", path: "/" }, ...items].map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.name,
      item: new URL(m.path, SITE_URL).toString(),
    })),
  };
}
