# Python

Calls `nausika_marine_forecast` for Bonifacio (41.387, 9.155) using the official [`mcp`](https://pypi.org/project/mcp/) SDK over Streamable HTTP, with bearer-token auth.

## Requirements

- Python 3.10+
- A Nausika API key — email `hello@nausika.app`

## Run

```bash
pip install -r requirements.txt
export NAUSIKA_API_KEY="<your-key>"
python marine_forecast.py
```

## What it does

Opens a Streamable HTTP transport to `https://mcp.nausika.app/mcp` with `Authorization: Bearer $NAUSIKA_API_KEY` set on the underlying `httpx.AsyncClient`, initializes a `ClientSession`, and prints the result of one `nausika_marine_forecast` call.

## Notes

- Auth is stripped if `NAUSIKA_API_KEY` is missing — anonymous OAuth flows require a different setup (see [`OAuthClientProvider`](https://github.com/modelcontextprotocol/python-sdk#oauth-authentication-for-clients) in the SDK README). For server-side scripts, use a key.
- The tool name is `nausika_marine_forecast` (note the `nausika_` prefix). See the [tool catalogue](https://nausika.app/docs#tool-catalogue).
