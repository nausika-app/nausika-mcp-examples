# Nausika MCP examples

Minimal, copy-pasteable examples for connecting to the [Nausika](https://nausika.app) MCP server at `https://mcp.nausika.app/mcp`.

Nausika is a marine-navigation MCP server covering the Mediterranean basin (forecasts, tides, places, sea routes, geocoding). Transport is **Streamable HTTP** per the MCP specification. Authentication is OAuth 2.1 (interactive users) or an API key sent as `Authorization: Bearer <key>` (M2M integrations).

Each example issues the same single tool call — `nausika_marine_forecast` for the harbor of Bonifacio, Corsica (41.387, 9.155) — so you can compare wire formats across stacks.

## Examples

| Folder | Stack | When to use |
|---|---|---|
| [`claude-desktop/`](./claude-desktop) | Claude Desktop config + `mcp-remote` | Add Nausika to the Claude Desktop app via the standard OAuth bridge. |
| [`python/`](./python) | Python 3.10+, [`mcp`](https://pypi.org/project/mcp/) SDK | Server-side scripts and notebooks. |
| [`typescript/`](./typescript) | Node 20+, [`@modelcontextprotocol/sdk`](https://www.npmjs.com/package/@modelcontextprotocol/sdk) | Node services and TypeScript apps. |

## Getting an API key

Email `hello@nausika.app` with a one-line description of what you're building. Keys are issued for non-commercial and integration use during the public beta.

OAuth users (Claude.ai, Claude Desktop, Cursor, etc.) do not need an API key — sign in with GitHub or Google when prompted.

## Links

- Marketing: <https://nausika.app>
- Docs and tool catalogue: <https://nausika.app/docs>
- Privacy / Terms / Credits: <https://nausika.app/privacy>, <https://nausika.app/terms>, <https://nausika.app/credits>
- Org: <https://github.com/nausika-app>

## License

MIT — see [`LICENSE`](./LICENSE).
