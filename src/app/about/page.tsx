"use client";

import { useState } from "react";
import { Send, User, Zap, Target, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormState("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* About */}
        <div className="mb-16">
          <h1 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
            About {siteConfig.name}
          </h1>

          <div className="mt-8 flex flex-col gap-8 sm:flex-row">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-charcoal text-white">
              <User className="h-12 w-12" />
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Liam Frazer</strong> is a
                construction automation specialist based in Melbourne, Australia.
                With 3+ years of hands-on experience building automation systems
                for construction companies, Liam has helped dozens of builders,
                contractors, and project managers eliminate tedious manual
                workflows.
              </p>
              <p>
                Starting from the construction industry itself, Liam saw
                firsthand how much time was wasted on paper forms, manual
                spreadsheets, and email-based approval chains. That experience
                drives everything on this site — every guide is written from
                real-world implementation, not theory.
              </p>
              <p>
                Liam specialises in Microsoft Power Automate, AI Builder, Power
                Apps, and the broader Microsoft 365 ecosystem. He has built
                automated expense claim systems, purchase order generators,
                safety management platforms, and document processing pipelines
                for construction firms ranging from 10 to 500+ employees.
              </p>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="mb-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Automate First",
              description:
                "If a construction workflow involves repetitive data entry, approvals, or document generation, it can and should be automated.",
            },
            {
              icon: Target,
              title: "Practical Over Perfect",
              description:
                "We focus on solutions that work in the real world of construction — muddy boots, poor connectivity, and tight deadlines included.",
            },
            {
              icon: BookOpen,
              title: "Knowledge Sharing",
              description:
                "Every guide on this site is free. We believe that raising the technology bar across the construction industry benefits everyone.",
            },
          ].map((item) => (
            <Card key={item.title}>
              <CardHeader className="pb-2">
                <item.icon className="mb-2 h-8 w-8 text-electric" />
                <CardTitle className="font-display text-base">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl">Get in Touch</CardTitle>
            <p className="text-sm text-muted-foreground">
              Have a question about automation or want to discuss a project? Send
              a message.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
                />
              </div>
              <Button
                type="submit"
                disabled={formState === "sending"}
                className="bg-construction text-white hover:bg-construction/90"
              >
                {formState === "sending" ? "Sending..." : "Send Message"}
                <Send className="ml-2 h-4 w-4" />
              </Button>
              {formState === "sent" && (
                <p className="text-sm text-green-600">Message sent successfully.</p>
              )}
              {formState === "error" && (
                <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
