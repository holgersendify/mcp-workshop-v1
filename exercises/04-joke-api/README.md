# Exercise 4: Third-Party API Integration

Learn how to connect your MCP server to external APIs.

## Instructions

Open `src/index.ts` and:

1. Review the working `get_random_joke` tool
2. Create a `get_joke_by_type` tool using the same pattern

## API Overview

**Base URL:** `https://official-joke-api.appspot.com`

| Endpoint | Description |
|----------|-------------|
| `/random_joke` | Get a random joke |
| `/jokes/{type}/random` | Get joke by type (general, programming, knock-knock) |

**Response format:**
```json
{
  "id": 1,
  "type": "general",
  "setup": "What do you call a bear with no teeth?",
  "punchline": "A gummy bear!"
}
```

## Helper Function

The `fetchJokeAPI` helper handles HTTP requests:

```typescript
const joke = await fetchJokeAPI("/random_joke");
// Returns: { id, type, setup, punchline }
```

## Test Your Server

```bash
npm run ex4
```

1. Click **Connect**
2. Go to **Tools** tab
3. Test **get_random_joke** (no input needed)
4. Test your **get_joke_by_type** with `type: "programming"`

## Success Criteria

- Random joke tool returns a joke
- Your joke-by-type tool returns jokes of the correct type
