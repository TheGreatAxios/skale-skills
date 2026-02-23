import { readdirSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import matter from "gray-matter";

export interface Skill {
  name: string;
  title: string;
  description: string;
  tags: string[];
  body: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function normalizeTags(value: unknown): string[] | null {
  if (!Array.isArray(value)) {
    return null;
  }

  const tags = value
    .filter((item): item is string => typeof item === "string")
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => tag.length > 0);

  if (tags.length === 0) {
    return null;
  }

  return Array.from(new Set(tags));
}

export function loadSkills(skillsDir: string): Skill[] {
  const resolvedDir = resolve(process.cwd(), skillsDir);
  const entries = readdirSync(resolvedDir, { withFileTypes: true });
  const skills: Skill[] = [];
  const errors: string[] = [];
  const seenNames = new Set<string>();

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".md")) {
      continue;
    }

    const filePath = resolve(resolvedDir, entry.name);
    const name = basename(entry.name, ".md");

    if (seenNames.has(name)) {
      errors.push(`${entry.name}: duplicate skill name \"${name}\"`);
      continue;
    }
    seenNames.add(name);

    const raw = readFileSync(filePath, "utf8");
    const parsed = matter(raw);

    const title = parsed.data.title;
    const description = parsed.data.description;
    const tags = normalizeTags(parsed.data.tags);

    if (!isNonEmptyString(title)) {
      errors.push(`${entry.name}: frontmatter \"title\" must be a non-empty string`);
      continue;
    }

    if (!isNonEmptyString(description)) {
      errors.push(`${entry.name}: frontmatter \"description\" must be a non-empty string`);
      continue;
    }

    if (!tags) {
      errors.push(`${entry.name}: frontmatter \"tags\" must be a non-empty string array`);
      continue;
    }

    skills.push({
      name,
      title: title.trim(),
      description: description.trim(),
      tags,
      body: parsed.content.trim(),
    });
  }

  if (errors.length > 0) {
    throw new Error(`Skill validation failed:\n- ${errors.join("\n- ")}`);
  }

  skills.sort((a, b) => a.name.localeCompare(b.name));
  return skills;
}
