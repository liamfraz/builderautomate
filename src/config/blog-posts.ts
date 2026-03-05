import { BlogPost } from "./blog-types";
import { blogPosts1 } from "./blog-posts-1";
import { blogPosts2 } from "./blog-posts-2";
import { blogPosts3 } from "./blog-posts-3";

export const blogPosts: BlogPost[] = [
  ...blogPosts1,
  ...blogPosts2,
  ...blogPosts3,
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(blogPosts.map((post) => post.category))];
}
