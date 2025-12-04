# Exercise 3: MCP Prompts

Learn how to create reusable prompts in MCP servers.

## What are Prompts?

Prompts are pre-defined message templates that AI clients can request. They help users quickly invoke common interactions without typing everything out.

## Instructions

Open `src/index.ts` and:

1. Review the example `greeting` prompt
2. Create your own prompt using `server.registerPrompt()`

## Prompt Configuration

```typescript
server.registerPrompt(
  "prompt_name",        // Identifier
  {
    title: "...",       // Display name
    description: "...", // What the prompt does
    argsSchema: {       // Arguments (strings only)
      arg1: z.string(),
      arg2: z.string().optional(),
    },
  },
  async (args) => {
    return {
      messages: [
        {
          role: "user",
          content: { type: "text", text: "..." },
        },
      ],
    };
  }
);
```

### Key Differences from Tools

| Aspect | Tools | Prompts |
|--------|-------|---------|
| Purpose | Execute actions | Generate messages |
| Args | Any Zod type | Strings only |
| Returns | Content + structured data | Messages array |
| Used by | AI automatically | User explicitly |

## Test Your Server

```bash
npm run ex3
```

1. Click **Connect**
2. Go to **Prompts** tab
3. Select **greeting** prompt
4. Enter: `name: "Alice"`, `style: "funny"`
5. See the generated prompt message

## Success Criteria

- Greeting prompt appears in Prompts tab
- Your custom prompt also appears and works
