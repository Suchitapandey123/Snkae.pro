// Utility function to create URL-friendly slugs
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')       // Replace spaces with hyphens
    .replace(/[^a-z0-9-]/g, '') // Remove special characters
    .replace(/-+/g, '-')        // Remove multiple consecutive hyphens
    .replace(/^-+|-+$/g, '');   // Remove leading/trailing hyphens
}

export default async function sitemap() {
  const baseUrl = 'https://snkae.pro';

  try {
    // ✅ Static pages only (extra pages removed)
    const staticPages = [
      {
        url: `${baseUrl}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.2,
      },
      {
        url: `${baseUrl}/about`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      },
      {
        url: `${baseUrl}/leaderboard`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/play`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/termsAndCondition`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/policy`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/tutorials`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
     
    
    ];

    // ✅ Example: dynamically generate game detail pages
    const games = [
      { id: 1, title: "Snake Classic" },
      { id: 2, title: "Snake Multiplayer" },
      { id: 3, title: "Snake Challenge" },
    ];

    const gamePages = games.map((game) => ({
      url: `${baseUrl}/games/${slugify(game.title)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    return [...staticPages, ...gamePages];

  } catch (error) {
    console.error('Error generating sitemap:', error);

    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.2,
      },
    ];
  }
}
