# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an educational workshop repository for teaching the Model Context Protocol (MCP). The workshop consists of 6 progressive exercises that teach students how to build MCP servers from scratch. Each exercise builds on the previous one, starting with a basic server, then adding tools, error handling, prompts, and finally integrating with external APIs.

**Repository Structure:**
- `exercises/` - Student exercise templates with guidance comments
- `solutions/` - Complete working solutions for each exercise
- `pre-workshop-setup/` - Setup script for verifying student environments
- Each exercise/solution is a standalone npm workspace with its own dependencies

## Development Commands

### Running Exercises with MCP Inspector

```bash
npm run ex1    # Exercise 1 - Basic Server
npm run ex2    # Exercise 2 - Tools
npm run ex2.1  # Exercise 2.1 - Error Handling
npm run ex3    # Exercise 3 - Prompts
npm run ex4    # Exercise 4 - Third-Party APIs (Joke API)
npm run ex5    # Exercise 5 - Sendify MCP Server

npm run sol1   # Solution 1
npm run sol2   # Solution 2
npm run sol2.1 # Solution 2.1
npm run sol3   # Solution 3
npm run sol4   # Solution 4
npm run sol5   # Solution 5
```

These commands automatically launch the MCP Inspector at http://localhost:5173 with the server pre-configured.

### Initial Setup

```bash
node setup.js        # Install dependencies and verify environment
```

**Important:** This workshop requires Node.js v20 LTS.

## Architecture

### MCP Server Structure

Most exercises follow this pattern:

```typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer(
  { name: "server-name", version: "1.0.0", title: "Server Title" },
  { instructions: "What this server does" }
);

server.registerTool("tool_name", { ... }, async (params) => { ... });
server.registerPrompt("prompt_name", { ... }, async (args) => { ... });

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Server running on stdio");
}

main().catch(console.error);
```

### Exercise 5 - Class-Based Structure

Exercise 5 uses a modular class-based architecture:

```
exercises/05-sendify-mcp/src/
├── index.ts    # SendifyMCP class - server setup
├── api.ts      # SendifyAPI class - HTTP client with validation
├── schemas.ts  # Zod schemas for API requests/responses
├── tools.ts    # initTools(mcp) - tool implementations
└── prompts.ts  # initPrompts(mcp) - prompt templates
```

**SendifyAPI client pattern:**
```typescript
class SendifyAPI {
  async get<T>(endpoint: string, schema: z.ZodType<T>): Promise<T>
  async post<T>(endpoint: string, body: unknown, schema: z.ZodType<T>, validationErrorSchema?): Promise<T>
}
export const sendify = new SendifyAPI();
```

### Exercise Progression

| Exercise | Topic | Key Concepts |
|----------|-------|--------------|
| 1 | Basic Server | Server lifecycle, transport setup, MCP protocol |
| 2 | Tools | Tool registration, Zod schemas, input/output validation |
| 2.1 | Error Handling | `@epic-web/invariant`, error responses |
| 3 | Prompts | `registerPrompt`, argsSchema, message templates |
| 4 | Third-Party APIs | HTTP fetch, async operations, API error handling |
| 5 | Sendify Integration | Class-based architecture, validation errors, real API |

### Key MCP Concepts

**Tools:** Expose functionality with input/output schemas
```typescript
server.registerTool("name", {
  title: "Display Name",
  description: "What it does",
  inputSchema: { param: z.string() },
  outputSchema: { result: z.string() },
}, async (params) => ({
  content: [{ type: "text", text: "..." }],
  structuredContent: { result: "..." },
}));
```

**Prompts:** Pre-built message templates
```typescript
server.registerPrompt("name", {
  title: "Display Name",
  description: "What it does",
  argsSchema: { arg: z.string() },
}, async (args) => ({
  messages: [{ role: "user", content: { type: "text", text: "..." } }],
}));
```

**Error Handling:**
```typescript
// Using invariant
import { invariant } from "@epic-web/invariant";
invariant(condition, "Error message");

// Tool error response
return {
  content: [{ type: "text", text: error.message }],
  isError: true,
};
```

## Common Patterns

### Logging
Always use `console.error()` for logs - stdout is reserved for MCP protocol messages.

### Zod Schema Validation
```typescript
const Schema = z.object({ field: z.string() });
const data = Schema.parse(jsonData);  // Throws on invalid
type SchemaType = z.infer<typeof Schema>;  // Type inference
```

### API Error Handling (Exercise 5)
```typescript
try {
  const data = await sendify.post("/endpoint", body, ResponseSchema, ValidationErrorSchema);
  return { content: [...], structuredContent: { ... } };
} catch (error) {
  if (error instanceof SendifyValidationError) {
    return { content: [{ type: "text", text: error.message }], isError: true };
  }
  throw error;
}
```

## Workspace Structure

- Monorepo using npm workspaces (`exercises/*`, `solutions/*`)
- ES modules (`"type": "module"`)
- TypeScript: ES2022, Node16 module resolution
- Common deps: `@modelcontextprotocol/sdk`, `zod`, `tsx`, `typescript`
