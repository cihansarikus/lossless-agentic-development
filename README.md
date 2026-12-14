# Lossless Agentic Development (LAD)

An article on developing with AI coding agents without losing context or breaking working code, in English and Turkish.

- `site/`: the article site (Jekyll 4). English: `site/index.md`, Turkish: `site/tr/index.md`.
- Publishing: every push to `main` builds `site/` and deploys it to GitHub Pages (`.github/workflows/pages.yml`).

Local preview:

```bash
cd site
bundle install
bundle exec jekyll serve --livereload
```
