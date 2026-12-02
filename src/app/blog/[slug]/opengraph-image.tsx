import { ogImage, size, contentType } from "@/lib/og";
import { posts, getPost } from "@/lib/blog";

export { size, contentType };
export const alt = "LES NRG Blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage(getPost(slug)?.title ?? "LES NRG Blog", "The LES NRG Blog");
}
