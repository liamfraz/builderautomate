"use client";

import { Button } from "@/components/ui/button";

export function NewsletterForm({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <form
      className={`flex flex-col gap-3 sm:flex-row ${variant === "dark" ? "sm:justify-center" : ""}`}
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="you@company.com"
        className={`rounded-md border px-4 py-3 text-sm focus:outline-none focus:ring-1 ${
          variant === "dark"
            ? "border-gray-600 bg-gray-800 text-white placeholder:text-gray-500 focus:border-electric focus:ring-electric sm:w-72"
            : "border-gray-600 bg-gray-800 text-white placeholder:text-gray-500 focus:border-electric focus:ring-electric"
        }`}
      />
      <Button type="submit" className="bg-construction text-white hover:bg-construction/90">
        {variant === "dark" ? "Subscribe" : "Join"}
      </Button>
    </form>
  );
}
