import { site, type Branch } from "@/config/site";

export const slugify = (s: string) =>
  s.toLowerCase().replace(/\./g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export interface Location extends Branch { slug: string }

export const locations: Location[] = site.coverage.branches.map((b) => ({ ...b, slug: slugify(`${b.city}-${b.state}`) }));

export const getService = (slug: string) => site.services.find((s) => s.slug === slug);
export const getPost = (slug: string) => site.posts.find((p) => p.slug === slug);
export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
