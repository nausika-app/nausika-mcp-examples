// Call nausika_marine_forecast for Bonifacio over Streamable HTTP.

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const SERVER_URL = "https://mcp.nausika.app/mcp";
const TOOL_NAME = "nausika_marine_forecast";
const ARGS = { latitude: 41.387, longitude: 9.155 };

async function main(): Promise<void> {
  const apiKey = process.env.NAUSIKA_API_KEY;
  if (!apiKey) {
    console.error("NAUSIKA_API_KEY not set. Email hello@nausika.app for a key.");
    process.exit(1);
  }

  const transport = new StreamableHTTPClientTransport(new URL(SERVER_URL), {
    requestInit: { headers: { Authorization: `Bearer ${apiKey}` } },
  });

  const client = new Client({ name: "nausika-example", version: "0.1.0" });
  await client.connect(transport);

  try {
    const result = await client.callTool({ name: TOOL_NAME, arguments: ARGS });
    for (const block of result.content ?? []) {
      if (block.type === "text") console.log(block.text);
    }
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
