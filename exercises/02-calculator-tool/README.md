# Exercise 2: Calculator Tool

Learn how to create MCP tools by building an "add" function.

## Instructions

Open `src/index.ts` and follow the steps:

1. **Step 1** - Uncomment the `server.registerTool()` call
2. **Step 2** - Review the handler function that implements the addition

## Tool Configuration

The `registerTool` function takes three arguments:

```typescript
server.registerTool(
  "add",              // Tool name
  { /* config */ },   // Tool configuration
  async (params) => { /* handler */ }
);
```

### Config Options

| Option | Description |
|--------|-------------|
| `title` | Human-readable display name |
| `description` | What the tool does (helps AI decide when to use it) |
| `inputSchema` | Zod schema defining accepted parameters |
| `outputSchema` | Zod schema defining return value |
| `annotations` | Hints about tool behavior |

### Annotations

| Annotation | Description |
|------------|-------------|
| `readOnlyHint` | Tool doesn't modify anything |
| `idempotentHint` | Same inputs always give same outputs |
| `openWorldHint` | Tool interacts with external systems |

### Handler Function

The handler receives validated params and returns:

```typescript
{
  content: [{ type: "text", text: "Human readable result" }],
  structuredContent: { result: 123 }  // Matches outputSchema
}
```

## Test Your Server

```bash
npm run ex2
```

1. Click **Connect**
2. Go to **Tools** tab
3. Select **add** tool
4. Enter: `a: 5`, `b: 3`
5. Verify result is `8`

## Success Criteria

- Tool appears in the Tools tab
- Adding 5 + 3 returns 8
