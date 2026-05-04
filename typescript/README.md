# TypeScript

Calls `nausika_marine_forecast` for Bonifacio (41.387, 9.155) using the official [`@modelcontextprotocol/sdk`](https://www.npmjs.com/package/@modelcontextprotocol/sdk) over Streamable HTTP, with bearer-token auth.

## Requirements

- Node.js 20+
- A Nausika API key — email `hello@nausika.app`

## Run

```bash
npm install
export NAUSIKA_API_KEY="<your-key>"
npm start
```

`npm start` runs `tsx marine-forecast.ts` — no compile step.

## What it does

Constructs a `StreamableHTTPClientTransport` against `https://mcp.nausika.app/mcp` with the `Authorization: Bearer $NAUSIKA_API_KEY` header injected via `requestInit.headers`, connects a `Client`, and prints the result of one `nausika_marine_forecast` call.

## Notes

- Tool name is `nausika_marine_forecast` (with the `nausika_` prefix). See the [tool catalogue](https://nausika.app/docs#tool-catalogue).
- For OAuth (browser-driven) instead of an API key, see the SDK's [`simpleOAuthClient.ts`](https://github.com/modelcontextprotocol/typescript-sdk/blob/v1.x/src/examples/client/simpleOAuthClient.ts) example.
