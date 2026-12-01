import { contact, serviceArea, services, siteUrl, telHref } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: contact.company,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/hero.jpg`,
  telephone: telHref.replace("tel:", ""),
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    postalCode: contact.zip,
    addressLocality: contact.town,
    addressCountry: "DE",
  },
  areaServed: serviceArea.map((name) => ({ "@type": "City", name })),
  knowsAbout: services.map((service) => service.title),
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
