# Exercise 5: Sendify MCP Server

Build an MCP server that integrates with the Sendify shipping API.

## Setup

1. Add your API key in `src/api.ts`:
   ```typescript
   const API_KEY = "your-api-key-here";
   ```

2. Run the exercise:
   ```bash
   npm run ex5
   ```

## Structure

```
src/
├── index.ts    # SendifyMCP class - server setup
├── api.ts      # SendifyAPI class - HTTP client
├── schemas.ts  # Zod schemas for validation
├── tools.ts    # Tool implementations
└── prompts.ts  # Prompt templates
```

## Tasks

### 1. Verify API Key
The `ping_status` tool is already implemented. Use it to verify your API key works.

### 2. Create Shipment Tool
Implement the `create_shipment` tool in `src/tools.ts`:

1. Uncomment the imports at the top
2. Register a new tool with:
   - `inputSchema: CreateShipmentInputSchema.shape`
   - `outputSchema: { id, reference_id }`
3. Use `sendify.post()` to call the API
4. Handle validation errors with try/catch

### 3. Favorite Shipment Prompt
Update the `favorite_shipment` prompt in `src/prompts.ts`:

1. Fill in your receiver information in the `to` object
2. Test by using the prompt in the Inspector

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/status` | Verify API key |
| POST | `/shipments` | Create shipment |

## Hints

**Using sendify.post():**
```typescript
const data = await sendify.post(
  "/shipments",
  input,
  CreateShipmentResponseSchema,
  ValidationErrorSchema
);
```

**Handling validation errors:**
```typescript
try {
  const data = await sendify.post(...);
  return { content: [...], structuredContent: { ... } };
} catch (error) {
  if (error instanceof SendifyValidationError) {
    return {
      content: [{ type: "text", text: error.message }],
      isError: true,
    };
  }
  throw error;
}
```
