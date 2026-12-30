import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("keeps concurrent greet calls separate", async () => {
	const responses = await Promise.all(
		Array.from({ length: 20 }, (_, index) => {
			const name = `User-${index + 1}`;
			const request = new Request("https://example.com/mcp", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					accept: "application/json, text/event-stream",
					"mcp-protocol-version": "2026-07-28",
					"mcp-method": "tools/call",
					"mcp-name": "greet"
				},
				body: JSON.stringify({
					jsonrpc: "2.0",
					id: index + 1,
					method: "tools/call",
					params: {
						_meta: {
							"io.modelcontextprotocol/protocolVersion": "2026-07-28",
							"io.modelcontextprotocol/clientCapabilities": {}
						},
						name: "greet",
						arguments: { name }
					}
				})
			});

			return exports.default.fetch(request).then(async (response) => ({
				name,
				status: response.status,
				text: await response.text()
			}));
		})
	);

	for (const response of responses) {
		expect(response.status).toBe(200);
		expect(response.text).toContain(response.name);
	}
});