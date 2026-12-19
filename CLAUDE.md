# AstrologBoom site

Static site (HTML/CSS/JS) served by GitHub Pages. All texts live in `content.js`.

- News are added with the skill `astrologboom-news` (`.claude/skills/astrologboom-news/SKILL.md`).
  Follow its hard rules: no invented facts, no copied text, no links, no personal predictions.
- Only edit `window.NEWS` in `content.js` for news. Do not change other site texts unless asked.
- Never mention who owns the site. This repository is public: no personal data, no secrets, no client data.
- Check before pushing: `node tools/validate_news.js`.
