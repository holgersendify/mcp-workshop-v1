import { z } from "zod";
import type { SendifyMCP } from "./index.js";
import { sendify, ValidationErrorSchema, SendifyValidationError } from "./api.js";
import {
  StatusSchema,
  CreateShipmentInputSchema,
  CreateShipmentResponseSchema,
} from "./schemas.js";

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

  mcp.server.registerTool(
    "create_shipment",
    {
      title: "Create Shipment",
      description: "Creates a new shipment in Sendify",
      inputSchema: CreateShipmentInputSchema.shape,
      outputSchema: {
        id: z.string().describe("The Sendify shipment ID"),
        reference_id: z.string().describe("The reference / order ID"),
      },
    },
    async (input) => {
      try {
        const data = await sendify.post(
          "/shipments",
          input,
          CreateShipmentResponseSchema,
          ValidationErrorSchema
        );

        return {
          content: [
            {
              type: "text",
              text: `Shipment created!\nID: ${data.id}\nReference: ${data.reference_id}`,
            },
          ],
          structuredContent: {
            id: data.id,
            reference_id: data.reference_id,
          },
        };
      } catch (error) {
        if (error instanceof SendifyValidationError) {
          return {
            content: [{ type: "text", text: error.message }],
            isError: true,
          };
        }
        throw error;
      }
    }
  );
}
