# Keegan Hinton: Portfolio

Personal site for IT Specialist / Linux Systems Administrator roles. It covers my homelab
(segmented network, Proxmox cluster, Prometheus/Grafana monitoring, FreeIPA, Ansible), incident
write-ups, work history and a few development projects.

**Live site:** https://keegan-hinton-portfolio-project.netlify.app/

## Stack

- React 19 + React Router, built with Vite
- Plain CSS, no UI framework
- Hosted on Netlify. Build, SPA routing and security headers are in `portfolio/netlify.toml`
- Contact form uses Netlify Forms (a static copy of the form in `index.html` lets Netlify detect it)

## Run locally

```bash
cd portfolio
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # outputs to portfolio/dist
```

## Editing content

All site copy lives in `portfolio/src/data/content.js`. Components only handle layout.

Public-site rule: never add internal IPs, hostnames, domain/realm names, switch port maps,
usernames or firmware versions.

## Deployment

Netlify site settings: **Base directory** `portfolio`. Pushing to `main` triggers a production deploy,
and other branches can get deploy previews.

## License

MIT. See [LICENSE](LICENSE).
