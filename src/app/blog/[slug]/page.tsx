import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ExternalLink, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { blogPosts, getPostBySlug } from "@/config/blog-posts";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const sidebarTools = siteConfig.tools.slice(0, 4);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <article>
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3 w-3" /> Back to all guides
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Badge variant="secondary">{post.category}</Badge>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> {post.readTimeMinutes} min read
              </span>
              <span className="text-sm text-muted-foreground">
                {new Date(post.date).toLocaleDateString("en-AU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            <h1 className="mb-6 font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
              {post.title}
            </h1>

            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Author bio */}
            <Separator className="my-10" />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-charcoal text-white">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display font-semibold">{post.author}</p>
                <p className="text-sm text-muted-foreground">
                  Construction automation specialist with 3+ years helping
                  builders digitise their workflows using Power Automate, AI
                  Builder, and the Microsoft 365 ecosystem.
                </p>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base">
                  Recommended Tools
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sidebarTools.map((tool) => (
                  <div key={tool.name} className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{tool.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {tool.priceRange}
                      </p>
                    </div>
                    <a
                      href={tool.affiliateUrl}
                      rel="nofollow sponsored"
                      target="_blank"
                      className="shrink-0 text-electric hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                ))}
                <Link
                  href="/tools"
                  className="block pt-2 text-center text-sm font-medium text-electric hover:underline"
                >
                  View all tools
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Related posts */}
        <Separator className="my-12" />
        <div>
          <h2 className="mb-6 font-display text-xl font-bold text-charcoal">
            More Guides
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((rp) => (
              <Link key={rp.slug} href={`/blog/${rp.slug}`} className="group">
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardHeader className="pb-2">
                    <Badge variant="secondary" className="mb-1 w-fit text-xs">
                      {rp.category}
                    </Badge>
                    <CardTitle className="font-display text-base leading-snug transition-colors group-hover:text-electric">
                      {rp.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {rp.excerpt}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
