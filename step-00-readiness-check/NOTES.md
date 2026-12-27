# Step 00 Notes

## Tool versions

- Node.js: v26.15.1
- npm: 11.21.3
- Git: 2.56.1.windows.2
- Cloudflare CLI (cf): 1.4.0

## Readiness checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Yes | GitHub Desktop setup and fork workflow; forked and cloned the repo, then reviewed, committed, tagged and pushed changes in GitHub Desktop |
| 2. Terminal | Yes | Moving between folders with `cd`, running commands, reading output, and checking tool versions |
| 3. Reading TypeScript | Yes | Zod `safeParse`, schema rules (`.int().positive()`), `async`/`await`, and reading a function's input and return types |
| 4. HTTP, JSON and APIs | Yes | Ran `curl.exe -i https://api.github.com/repos/panaversity/learn-mcp`: status `200 OK`, `Content-Type: application/json; charset=utf-8`, `"default_branch": "main"`; a missing repo would return `404 Not Found` |
| 5. SQL basics | Yes | `JOIN`, `WHERE` (filters rows before grouping), `GROUP BY`, primary key (`customers.id`) and foreign key (`orders.customer_id`) |
| 6. Keeping secrets safe | Yes | Local secrets use `.dev.vars` (ignored by git); deployed secrets use `cf workers secrets update`; secrets and connection strings stay uncommitted |
| 7. Claude project workflow | Yes | Claude project setup, threads, permissions, skills, and reviewing changes in GitHub Desktop; Claude never commits or pushes |

## Reflection

- What I learned: How to set up GitHub Desktop, clone my fork, and use its workflow, along with the terminal, secrets, and Claude project workflow. I also practised reading TypeScript, HTTP/JSON and SQL.
- What was hard and how I got past it: TypeScript, HTTP, JSON and SQL were hard at first, so I worked through the Step 00 test examples, checked my answers against the explanations, and confirmed the HTTP/JSON test with `curl`.
- What I will learn next on my own: I will practise using these skills together more quickly while building the MCP steps.
