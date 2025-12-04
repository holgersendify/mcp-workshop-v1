#!/usr/bin/env node

/**
 * Exercise 1: Basic MCP Server
 *
 * This is a minimal MCP (Model Context Protocol) server that demonstrates
 * the fundamental concepts of how MCP servers work.
 *
 * ✅ This code is complete! Your job is to:
 *    1. Read through and understand what each part does
 *    2. Run the server
 *    3. Test it with the MCP Inspector
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

/**
 * Create an MCP Server instance
 *
 * The McpServer class is the high-level API for creating MCP servers.
 * It handles:
 * - Receiving requests from AI clients (like Claude)
 * - Managing tools, resources, and prompts
 * - Routing requests to the appropriate handlers
 * - Sending responses back to the client
 *
 * You provide a name and version to identify your server.
 */
const server = new McpServer({
  name: "my-first-mcp-server",
  version: "1.0.0",
});

/**
 * Note: We haven't registered any tools yet!
 *
 * In Exercise 2, you'll learn how to use server.registerTool()
 * to add actual functionality. For now, this server just responds
 * to basic MCP protocol messages like ping.
 */

/**
 * Start the server
 *
 * This is where we:
 * 1. Create a transport (the communication channel)
 * 2. Connect the server to that transport
 * 3. Start listening for requests
 */
async function main() {
  /**
   * StdioServerTransport uses standard input/output for communication
   *
   * This means the server:
   * - Reads requests from stdin (standard input)
   * - Writes responses to stdout (standard output)
   * - Writes logs to stderr (standard error)
   *
   * This is perfect for command-line tools and local integrations!
   * Most MCP servers use stdio because it works seamlessly with
   * tools like Claude Desktop and the MCP Inspector.
   */
  const transport = new StdioServerTransport();

  /**
   * Connect the server to the transport
   *
   * After this line, the server is actively listening for MCP requests.
   * The server automatically handles:
   * - Protocol negotiation
   * - Ping/pong for health checks
   * - Tool/resource/prompt discovery
   * - Error handling
   *
   * Try it out with the MCP Inspector!
   */
  await server.connect(transport);

  // Log to stderr so it doesn't interfere with MCP communication on stdout
  console.error("MCP Server running on stdio");
  console.error(
    "Ready to accept connections from MCP Inspector or AI clients!"
  );
}

/**
 * Run the server and handle any errors
 *
 * If something goes wrong during startup, we log the error
 * and exit with a non-zero code to indicate failure.
 */
main().catch((error) => {
  console.error("Fatal error starting server:", error);
  process.exit(1);
});
