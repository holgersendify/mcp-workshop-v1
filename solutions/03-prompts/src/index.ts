#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer(
  {
    name: "prompts-server",
    version: "1.0.0",
    title: "Prompts Server",
  },
  {
    instructions: "A server demonstrating MCP prompts",
  }
);

server.registerPrompt(
  "greeting",
  {
    title: "Greeting Generator",
    description: "Generate a personalized greeting message",
    argsSchema: {
      name: z.string().describe("Name of the person to greet"),
      style: z.string().optional().describe("Style of greeting: formal, casual, or funny"),
    },
  },
  async (args) => {
    const style = args.style || "casual";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Generate a ${style} greeting for someone named ${args.name}.`,
          },
        },
      ],
    };
  }
);

server.registerPrompt(
  "code_review",
  {
    title: "Code Review",
    description: "Request a code review with specific focus areas",
    argsSchema: {
      language: z.string().describe("Programming language of the code"),
      focus: z.string().optional().describe("Focus area: security, performance, readability, or all"),
    },
  },
  async (args) => {
    const focus = args.focus || "all";

    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Please review my ${args.language} code with a focus on ${focus}.

Look for:
${focus === "all" || focus === "security" ? "- Security vulnerabilities\n" : ""}${focus === "all" || focus === "performance" ? "- Performance improvements\n" : ""}${focus === "all" || focus === "readability" ? "- Code readability and best practices\n" : ""}
Provide specific suggestions for improvement.`,
          },
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Prompts MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
