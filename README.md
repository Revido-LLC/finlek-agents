# FinLek for AI assistants

[FinLek](https://finlek.com) compares published prices in Albania: home loans, savings, dentists, phone and internet, and
insurance. Every price has its company, its source and the date it was checked. This repository has what an assistant
needs to look them up. No account and no key.

## Connect the MCP server

The address is `https://finlek.com/mcp` (Streamable HTTP, no sign-in). In Claude Code:

```bash
claude mcp add --transport http finlek https://finlek.com/mcp
```

Other apps: [finlek.com/developers/mcp](https://finlek.com/developers/mcp).

## Install the skills

This repository is also an [Agent Plugin](https://agent-plugins.org): `plugin.json` bundles the skills and the MCP server.
To install only the skills:

```bash
npx skills add Revido-LLC/finlek-agents
```

| Skill | Use it for |
| --- | --- |
| [finlek](skills/finlek/SKILL.md) | What something costs in Albania, which offer is cheapest, and where the price comes from |
| [finlek-dental-abroad](skills/finlek-dental-abroad/SKILL.md) | Planning dental treatment in Albania from abroad |
| [finlek-home-loan](skills/finlek-home-loan/SKILL.md) | Comparing home loans by what is really paid |
| [finlek-savings](skills/finlek-savings/SKILL.md) | What a term deposit earns at each bank |
| [finlek-internet-mobile](skills/finlek-internet-mobile/SKILL.md) | Mobile plans and home internet |
| [finlek-insurance](skills/finlek-insurance/SKILL.md) | Car, motorbike, van and travel insurance prices |
| [finlek-moving-to-albania](skills/finlek-moving-to-albania/SKILL.md) | Everyday money questions when moving to Albania |
| [finlek-developer](skills/finlek-developer/SKILL.md) | Building with the API, the npm package or the MCP server |

## Use the terminal or JavaScript

```bash
npx @revido/finlek dental implant --city tirane
npx @revido/finlek offers mortgage --currency EUR
```

The npm package [@revido/finlek](https://www.npmjs.com/package/@revido/finlek) is also a small JavaScript client. Its code and
documentation are in [cli](cli).

## Use the API

```bash
curl "https://finlek.com/api/v1/dental-prices?treatment=implant&city=tirane&lang=en"
```

Documentation: [finlek.com/developers](https://finlek.com/developers). Description for machines:
[openapi.json](https://finlek.com/openapi.json).

## Good to know

- Prices are what companies publish. They are not offers from FinLek, and not financial or medical advice.
- Results are ordered by price only. Nobody can pay for a place. [How prices are checked](https://finlek.com/methodology).
- Rules for assistants are in [AGENTS.md](AGENTS.md).

FinLek is run by Revido LLC. The code here has the MIT licence. Questions: [info@finlek.com](mailto:info@finlek.com).
