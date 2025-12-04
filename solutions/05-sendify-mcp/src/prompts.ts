import { z } from "zod";
import type { SendifyMCP } from "./index.js";

export async function initPrompts(mcp: SendifyMCP) {
  mcp.server.registerPrompt(
    "favorite_shipment",
    {
      title: "Favorite Shipment",
      description: "Pre-filled shipment template for quick booking",
      argsSchema: {
        reference_id: z.string().describe("Your order/reference ID"),
      },
    },
    async ({ reference_id }) => {
      const shipmentData = {
        reference_id,
        from: {
          name: "Sendify AB",
          address: {
            address_line_1: "Östra Larmgatan 16",
            postal_code: "411 07",
            city: "Göteborg",
            country_code: "SE",
          },
          contact: {
            name: "Holger Tidemand",
            email: "holger@sendify.se",
            phone: "0707334455",
          },
        },
        to: {
          name: "Workshop Attendee",
          is_private_individual: false,
          address: {
            address_line_1: "Chalmersplatsen 4",
            postal_code: "412 96",
            city: "Göteborg",
            country_code: "SE",
          },
          contact: {
            name: "Student Name",
            email: "student@chalmers.se",
            phone: "0701234567",
          },
        },
        packages: [
          {
            type: "PACKAGE",
            weight_kg: 5,
            width_cm: 20,
            height_cm: 20,
            depth_cm: 20,
            quantity: 1,
            stackable: true,
            description: "Workshop materials",
          },
        ],
      };

      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Create a shipment with the Sendify MCP Server with the following details:\n\n${JSON.stringify(
                shipmentData,
                null,
                2
              )}`,
            },
          },
        ],
      };
    }
  );
}
