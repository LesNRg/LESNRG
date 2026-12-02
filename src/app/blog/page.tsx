import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PenLine } from "lucide-react";
import { sortedPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Field Notes on Air Leakage Testing | LES NRG",
  description:
    "Field notes, testing explainers and straight talk about building performance from LES NRG, a Philadelphia air leakage testing and HERS rating firm.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "The LES NRG Blog",
    description: "Field notes, testing explainers and straight talk about building performance.",
    url: "https://www.lesnrg.com/blog",
    siteName: "LES NRG",
    locale: "en_US",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const [featured, ...rest] = sortedPosts;

  return (
    <div className="min-h-screen pt-32">
      {/* Hero */}
      <section className="bg-[#111111] py-12 border-b border-white/8 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#F5C500]/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-12 relative">
          <div className="flex items-center gap-2 mb-4">
            <PenLine size={13} className="text-[#F5C500]" />
            <span className="text-[#F5C500] text-[10px] font-bold tracking-[0.14em] uppercase">Blog</span>
          </div>
          <h1 className="font-black text-white mb-4 leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", letterSpacing: "-0.03em" }}>
            Notes From the Field
          </h1>
          <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
            What we see on job sites, how the tests work, and straight talk about the building performance industry.
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="bg-white py-10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-12">
            <Link href={`/blog/${featured.slug}`} className="group grid md:grid-cols-2 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-[#F5C500] text-[#111111] text-[10px] font-bold tracking-[0.12em] uppercase rounded px-2 py-1">
                    {featured.category}
                  </span>
                  <span className="text-[#6b6b62] text-xs">{formatDate(featured.date)}</span>
                </div>
                <h2 className="font-black text-[#111111] mb-4 leading-tight group-hover:text-[#b38f00] transition-colors" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.025em" }}>
                  {featured.title}
                </h2>
                <p className="text-[#6b6b62] leading-relaxed mb-5">{featured.description}</p>
                <span className="inline-flex items-center gap-2 text-[#111111] font-bold text-sm">
                  Read the post
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* All posts */}
      <section className="bg-[#f9f9f7] border-t border-[#e4e4de] py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 xl:px-12">
          <span className="section-label">More Posts</span>
          <h2 className="section-title mb-8">Testing &amp; Field Work</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white border border-[#e4e4de] rounded-xl overflow-hidden transition-all hover:border-[#F5C500] hover:shadow-[0_6px_24px_rgba(245,197,0,0.15)] hover:-translate-y-0.5 flex flex-col"
              >
                <div className="relative aspect-[3/2]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[#b38f00] text-[10px] font-bold tracking-[0.12em] uppercase mb-2">{post.category}</div>
                  <h3 className="text-[#111111] font-bold text-lg leading-snug mb-2">{post.title}</h3>
                  <p className="text-[#6b6b62] text-sm leading-relaxed flex-1">{post.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
