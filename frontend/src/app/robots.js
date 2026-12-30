export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: 'https://ethan-bwibo.vercel.app/sitemap.xml',
  };
}
