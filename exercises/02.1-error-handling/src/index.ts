#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// 💡 Hint: invariant(condition, message) throws an error if condition is false
// import { invariant } from "@epic-web/invariant";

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
    // 🎯 Throw an error if the second number is negative
    // 💯 Bonus: use the invariant function from @epic-web/invariant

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
