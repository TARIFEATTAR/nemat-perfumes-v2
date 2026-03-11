export function LocalBusinessSchema() {
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Store',
                '@id': 'https://nematperfumes.com/#store',
                name: 'Nemat Perfumes',
                description: 'Family-owned artisan fragrance house with 160-year heritage in traditional Indian attar-making',
                url: 'https://nematperfumes.com',
                telephone: '+18009363628',
                priceRange: '$2.50–$60',
                image: 'https://cdn.shopify.com/s/files/1/0616/7370/1628/files/11.jpg',
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Union City',
                    addressRegion: 'CA',
                    addressCountry: 'US',
                },
                geo: { '@type': 'GeoCoordinates', latitude: 37.5969, longitude: -122.0439 },
                openingHoursSpecification: [
                    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
                ],
                sameAs: ['https://facebook.com/NematPerfumes', 'https://instagram.com/nematperfumes', 'https://twitter.com/nematperfumes'],
                hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Nemat Perfumes Collection' },
            },
            {
                '@type': 'Organization',
                '@id': 'https://nematperfumes.com/#org',
                name: 'Nemat Perfumes',
                foundingDate: '1860',
                founder: { '@type': 'Person', name: 'Attarwala Family' },
                numberOfEmployees: { '@type': 'QuantitativeValue', value: 10 },
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
