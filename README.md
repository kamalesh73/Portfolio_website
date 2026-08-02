# Portfolio Website

This repository contains a polished static portfolio website for Sunkara Mohan Kamalesh.

## Deployment

To deploy this site to GitHub Pages in the existing repo `Portfolio_website`:

1. Initialize git locally if needed:
   ```bash
   cd /Users/kamalesh/Desktop/Portfolio
   git init
   git add .
   git commit -m "Initial portfolio website"
   git remote add origin https://github.com/kamalesh73/Portfolio_website.git
   git branch -M main
   git push -u origin main
   ```

2. Enable GitHub Pages for the repository:
   - Go to `Settings` > `Pages` on GitHub
   - Set the source to `main` branch and `/ (root)` or allow the workflow to deploy automatically
   - Save settings

3. The site should be available at:
   `https://kamalesh73.github.io/Portfolio_website/`

## Notes

- The portfolio includes links to your live AI Interview Analyzer demo and GitHub repositories for other projects.
- The portfolio is ready for GitHub Pages deployment and includes a GitHub Actions workflow for automatic publishing.
