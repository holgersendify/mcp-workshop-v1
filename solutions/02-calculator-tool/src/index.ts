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
    instructions: "A calculator server with add and random number tools",
  }
);

server.registerTool(
  "add",
  {
    title: "Add Numbers",
    description: "Adds two numbers together",
    inputSchema: {
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    },
    outputSchema: {
      result: z.number().describe("Sum of a and b"),
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async (params) => {
    const { a, b } = params;
    const result = a + b;

    return {
      content: [{ type: "text", text: `${a} + ${b} = ${result}` }],
      structuredContent: { result },
    };
  }
);

server.registerTool(
  "random",
  {
    title: "Random Number",
    description: "Returns a random integer between min and max (inclusive)",
    inputSchema: {
      min: z.number().describe("Minimum value"),
      max: z.number().describe("Maximum value"),
    },
    outputSchema: {
      result: z.number().describe("Random number between min and max"),
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: false, // Random output each time
      openWorldHint: false,
    },
  },
  async (params) => {
    const { min, max } = params;
    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    return {
      content: [{ type: "text", text: `Random number between ${min} and ${max}: ${result}` }],
      structuredContent: { result },
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Calculator MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
