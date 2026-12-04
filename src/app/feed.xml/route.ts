import { getPortfolioBundle } from "@/lib/data";

export const dynamic = "force-dynamic";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const bundle = await getPortfolioBundle();
  const items = bundle.blogPosts
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title_en)}</title>
      <link>/en/blog/${escapeXml(post.slug)}</link>
      <guid>${escapeXml(post.slug)}</guid>
      <pubDate>${new Date(post.published_at).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt_en)}</description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(bundle.settings.about_full_name)} — Blog</title>
    <link>/en/blog</link>
    <description>${escapeXml(bundle.settings.hero_subtitle_en)}</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
