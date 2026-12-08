# Working on this kit

This repo is public. Never commit keys, `.env` files, client names or client data.

## Rule: every UI skill ships with examples

A UI skill is any skill that gives apps a look (today: `soham-ui`, `obsidian-dashboard`). When you add one, or change
how one looks, the same commit must include:

- `ui-examples/<skill>/demo.gif`: a 10–20 s walkthrough of its main parts, under 2 MB (`ui-examples/record.mjs`
  records one in headless Chrome);
- screenshots: light, dark if it has one, and 390 px phone width;
- a section and a table row in `UI-STYLES.md`, following the existing sections.

Examples use made-up data only. A UI skill without these is not done: don't commit it, and say what is missing.
