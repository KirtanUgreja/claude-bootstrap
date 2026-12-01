<div align="center">

# 🚀 claude-bootstrap

**One command to get any project ready for Claude Code.**

Skills, plugins and starter docs: all installed into the project, nothing global.

</div>

---

## ⚡ Quick start

```bash
# 1. Get the kit (one time)
gh repo clone KirtanUgreja/claude-bootstrap ~/claude-bootstrap
~/claude-bootstrap/setup.sh --link

# 2. Start any new project
mkdir my-app && cd my-app
claude-init
```

That's it. Claude Code opens in `my-app` with everything installed, so you can start building.

---

## ✅ Before you start

You need these on your machine:

| Tool | Check | Install |
|---|---|---|
| Claude Code | `claude --version` | [claude.com/claude-code](https://claude.com/claude-code) |
| Git + Python 3 | `git --version && python3 --version` | `xcode-select --install` |
| GitHub CLI, logged in | `gh auth status` | `brew install gh && gh auth login` |
| Access to this repo | `gh repo view KirtanUgreja/claude-bootstrap` | ask Kirtan to add you (it's private) |

> If `claude-init` says *command not found*, add this to your `~/.zshrc` and open a new terminal:
> ```bash
> export PATH="$HOME/.local/bin:$PATH"
> ```

---

## 🧰 Commands

| Command | What it does |
|---|---|
| `claude-init` | Set up the current folder and open Claude |
| `claude-init path/to/folder` | Set up another folder (created if missing) |
| `claude-init --no-start` | Set up only, don't open Claude |
| `claude-init --force` | Overwrite skills / starter files that already exist |
| `claude-init --help` | Show help |

Safe to run again on an existing project: it only adds what's missing.

---

## 📦 What every project gets

### Plugins

| Plugin | Use it for |
|---|---|
| **superpowers** | A proper workflow: brainstorm → plan → build with tests → review |
| **ponytail** | Keeps code minimal: the simplest solution that works |
| **egm** | Developing ideas and reviewing docs with fresh eyes |
| **modern-web-guidance** | Up-to-date web best practices from Google Chrome |

### Skills

| Skill | Use it for |
|---|---|
| **soham-ui** | Our ERP look (emerald skin): build or restyle admin / back-office screens |
| **improve** | Audit a codebase and write plans for what to fix next |
| **archify** / **archify-pr** | Architecture & flow diagrams; visual PR walkthroughs |
| **react-best-practices** | Fast React / Next.js code |
| **composition-patterns** | Clean, reusable React components |
| **react-view-transitions** | Page and element animations |
| **react-native-skills** | React Native / Expo mobile apps |
| **web-design-guidelines** | Check UI for accessibility and UX issues |
| **writing-guidelines** | Check docs and copy for style |
| **deploy-to-vercel** | Deploy and get a live link |
| **vercel-cli-with-tokens** | Vercel CLI with access tokens |
| **vercel-optimize** | Cut Vercel cost, speed up slow pages |

You don't need to call these by name. Just describe what you want and Claude picks the right one.

### Also

- 📁 **`init-things/`**: our starter docs, copied into every project
- 🌱 **`git init`**: if the folder isn't a git repo yet

---

## 🔄 Keep it up to date

```bash
cd ~/claude-bootstrap && git pull
```

New projects get the latest kit automatically. For an existing project, run `claude-init --force` inside it.

---

## 🛠️ Changing the kit (maintainers)

| To… | Do this |
|---|---|
| Add a starter doc | Drop it in `init-things/` |
| Add a skill | Add its folder to `.claude/skills/` |
| Remove a skill | Delete its folder from `.claude/skills/` |
| Add / remove a plugin | Edit `enabledPlugins` and `extraKnownMarketplaces` in `.claude/settings.json` |

Then commit and push so everyone gets it.

---

## 🆘 Troubleshooting

| Problem | Fix |
|---|---|
| `claude-init: command not found` | Run `~/claude-bootstrap/setup.sh --link`, then check your `PATH` (see above) |
| `claude CLI not found` | Install Claude Code first |
| A plugin failed to install | Run the command it prints, e.g. `claude plugin install egm@egm --scope project` |
| Skills don't show up | Restart Claude Code inside the project folder |
| Claude asks to trust the folder / install plugins | Say **yes**: that's the kit's settings loading |
| `Repository not found` when cloning | You're not added yet, or not logged in: run `gh auth login` |
| On Windows | Use WSL (Ubuntu) and run everything inside it |
