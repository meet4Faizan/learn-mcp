import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer(): McpServer {
	const server = new McpServer({
		name: "learn-mcp-step-01",
		version: "1.0.0"
	});

	server.registerTool(
		"greet",
		{
			description: "Return a friendly greeting for a person's name.",
			inputSchema: z.object({
				name: z.string().min(1).describe("The person's name")
			})
		},
		async ({ name }) => ({
			content: [{ type: "text", text: `Hello, ${name}! Welcome to Stockroom.` }]
		})
	);

	server.registerTool(
		"get_time",
		{
			description: "Return the current time, optionally formatted for an IANA timezone.",
			inputSchema: z.object({
				timezone: z.string().min(1).optional().describe("IANA timezone, for example 'Asia/Karachi'")
			})
		},
		async ({ timezone }) => {
			const options: Intl.DateTimeFormatOptions = timezone
				? { timeZone: timezone, dateStyle: "full", timeStyle: "long" }
				: { dateStyle: "full", timeStyle: "long" };

			let time: string;
			try {
				time = new Intl.DateTimeFormat("en-US", options).format(new Date());
			} catch {
				return {
					isError: true,
					content: [{ type: "text", text: `Unknown IANA timezone: ${timezone}` }]
				};
			}

			return {
				content: [{ type: "text", text: time }]
			};
		}
	);

	return server;
}

const handler = createMcpHandler(createServer);

export default {
	fetch(request, env, ctx) {
		return handler(request, env, ctx);
	}
} satisfies ExportedHandler;
