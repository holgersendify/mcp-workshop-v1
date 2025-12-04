import { z } from "zod";
import { sendify } from "./api.js";
import type { SendifyMCP } from "./index.js";
import { StatusSchema } from "./schemas.js";

// 🎯 Uncomment these imports for create_shipment tool
// import { ValidationErrorSchema, SendifyValidationError } from "./api.js";
// import { CreateShipmentInputSchema, CreateShipmentResponseSchema } from "./schemas.js";

export async function initTools(mcp: SendifyMCP) {
  mcp.server.registerTool(
    "ping_status",
    {
      title: "Ping Status",
      description: "Verifies API key by pinging the Sendify status endpoint",
      inputSchema: {},
      outputSchema: {
        status: z.string().describe("API status"),
        team: z.string().describe("Team name associated with the API key"),
      },
    },
    async () => {
      const data = await sendify.get("/status", StatusSchema);

      return {
        content: [
          {
            type: "text",
            text: `Status: ${data.status}\nTeam: ${data.team}`,
          },
        ],
        structuredContent: {
          status: data.status,
          team: data.team,
        },
      };
    }
  );

  // 🎯 Create a "create_shipment" tool
  // - title: "Create Shipment"
  // - description: "Creates a new shipment in Sendify"
  // - inputSchema: use CreateShipmentInputSchema.shape
  // - outputSchema: { id: z.string(), reference_id: z.string() }
  //
  // 💡 Hints for the handler:
  //
  // 1. Use sendify.post() with validation error schema:
  //    const data = await sendify.post(
  //      "/shipments",
  //      input,                        // The tool input (request body)
  //      CreateShipmentResponseSchema,
  //      ValidationErrorSchema         // Handles 422 validation errors
  //    );
  //
  // 2. Catch SendifyValidationError for user-friendly error messages:
  //    try {
  //      const data = await sendify.post(...);
  //      return { content: [...], structuredContent: { ... } };
  //    } catch (error) {
  //      if (error instanceof SendifyValidationError) {
  //        return {
  //          content: [{ type: "text", text: error.message }],
  //          isError: true,
  //        };
  //      }
  //      throw error;
  //    }
}
