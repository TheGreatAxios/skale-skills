import type { Skill } from "./skills.js";

function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 1);
}

export function searchSkills(skills: Skill[], query: string): Skill[] {
  const tokens = Array.from(new Set(tokenize(query)));

  if (tokens.length === 0) {
    return [];
  }

  return skills
    .map((skill) => {
      const title = skill.title.toLowerCase();
      const description = skill.description.toLowerCase();
      const tags = skill.tags;

      let score = 0;
      for (const token of tokens) {
        if (title.includes(token)) {
          score += 3;
        }
        if (description.includes(token)) {
          score += 2;
        }
        if (tags.some((tag) => tag.includes(token))) {
          score += 1;
        }
      }

      return { skill, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.skill.name.localeCompare(b.skill.name))
    .map((item) => item.skill);
}
