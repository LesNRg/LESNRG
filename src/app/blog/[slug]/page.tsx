import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { posts, sortedPosts, getPost, formatDate } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | LES NRG Blog`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.lesnrg.com/blog/${post.slug}`,
      siteName: "LES NRG",
      locale: "en_US",
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `https://www.lesnrg.com${post.image}`,
    url: `https://www.lesnrg.com/blog/${post.slug}`,
    author: { "@type": "Organization", name: "LES NRG", url: "https://www.lesnrg.com" },
    publisher: { "@type": "Organization", name: "LES NRG", url: "https://www.lesnrg.com" },
  };

  return (
    <div className="min-h-screen pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* Header */}
      <section className="bg-[#111111] border-b border-white/8 py-10">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-white/40 hover:text-[#F5C500] text-sm mb-6 transition-colors">
            <ArrowLeft size={14} />
            All posts
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#F5C500] text-[10px] font-bold tracking-[0.14em] uppercase">{post.category}</span>
            <span className="text-white/30 text-xs">{formatDate(post.date)}</span>
          </div>
          <h1 className="font-black text-white leading-tight mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", letterSpacing: "-0.03em" }}>
            {post.title}
          </h1>
          <p className="text-white/50 text-lg leading-relaxed">{post.description}</p>
        </div>
      </section>

      {/* Body */}
      <article className="bg-white py-10">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="relative rounded-2xl overflow-hidden aspect-[3/2] mb-10">
            <Image src={post.image} alt={post.imageAlt} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>
          {post.body.map((block, i) =>
            block.type === "h2" ? (
              <h2 key={i} className="text-[#111111] font-black text-2xl mt-10 mb-4" style={{ letterSpacing: "-0.02em" }}>
                {block.text}
              </h2>
            ) : (
              <p key={i} className="text-[#3d3d38] text-lg leading-relaxed mb-6">
                {block.text}
              </p>
            )
          )}
        </div>
      </article>

      {/* More posts */}
      <section className="bg-[#f9f9f7] border-t border-[#e4e4de] py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-12">
          <span className="section-label">Keep Reading</span>
          <h2 className="section-title mb-8">More From the Blog</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group bg-white border border-[#e4e4de] rounded-xl overflow-hidden transition-all hover:border-[#F5C500] hover:-translate-y-0.5"
              >
                <div className="relative aspect-[3/2]">
                  <Image src={p.image} alt={p.imageAlt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <div className="p-5">
                  <div className="text-[#b38f00] text-[10px] font-bold tracking-[0.12em] uppercase mb-2">{p.category}</div>
                  <h3 className="text-[#111111] font-bold leading-snug">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-8 bg-[#F5C500]">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="font-black text-[#111111] mb-4" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.025em" }}>
            Want Your Building Tested Right?
          </h2>
          <p className="text-[#111111]/60 mb-8">
            Tell us about your project and we&apos;ll put together a scope and estimate within one business day.
          </p>
          <Link href="/contact" className="btn-dark">
            Request a Quote
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
