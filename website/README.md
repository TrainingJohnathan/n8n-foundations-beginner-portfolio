# Ama Mensah n8n Automation Portfolio

This static site presents a fictional beginner automation builder's work samples for potential clients or hiring managers. It is designed to feel like a real portfolio: clear capabilities, tested workflows, real screenshots, and honest limitations.

## How it updates

1. Add a new project metadata file to `content/projects/`.
2. Put screenshots and workflow downloads under `assets/projects/<project-id>/`.
3. Run `npm run build`.
4. Commit the changes.

The site renders work-sample cards and detail views from `data/projects.json`.

## Free deployment targets

- GitHub Pages: serve this folder as a static site.
- Cloudflare Pages: connect the GitHub repository, use `npm run build`, publish from `website`.
- Netlify: connect the GitHub repository, use `npm run build`, publish from `website`.

## Internal teaching point

The public-facing copy should read like a student portfolio, not a course sales page. The behind-the-scenes structure still demonstrates automation: project artifacts become data, data becomes a portfolio, and Git-based hosting can rebuild the public site automatically.
