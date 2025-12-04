#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer(
  {
    name: "calculator-server",
    version: "1.0.0",
    title: "Calculator Server",
  },
  {
    instructions: "A calculator server that can add two numbers",
  }
);

server.registerTool(
  // Tool name - what AI calls to invoke this tool
  "add",
  {
    // Display name shown in UI
    title: "Add Numbers",

    // Helps AI understand when to use this tool
    description: "Adds two numbers together",

    // Zod schema defining accepted parameters
    inputSchema: {
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    },

    // Zod schema defining the return value structure
    outputSchema: {
      result: z.number().describe("Sum of a and b"),
    },

    // Hints about tool behavior for AI decision-making
    annotations: {
      readOnlyHint: true, // Doesn't modify any state
      idempotentHint: true, // Same inputs always produce same output
      openWorldHint: false, // Doesn't interact with external systems
      destructiveHint: false, // Doesn't modify any state, doesn't delete any data
    },
  },

  // Handler function - receives validated params, returns result
  async (params) => {
    const { a, b } = params;
    const result = a + b;

    return {
      // Human-readable content for display
      content: [{ type: "text", text: `${a} + ${b} = ${result}` }],
      // Structured data matching outputSchema
      structuredContent: { result },
    };
  }
);

// 🎯 Create a "random" tool using server.registerTool()
// - name: "random"
// - title: user-facing display name
// - description: explain it returns a random number between min and max
// - inputSchema: min and max as z.number()
// - handler: return a random integer between min and max (inclusive)
// 💡 Hint: Math.floor(Math.random() * (max - min + 1)) + min

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Calculator MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
