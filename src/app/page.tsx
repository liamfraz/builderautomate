import Link from "next/link";
import { ArrowRight, BookOpen, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/config/blog-posts";
import { HomeAnimations } from "@/components/home-animations";
import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  const featuredPosts = blogPosts.slice(0, 3);
  const featuredTools = siteConfig.tools.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="blueprint-grid absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
          <HomeAnimations>
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-6 border-electric/40 text-electric">
                For Construction Professionals
              </Badge>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Automate Your Build.{" "}
                <span className="text-electric">Save 40+ Hours</span> a Month.
              </h1>
              <p className="mt-6 text-lg text-gray-300 sm:text-xl">
                {siteConfig.description}
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="bg-construction text-white hover:bg-construction/90">
                  <Link href="/blog">
                    Read the Guides <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-gray-600 text-gray-200 hover:bg-gray-800 hover:text-white">
                  <Link href="/tools">Compare Tools</Link>
                </Button>
              </div>
            </div>
          </HomeAnimations>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center">
              <p className="font-display text-3xl font-bold text-charcoal">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">
                Latest Guides
              </h2>
              <p className="mt-2 text-muted-foreground">
                Practical automation strategies for construction teams.
              </p>
            </div>
            <Link href="/blog" className="hidden items-center gap-1 text-sm font-medium text-electric hover:underline sm:flex">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <CardHeader className="pb-3">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {post.readTimeMinutes} min
                      </span>
                    </div>
                    <CardTitle className="font-display text-lg leading-snug group-hover:text-electric transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      {post.author} &middot; {new Date(post.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/blog" className="text-sm font-medium text-electric hover:underline">
              View all guides <ArrowRight className="ml-1 inline h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="border-t border-border bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">
              Recommended Tools
            </h2>
            <p className="mt-2 text-muted-foreground">
              Software we trust for construction workflow automation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTools.map((tool) => (
              <Card key={tool.name} className="flex flex-col">
                <CardHeader className="pb-2">
                  <Badge variant="outline" className="mb-2 w-fit text-xs">
                    {tool.category}
                  </Badge>
                  <CardTitle className="font-display text-base">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="flex-1 text-sm text-muted-foreground">{tool.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{tool.priceRange}</span>
                    <a
                      href={tool.affiliateUrl}
                      rel="nofollow sponsored"
                      target="_blank"
                      className="flex items-center gap-1 text-sm font-medium text-electric hover:underline"
                    >
                      Visit <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/tools">
                View All Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-charcoal py-16 text-white sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <BookOpen className="mx-auto mb-4 h-10 w-10 text-electric" />
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Get Automation Guides in Your Inbox
          </h2>
          <p className="mt-3 text-gray-400">
            Join 5,000+ construction professionals getting weekly tips on automating
            tedious workflows.
          </p>
          <div className="mt-8">
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
