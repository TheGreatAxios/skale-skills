import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { loadSkills, type Skill } from "./skills.js";
import { registerTools } from "./tools.js";

interface SessionState {
  mcpServer: McpServer;
  transport: SSEServerTransport;
}

const sessions = new Map<string, SessionState>();

const packageJsonPath = fileURLToPath(new URL("../package.json", import.meta.url));
const skillsDir = fileURLToPath(new URL("../skills", import.meta.url));

async function readVersion(): Promise<string> {
  try {
    const pkg = JSON.parse(await Bun.file(packageJsonPath).text()) as { version?: unknown };
    return typeof pkg.version === "string" ? pkg.version : "0.0.0";
  } catch {
    return "0.0.0";
  }
}

function createMcpServer(version: string, skills: Skill[]): McpServer {
  const server = new McpServer({
    name: "skale-skills",
    version,
  });

  registerTools(server, skills);
  return server;
}

function applyCorsHeaders(res: ServerResponse): void {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
}

function sendText(res: ServerResponse, status: number, message: string): void {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

async function start(): Promise<void> {
  const version = await readVersion();
  const skills = loadSkills(skillsDir);
  const port = Number.parseInt(process.env.PORT ?? "3001", 10);

  const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
    applyCorsHeaders(res);

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    try {
      const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);

      if (req.method === "GET" && url.pathname === "/sse") {
        const mcpServer = createMcpServer(version, skills);
        const transport = new SSEServerTransport("/messages", res);

        sessions.set(transport.sessionId, { mcpServer, transport });
        transport.onerror = (error) => {
          console.error("[mcp] transport error", error);
        };
        transport.onclose = async () => {
          sessions.delete(transport.sessionId);
          await mcpServer.close().catch(() => undefined);
        };

        await mcpServer.connect(transport);
        return;
      }

      if (req.method === "POST" && url.pathname === "/messages") {
        const sessionId = url.searchParams.get("sessionId");
        if (!sessionId) {
          sendText(res, 400, "Missing sessionId query parameter.");
          return;
        }

        const state = sessions.get(sessionId);
        if (!state) {
          sendText(res, 404, `Unknown sessionId: ${sessionId}`);
          return;
        }

        await state.transport.handlePostMessage(req, res);
        return;
      }

      sendText(res, 404, "Not found.");
    } catch (error) {
      console.error("[http] request failed", error);
      if (!res.headersSent) {
        sendText(res, 500, "Internal server error.");
      } else if (!res.writableEnded) {
        res.end();
      }
    }
  });

  server.listen(port, () => {
    console.log(`[startup] skale-skills MCP server listening on :${port}`);
    console.log(`[startup] loaded ${skills.length} skill(s)`);
  });
}

start().catch((error) => {
  console.error("[startup] failed to start server", error);
  process.exit(1);
});
