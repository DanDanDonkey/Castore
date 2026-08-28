import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  clientType?: string;
  sector?: string;
  capability?: string;
  body: string;
};

const directory = path.join(process.cwd(), "content/case-studies");

export function getCaseStudies(): CaseStudy[] {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(directory, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: String(data.slug ?? file.replace(/\.mdx$/, "")),
        title: String(data.title ?? "Untitled"),
        summary: String(data.summary ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        clientType:
          typeof data.clientType === "string" ? data.clientType : undefined,
        sector: typeof data.sector === "string" ? data.sector : undefined,
        capability:
          typeof data.capability === "string" ? data.capability : undefined,
        body: content.trim(),
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((study) => study.slug === slug);
}
