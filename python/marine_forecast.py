"""Call nausika_marine_forecast for Bonifacio over Streamable HTTP."""

import asyncio
import os
import sys

import httpx
from mcp import ClientSession
from mcp.client.streamable_http import streamable_http_client

SERVER_URL = "https://mcp.nausika.app/mcp"
TOOL_NAME = "nausika_marine_forecast"
ARGS = {"latitude": 41.387, "longitude": 9.155}


async def main() -> None:
    api_key = os.environ.get("NAUSIKA_API_KEY")
    if not api_key:
        sys.exit("NAUSIKA_API_KEY not set. Email hello@nausika.app for a key.")

    headers = {"Authorization": f"Bearer {api_key}"}
    async with httpx.AsyncClient(headers=headers) as http_client:
        async with streamable_http_client(SERVER_URL, http_client=http_client) as (read, write, _):
            async with ClientSession(read, write) as session:
                await session.initialize()
                result = await session.call_tool(TOOL_NAME, ARGS)
                for block in result.content:
                    text = getattr(block, "text", None)
                    if text:
                        print(text)


if __name__ == "__main__":
    asyncio.run(main())
