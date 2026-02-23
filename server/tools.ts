import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { Skill } from "./skills.js";
import { searchSkills } from "./search.js";

function textResponse(text: string, isError = false) {
  return {
    content: [{ type: "text" as const, text }],
    ...(isError ? { isError: true } : {}),
  };
}

function formatSkillList(skills: Skill[], header: string): string {
  if (skills.length === 0) {
    return `${header}\n\n(no skills found)`;
  }

  const lines = skills.map((skill) => `- ${skill.name}: ${skill.description}`);
  return `${header}\n\n${lines.join("\n")}`;
}

function availableNames(skills: Skill[]): string {
  return skills.map((skill) => skill.name).join(", ");
}

export function registerTools(server: McpServer, skills: Skill[]): void {
  const skillByName = new Map(skills.map((skill) => [skill.name.toLowerCase(), skill]));

  server.registerTool(
    "list_skills",
    {
      title: "List SKALE Skills",
      description: "List all available SKALE developer skills with their names and descriptions",
      inputSchema: {},
      annotations: { readOnlyHint: true },
    },
    async () => textResponse(formatSkillList(skills, "Available SKALE skills:")),
  );

  server.registerTool(
    "get_skill",
    {
      title: "Get SKALE Skill",
      description: "Get the full content of a specific SKALE developer skill by name",
      inputSchema: {
        name: z.string().min(1).describe("The skill name (for example: sfuel-faucet)"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ name }) => {
      const normalized = name.trim().toLowerCase();
      const skill = skillByName.get(normalized);

      if (!skill) {
        return textResponse(
          `Skill \"${name}\" not found. Available skills: ${availableNames(skills)}`,
          true,
        );
      }

      return textResponse(skill.body);
    },
  );

  server.registerTool(
    "search_skills",
    {
      title: "Search SKALE Skills",
      description:
        "Search SKALE developer skills by topic or keyword. Returns matching skill names and descriptions.",
      inputSchema: {
        query: z.string().min(1).describe("Natural language search query"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ query }) => {
      const matches = searchSkills(skills, query.trim());

      if (matches.length === 0) {
        return textResponse(
          "No matching skills found. Use list_skills to see all available SKALE skills.",
        );
      }

      return textResponse(formatSkillList(matches, `Search results for \"${query}\":`));
    },
  );
}
