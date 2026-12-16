# czwarta.eu

A Polish-language, static website documenting technical projects involving Linux and GNOME, data processing, HTTP dashboards, protocols, integrations, automation, and AI.

## Requirements

- A modern browser with JavaScript enabled.
- Python 3 is needed only to run the optional local preview server.
- No package installation, build step, framework, or server-side runtime is required.
- Google Fonts are requested for Inter and JetBrains Mono; the CSS defines local fallback fonts.

## Local preview

From the repository root, run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Serving the site over HTTP is necessary for the shared Markdown renderer to fetch its content files.

## Site structure

```text
index.html             Home page
ai-tools.html          Automation and AI
architecture.html      System architecture
data-storage.html      Data collection and storage
integration.html       System integrations
libraries.html         Libraries and development tools
linux-gnome.html       Linux, GNOME, and remote access
monitoring.html        Earlier video-monitoring project
oss.html               Open-source NVR/VMS software
panels-http.html       HTTP dashboards and data visualizations
protocols.html         Video-protocol archive
protocols-api.html     Protocols, APIs, and integrations
resources.html         Reference resources
404.html               Not-found page
footer.html            Shared footer fragment
assets/
  app.js               Shared Markdown renderer, navigation, search, and interactions
  style.css            Shared responsive styles
  txt/*.md             Markdown content for the 13 content pages
  screenshots/         16 original images used by the dashboard galleries
CNAME                  Custom domain: czwarta.eu
.nojekyll              Serves the static assets without Jekyll processing
```

Content pages declare their Markdown source with `data-markdown-src`. The shared renderer in `assets/app.js` fetches and renders those files; page-specific interactive components remain in their HTML. The dashboard screenshots are displayed from their original files and can be enlarged in the browser.

## GitHub Pages

The existing repository is configured to publish the `main` branch root using GitHub Pages' legacy publishing source. `CNAME` sets the custom domain to `czwarta.eu`; `.nojekyll` is present. No build configuration is required. Do not change the Pages source or custom domain unless the deployment setup is intentionally being changed.

## Project

The site is independent and non-commercial. Its pages document technical work and its limitations rather than promoting specific vendors or products.
