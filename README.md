# www.optimizely-demo.com

Static site serving as a directory for Optimizely value presentation and demo sites.

## Structure

```
www/                        → Public root domain
  index.html                → Landing page
  robots.txt                → Disallows all crawlers
  llms.txt                  → Machine-readable site documentation
  sites/index.htm           → SharePoint login check & iframe loader

on-sharepoint/              → Assets deployed to SharePoint
  optimizely-demo-sites.html → Demo showcase (card grid)
  *.jpg / *.png             → Demo screenshots & logo

.well-known/security.txt    → Security contact info (RFC 9116)
```

## How It Works

Pages under `www/` are served as static files from the `www.optimizely-demo.com` domain. The `sites/` subdomain embeds content from SharePoint inside an iframe — this leverages SharePoint authentication so only Optimizely employees can access the demo resources.

Files in `on-sharepoint/` are deployed directly to the SharePoint site and rendered within that iframe.

## Development

No build tools or dependencies. Edit the HTML files directly.
