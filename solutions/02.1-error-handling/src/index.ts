#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { invariant } from "@epic-web/invariant";

const server = new McpServer(
  {
    name: "error-handling-server",
    version: "1.0.0",
    title: "Error Handling Server",
  },
  {
    instructions: "A server demonstrating error handling in tools",
  }
);

server.registerTool(
  "add",
  {
    title: "Add",
    description: "Add two numbers",
    inputSchema: {
      firstNumber: z.number().describe("The first number to add"),
      secondNumber: z.number().describe("The second number to add"),
    },
  },
  async ({ firstNumber, secondNumber }) => {
    invariant(secondNumber >= 0, "Second number must not be negative");

    return {
      content: [
        {
          type: "text",
          text: `The sum of ${firstNumber} and ${secondNumber} is ${firstNumber + secondNumber}.`,
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Error Handling MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
