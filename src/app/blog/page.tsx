import Link from "next/link";
import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { blogPosts, getAllCategories } from "@/config/blog-posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Construction Automation Guides",
  description:
    "In-depth guides on automating construction workflows with Power Automate, AI, and modern tools.",
};

export default function BlogPage() {
  const categories = getAllCategories();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Automation Guides
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Practical, in-depth articles on automating construction workflows.
            Written by someone who builds these systems for a living.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge key={cat} variant="outline" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        {/* Post grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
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
                  <CardTitle className="font-display text-lg leading-snug transition-colors group-hover:text-electric">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {post.author} &middot;{" "}
                    {new Date(post.date).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
