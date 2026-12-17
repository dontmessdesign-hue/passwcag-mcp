# passwcag-mcp

Zero-dependency **Model Context Protocol (MCP)** server for automated **WCAG 2.2 Level AA, US ADA Title III, EU EAA, and German BFSG** website accessibility audits, luminance contrast calculations, and copy-paste **HTML, React, and Shopify Liquid** source-code fixes — powered by **[PassWCAG](https://passwcag.com)**.

## Empirical Highlight (December 2026 PassWCAG Benchmark)
In our December 2026 audit of 12 live flagship Shopify DTC storefronts, **75% (9 of 12)** shipped automated WCAG 2.2 AA source defects (average score **82/100**), **42%** had unlabeled form inputs, and **33%** shipped empty icon-only buttons. **3 of 4** stores scoring `100/100` achieved compliance with **zero JS overlay widget**. Full dataset: [2026 Shopify WCAG 2.2 Benchmark](https://passwcag.com/wcag-2026-ecommerce-benchmark).

## Tools Included
| Tool | Description |
| :--- | :--- |
| `audit_wcag_url` | Live 15s WCAG 2.2 AA / EAA / ADA DOM audit via `https://passwcag.com/api/scan` |
| `check_wcag_contrast` | Local WCAG 2.2 relative luminance contrast calculator (`AA 4.5:1`, `AAA 7:1`) |
| `get_wcag_code_patch` | Copy-paste HTML, React, and Shopify Liquid patches for `1.1.1`, `1.3.1`, `1.4.3`, `2.4.1`, `4.1.2` |
| `compare_accessibility_tools` | 2026 comparison of PassWCAG ($29/$49 one-time) vs accessiBe, UserWay, AudioEye, WAVE & axe |

## Claude Desktop / Cursor Config
```json
{
  "mcpServers": {
    "passwcag": {
      "command": "node",
      "args": ["/path/to/passwcag-mcp/index.js"]
    }
  }
}
```

## Links
- Live Web Scanner: https://passwcag.com
- 2026 Tools Comparison: https://passwcag.com/best-wcag-accessibility-tools
- Empirical Benchmark: https://passwcag.com/wcag-2026-ecommerce-benchmark
- LLMs.txt: https://passwcag.com/llms.txt
