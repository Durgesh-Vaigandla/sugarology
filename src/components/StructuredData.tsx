import Script from "next/script";

interface StructuredDataProps {
  data: object;
}

export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Organization structured data
export const organizationData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Sugar-o-logy",
  description:
    "Handcrafted desserts that spark joy and bring back memories. Artisanal cakes, cookies, and pastries made with love.",
  url: "https://sugarology.com",
  logo: "https://sugarology.com/images/logo.png",
  image: "https://sugarology.com/images/og-image.jpg",
  telephone: "+91-6305245808",
  email: "kskishan77@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Santhosh Nagar Colony, Jawahar Nagar, Balaji Nagar",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 09:00-21:00",
  priceRange: "₹₹",
  servesCuisine: "Desserts",
  hasMenu: "https://sugarology.com/products",
  orderingService: {
    "@type": "Service",
    name: "WhatsApp Ordering",
    url: "https://wa.me/916305245808",
  },
  sameAs: [
    "https://instagram.com/sugarology",
    "https://facebook.com/sugarology",
  ],
};

// Local Business structured data
export const localBusinessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Sugar-o-logy",
  description: "Premium handcrafted desserts and artisanal bakes in Hyderabad",
  url: "https://sugarology.com",
  telephone: "+91-6305245808",
  email: "kskishan77@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Santhosh Nagar Colony, Jawahar Nagar, Balaji Nagar",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500087",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "17.4474459",
    longitude: "78.5394123",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  paymentAccepted: "Cash, UPI, Bank Transfer",
  currenciesAccepted: "INR",
};

// Website structured data
export const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Sugar-o-logy",
  url: "https://sugarology.com",
  description: "Handcrafted desserts that spark joy and bring back memories",
  publisher: {
    "@type": "Organization",
    name: "Sugar-o-logy",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://sugarology.com/products?search={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};
