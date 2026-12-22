# JJMU Advisory Group Website (Astro + Tailwind CSS for Cloudflare Pages)

Static Astro 5 site built from the JJMU Editorial Production design system for `https://jjmugroup.com`.

## Included Routes & Features
- `/` (`src/pages/index.astro`): Hero, Practice Pillars, Interactive Perspectives Feed, Engagement Models, and Leadership block.
- `/perspectives` (`src/pages/perspectives/index.astro`): Flagship 9-part Voice Agent Series banner with expandable reading-order roadmap, topic filters, published essays grid, and companion repositories strip.
- `/perspectives/enterprise-ai-agent-control-plane`: Canonical essay ("Everyone Spent 2026 Shipping AI Agents. December Proved Nobody Built the Control Plane.") with SEO `<title>` tag (`AI Agent Control Plane: Stop Shared Service Account Leaks`), jump-to-artifacts anchor bar, downloadable CSV and OPA Rego v1 artifacts, full 16-row rollout table, 8-row RACI matrix, syntax-highlighted Rego code block, verified primary sources, and template-level advisory CTA.
- `/perspectives/voice-agents`: Pillar Hub page with expanded 9-part roadmap and nine-question diagnostic self-check.
- `/artifacts`: Open-Source Artifacts hub wired to `https://github.com/asimasiddiqui` with direct downloads for the Control Plane kit.
- `/llms.txt` & `/perspectives/rss.xml`: Live static machine-readable endpoints plus interactive preview/copy modal from the footer.
- Direct inquiry `Start a conversation` modal with copyable email and topic-based `mailto:` pre-fill.

## Local Setup & Replacement for `/Users/asim/JJMU/Website`

```bash
# 1. Back up your current site first
cp -R /Users/asim/JJMU/Website /Users/asim/JJMU/Website-backup-$(date +%Y%m%d)

# 2. Remove old site files while keeping .git intact (if using Git)
find /Users/asim/JJMU/Website -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +

# 3. Unzip this package directly into /Users/asim/JJMU/Website
unzip jjmugroup-astro-site.zip -d /Users/asim/JJMU/Website

# 4. Install dependencies and verify build locally
cd /Users/asim/JJMU/Website
npm install
npm run build
npm run preview
```

## Cloudflare Pages Settings
- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `NODE_VERSION = 20`
