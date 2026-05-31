export function RestaurantSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Ponnus Restaurant",
    description:
      "Multicuisine restaurant serving Indian, Tandoori, Lebanese, Italian, and Continental food. Famous for gigantic stuffed pizzas. Open 24 hours. Outdoor garden dining with thatched huts.",
    url: "https://ponnusrestaurant.com",
    telephone: "+256700677777",
    servesCuisine: ["Indian", "Tandoori", "Lebanese", "Italian", "Continental", "Burgers"],
    priceRange: "$$",
    openingHoursSpecification: {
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
      opens: "00:00",
      closes: "23:59",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "41D Zimwe Road",
      addressLocality: "Muyenga",
      addressRegion: "Kampala",
      addressCountry: "UG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 0.305,
      longitude: 32.615,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      reviewCount: "569",
      bestRating: "5",
    },
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
