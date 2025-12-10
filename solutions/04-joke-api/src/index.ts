#!/usr/bin/env node

import { invariant } from "@epic-web/invariant";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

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
    inputSchema: {},
    outputSchema: {
      setup: z.string().describe("The joke setup"),
      punchline: z.string().describe("The joke punchline"),
    },
  },
  async () => {
    const joke = await fetchJokeAPI("/random_joke");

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

server.registerTool(
  "get_joke_by_type",
  {
    title: "Get Joke By Type",
    description:
      "Fetches a joke of a specific type (general, programming, knock-knock)",
    inputSchema: {
      type: z
        .enum(["general", "programming", "knock-knock"])
        .describe("The type of joke to fetch"),
    },
    outputSchema: {
      setup: z.string().describe("The joke setup"),
      punchline: z.string().describe("The joke punchline"),
      type: z.string().describe("The joke type"),
    },
  },
  async ({ type }) => {
    const jokes: any[] = await fetchJokeAPI(`/jokes/${type}/random`);

    invariant(jokes.length > 0, "No jokes are available");

    const joke = jokes[0];

    return {
      content: [
        {
          type: "text",
          text: `[${type.toUpperCase()}]\n\n${joke.setup}\n\n${joke.punchline}`,
        },
      ],
      structuredContent: {
        type: type,
        setup: joke.setup,
        punchline: joke.punchline,
      },
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Joke API MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
