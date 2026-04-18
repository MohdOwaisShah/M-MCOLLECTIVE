export const salonSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Mane & Muse Collective",
  "image": "https://manemusecollective.com/images/hero-1.png",
  "@id": "https://manemusecollective.com",
  "url": "https://manemusecollective.com",
  "telephone": "+12125550198",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "124 Aesthetic Way, SoHo District",
    "addressLocality": "New York",
    "addressRegion": "NY",
    "postalCode": "10012",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.725966,
    "longitude": -74.0059413
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "10:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "10:00",
      "closes": "16:00"
    }
  ],
  "sameAs": [
    "https://facebook.com/manemuse",
    "https://instagram.com/manemuse",
    "https://twitter.com/manemuse"
  ]
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Haircut and Grooming",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Mane & Muse Collective"
  },
  "areaServed": "New York City",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Salon Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "The Muse Cut",
          "description": "Precision haircut including wash and signature style."
        },
        "price": "65.00",
        "priceCurrency": "USD"
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Classic Hot Towel Shave",
          "description": "Traditional straight-razor shave with essential oils."
        },
        "price": "45.00",
        "priceCurrency": "USD"
      }
    ]
  }
};
