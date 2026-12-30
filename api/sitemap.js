export default function handler(req, res) {
  const now = new Date().toISOString();
  const urls = [
    ['https://knightriderspraypk.vercel.app/', 'daily', '1.0'],
    ['https://knightriderspraypk.vercel.app/guides/timing-condoms-guide-pakistan.html', 'monthly', '0.8'],
    ['https://knightriderspraypk.vercel.app/guides/delay-spray-in-karachi.html', 'monthly', '0.8'],
    ['https://knightriderspraypk.vercel.app/guides/best-delay-spray-comparison-pakistan.html', 'monthly', '0.8']
  ];
  const body = urls.map(([loc, freq, pri]) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.status(200).send(xml);
}
