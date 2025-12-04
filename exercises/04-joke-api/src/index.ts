#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { invariant } from "@epic-web/invariant";

const server = new McpServer(
  {
    name: "joke-api-server",
    version: "1.0.0",
    title: "Joke API Server",
  },
  {
    instructions: "A server that fetches jokes from a third-party API",
  }
);

// Helper function to fetch from the Joke API
async function fetchJokeAPI(endpoint: string) {
  const baseUrl = "https://official-joke-api.appspot.com";
  const response = await fetch(`${baseUrl}${endpoint}`);

  invariant(response.ok, `API error: ${response.status}`);

  return response.json();
}

server.registerTool(
  "get_random_joke",
  {
    title: "Get Random Joke",
    description: "Fetches a random joke from the Official Joke API",

    // No input needed for random joke
    inputSchema: {},

    outputSchema: {
      setup: z.string().describe("The joke setup"),
      punchline: z.string().describe("The joke punchline"),
    },
  },

  async () => {
    // Fetch from third-party API
    const joke = await fetchJokeAPI("/random_joke");

    // API returns: { id, type, setup, punchline }
    return {
      content: [
        {
          type: "text",
          text: `${joke.setup}\n\n${joke.punchline}`,
        },
      ],
      structuredContent: {
        setup: joke.setup,
        punchline: joke.punchline,
      },
    };
  }
);

// 🎯 Create a "get_joke_by_type" tool
// - inputSchema: type as z.enum(["general", "programming", "knock-knock"])
// - Endpoint: `/jokes/${type}/random`
// - Returns the joke setup and punchline

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Joke API MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
