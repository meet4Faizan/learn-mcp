# Step 01 Notes

Live MCP URL: https://learn-mcp-step-01.meet4faizan.workers.dev/mcp

## Run, test and deploy

- Install dependencies: `npm install`
- Run locally: `npm run dev` (local MCP endpoint: `http://localhost:5173/mcp`)
- Type-check: `npm run typecheck`
- Run tests: `npm test`
- Deploy: `npx cf deploy` (Worker name: `learn-mcp-step-01`)
- Tools: `greet` takes a required `name`; `get_time` takes an optional IANA `timezone`

## Reflection

- What I learned: How to build and deploy a stateless remote MCP server on Cloudflare Workers, add tools with Zod input schemas, and test concurrent requests.
- What was hard and how I got past it: The 2026-07-28 MCP request format needed `_meta` fields and `Mcp-Method`/`Mcp-Name` headers; I used the error responses to add the missing pieces and got the concurrency test and live endpoint working.
- What I will learn next on my own: How to connect remote MCP servers to Claude and ChatGPT and design tools that the model chooses correctly.
