# Claude Desktop

Claude Desktop today connects to MCP servers over **stdio**. Nausika is a remote **Streamable HTTP** server with OAuth 2.1, so the standard pattern is to bridge through [`mcp-remote`](https://www.npmjs.com/package/mcp-remote), which runs locally as a stdio server and proxies to the remote endpoint, handling the OAuth handshake in your default browser on first launch.

## 1. Install `mcp-remote`

```bash
npm install -g mcp-remote
```

(Or skip the install and let `npx -y mcp-remote ...` fetch it on demand — the snippet below uses `npx`.)

You need Node.js 18+ on your `PATH`.

## 2. Locate `claude_desktop_config.json`

| OS | Path |
|---|---|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |
| Linux | `~/.config/Claude/claude_desktop_config.json` |

If the file does not exist, create it with `{}` as the content.

## 3. Merge the snippet

Open [`config.json`](./config.json) and merge its `mcpServers` entry into your existing config. If you have no other MCP servers configured, the file becomes:

```json
{
  "mcpServers": {
    "nausika": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.nausika.app/mcp"]
    }
  }
}
```

## 4. Restart Claude Desktop

Quit and relaunch the app. On first use, `mcp-remote` opens your default browser to complete OAuth (GitHub or Google). Tokens are cached under `~/.mcp-auth/` and reused on subsequent launches.

## Troubleshooting

- **`spawn npx ENOENT`**: Claude Desktop cannot find `npx`. Use the absolute path returned by `which npx` (macOS/Linux) or `where npx` (Windows) as the `command`.
- **Stuck "Connecting..."**: delete `~/.mcp-auth/` to force a fresh OAuth flow.
- **API key instead of OAuth**: `mcp-remote` supports `--header` flags. Append `"--header", "Authorization: Bearer ${NAUSIKA_API_KEY}"` to `args` and export `NAUSIKA_API_KEY` in the launching environment.
