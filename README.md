# claude-bootstrap

One command to set up any project folder for Claude Code. Everything is installed project-scoped — nothing global.

## Use

```bash
./setup.sh --link            # once: adds `claude-init` to ~/.local/bin
cd ~/some/new-project
claude-init                  # sets up this folder and launches claude
claude-init path/to/dir      # or point it at a folder (created if missing)
claude-init --no-start       # set up only
claude-init --force          # overwrite skills / init-things files that already exist
```

## What a project gets

- **Skills** (`.claude/skills/`): soham-ui, improve, archify, archify-pr, and Vercel's composition-patterns, deploy-to-vercel, react-best-practices, react-native-skills, react-view-transitions, vercel-cli-with-tokens, vercel-optimize, web-design-guidelines, writing-guidelines
- **Plugins** (project scope, from `.claude/settings.json`): egm, ponytail, superpowers, modern-web-guidance
- **`init-things/`**: whatever you drop in this kit's `init-things/` folder gets copied in
- `git init` if the folder isn't a repo yet

## Add or remove

- Skill: add/remove a folder in `.claude/skills/`
- Plugin: add/remove it in `.claude/settings.json` (`enabledPlugins` + its marketplace in `extraKnownMarketplaces`)
