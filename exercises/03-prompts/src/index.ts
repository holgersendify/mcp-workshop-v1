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
  // Prompt name - identifier used to call this prompt
  "greeting",
  {
    // Display name shown in UI
    title: "Greeting Generator",

    // Helps AI/user understand what this prompt does
    description: "Generate a personalized greeting message",

    // Arguments schema - prompts only accept string arguments
    argsSchema: {
      name: z.string().describe("Name of the person to greet"),
      style: z.string().optional().describe("Style of greeting: formal, casual, or funny"),
    },
  },

  // Callback returns messages array for the LLM
  async (args) => {
    const style = args.style || "casual";

    return {
      messages: [
        {
          // role: "user" = instruction to the AI, "assistant" = example AI response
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

// 🎯 Create your own prompt using server.registerPrompt()
// - name: choose something creative
// - title: user-facing display name
// - description: explain what the prompt does
// - argsSchema: define string arguments (use z.string(), can be .optional())
// - callback: return { messages: [{ role: "user", content: { type: "text", text: "..." } }] }

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Prompts MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
