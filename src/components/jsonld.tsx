export function SoftwareAppJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FormBee",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    description:
      "Self-hosted, open-source form backend. Free alternative to Formspree. Deploy on Vercel in 2 minutes.",
    url: "https://formbee-tau.vercel.app",
    license: "https://opensource.org/licenses/MIT",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: "thewoldaa",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
