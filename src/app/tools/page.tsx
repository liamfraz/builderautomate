import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Construction Automation Tools Comparison",
  description:
    "Compare the best construction automation and project management tools. Procore, Buildxact, Power Automate, and more.",
};

export default function ToolsPage() {
  const categories = [...new Set(siteConfig.tools.map((t) => t.category))];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Construction Automation Tools
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            A curated comparison of the best software for automating construction
            workflows. We evaluate each tool based on construction-specific needs.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge key={cat} variant="outline" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        {/* Tools grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.tools.map((tool) => (
            <Card key={tool.name} className="flex flex-col">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {tool.category}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {tool.priceRange}
                  </span>
                </div>
                <CardTitle className="font-display text-xl">
                  {tool.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="flex-1 text-sm text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
                <div className="mt-6">
                  <Button asChild className="w-full bg-construction text-white hover:bg-construction/90">
                    <a
                      href={tool.affiliateUrl}
                      rel="nofollow sponsored"
                      target="_blank"
                    >
                      Visit {tool.name}{" "}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-12 text-center text-xs text-muted-foreground">
          Some links on this page are affiliate links. We may earn a commission
          at no extra cost to you. We only recommend tools we have evaluated and
          trust.
        </p>
      </div>
    </section>
  );
}
