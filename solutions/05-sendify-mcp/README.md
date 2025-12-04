# Solution 5: Sendify MCP Server

Complete implementation of an MCP server integrating with the Sendify shipping API.

## Setup

1. Add your API key in `src/api.ts`:
   ```typescript
   const API_KEY = "your-api-key-here";
   ```

2. Run the solution:
   ```bash
   npm run sol5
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

## Implemented Features

### Tools
- `ping_status` - Verify API key by calling `/status`
- `create_shipment` - Create a shipment with validation error handling

### Prompts
- `favorite_shipment` - Pre-filled shipment template for quick booking
