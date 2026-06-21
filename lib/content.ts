import raw from "./content.json";

export type Block = { type: "heading" | "p" | "li"; text: string };

export type Job = {
  slug: string;
  title: string;
  date: string;
  jobType: string;
  location: string;
  experience: string;
  company: string;
  body: Block[];
  excerpt: string;
};

type Content = {
  jobs: Job[];
  pages: Record<string, { title: string; body: Block[] }>;
  home: { titles: string[] };
  faqs: { q: string; a: string }[];
  posts: { slug: string; title: string; date: string; body: Block[]; excerpt: string }[];
};

const content = raw as Content;

// De-duplicate jobs that share a title (the source had a couple of repeats).
const seen = new Set<string>();
export const jobs: Job[] = content.jobs.filter((j) => {
  const key = j.title.toLowerCase();
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}

export const pages = content.pages;
export const homeTitles = content.home.titles;
export const faqs = content.faqs;
export const posts = content.posts;

export default content;
