# www.optimizely-demo.com

## Project Overview

A static site serving as a directory for Optimizely value presentation / demo sites. No build tools or backend — pure HTML/CSS/JS deployed as static files.

### Architecture

- **`www/`** — Public-facing root domain (`www.optimizely-demo.com`)
  - `index.html` — Landing page explaining the domain's purpose with structured data (JSON-LD)
  - `llms.txt` — Machine-readable documentation about the demo sites
  - `robots.txt` — Disallows all crawlers
  - `sites/index.htm` — SharePoint login check + iframe loader for `sites.optimizely-demo.com`
- **`on-sharepoint/`** — Assets and HTML deployed to SharePoint (`episerver99.sharepoint.com`)
  - `optimizely-demo-sites.html` — Value demo showcase with responsive card grid (Financial Services, Healthcare, Fashion Retail)
  - Image assets (`finserv.jpg`, `healthcare.jpg`, `retail.jpg`, `OptimizelyLogo.png`)
- **`.well-known/`** — RFC 9116 `security.txt`

### Key Details

- All CSS is inline (within `<style>` tags)
- SharePoint iframe embedding provides automatic Optimizely employee authentication
- Brand color: `#0057FF` (Optimizely blue)
- Responsive breakpoint at 768px
- No external JS dependencies

## Change Log

<!-- Add entries in reverse chronological order -->

### 2026-02-09
- Created `claude.md` project documentation
