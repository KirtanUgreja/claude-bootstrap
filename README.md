<div align="center">

# 🚀 claude-bootstrap

**One command (or one prompt) to get any project ready for Claude Code.**

Skills, plugins and starter docs: all installed into the project folder, nothing global.

</div>

---

## 🦴 Super simple steps (caveman mode)

You want Claude to be smart in your project. This kit makes Claude smart. Here is how.

**Mac**

1. Open **Terminal** (press `⌘ + Space`, type `Terminal`, press Enter).
2. Copy this. Paste it in Terminal. Press Enter.
   ```bash
   git clone https://github.com/KirtanUgreja/claude-bootstrap.git ~/claude-bootstrap && ~/claude-bootstrap/setup.sh --link
   ```
3. Go to your project folder. Run `claude-init`.
   ```bash
   cd ~/path/to/your-project
   claude-init
   ```
4. Claude opens. It asks "trust this folder?" and "install plugins?". Say **yes**.
5. Done. Tell Claude what to build.

**Windows**

1. Open your project folder in **Claude Code** (in PowerShell: `cd C:\path\to\your-project`, then `claude`).
2. Copy the prompt in the box below. Paste it into Claude. Press Enter.
3. Claude installs everything. When it says done, close Claude and open it again in the same folder.
4. Done. Tell Claude what to build.

> No terminal skills? Use the prompt on Mac too. It works the same on both.

---

## 📋 The install prompt (Mac or Windows)

Open Claude Code **inside your project folder** (new or old, both fine), then paste this:

```text
Set up this project folder with the Claude kit from https://github.com/KirtanUgreja/claude-bootstrap.

1. Clone that repo into a folder called claude-bootstrap in my home folder. If it is already there, run git pull in it instead.
2. Copy every folder inside its .claude/skills/ into this project's .claude/skills/. Do not overwrite skills that already exist here.
3. Merge "enabledPlugins" and "extraKnownMarketplaces" from its .claude/settings.json into this project's .claude/settings.json. Keep everything that is already in mine.
4. For each marketplace in that file run: claude plugin marketplace add <repo> --scope project
   Then for each plugin run: claude plugin install <plugin> --scope project
5. If its init-things/ folder has files, copy them into this project's init-things/ without overwriting mine.
6. If this folder is not a git repo, run git init.

Then list what you installed, and tell me to restart Claude Code in this folder.
```

After the restart, just ask for things in plain words, for example:

```text
Build a sales dashboard with KPI cards, a bar chart, a donut and a list of orders, in the obsidian-dashboard look.
```

---

## 🏠 Add it to a project you already have

Your old files are safe. The kit only **adds** what is missing; it never deletes or overwrites your code.

**Mac (one command):**

```bash
cd ~/path/to/your-existing-project
claude-init
```

**Windows (or Mac without the command):** open Claude Code in the existing folder and paste [the install prompt](#-the-install-prompt-mac-or-windows).

What it adds to the folder:

| Added | Where | Touches your code? |
|---|---|---|
| Skills | `.claude/skills/<skill>/` | No |
| Plugin settings | merged into `.claude/settings.json` (your entries stay) | No |
| Starter docs | `init-things/` (only files you don't have) | No |
| `git init` | only if the folder isn't a git repo yet | No |

Want the newest version of every skill in an old project? Run `claude-init --force` in it (this **does** replace
kit skills you changed by hand).

---

## ✅ What you need first

| Tool | Check it | Install it (Mac) | Install it (Windows, PowerShell) |
|---|---|---|---|
| Claude Code | `claude --version` | `curl -fsSL https://claude.ai/install.sh \| bash` | `irm https://claude.ai/install.ps1 \| iex` |
| Git | `git --version` | `xcode-select --install` | `winget install Git.Git` |
| Python 3 (Mac command only) | `python3 --version` | comes with `xcode-select --install` | not needed for the prompt |

> If `claude-init` says *command not found* on Mac, add this line to `~/.zshrc`, then open a new Terminal:
> ```bash
> export PATH="$HOME/.local/bin:$PATH"
> ```

---

## 🧰 Commands (Mac / Linux / WSL)

| Command | What it does |
|---|---|
| `claude-init` | Set up the current folder and open Claude |
| `claude-init path/to/folder` | Set up another folder (made if missing) |
| `claude-init --no-start` | Set up only, don't open Claude |
| `claude-init --force` | Overwrite kit skills / starter files that already exist |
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

> 🎨 **UI looks:** see [UI-STYLES.md](UI-STYLES.md) for a GIF and screenshots of each one before you pick.

| Skill | Use it for |
|---|---|
| **obsidian-dashboard** | Dashboards and admin apps in the ObsidianUI look: animated numbers, KPI cards, bar / area / donut / ranking / meter charts, details panel, dark mode. Includes a chart reference with screenshots |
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

You don't need to call these by name. Describe what you want and Claude picks the right one. To force one, say its
name: "use obsidian-dashboard".

### Also

- 📁 **`init-things/`**: starter docs, copied into every project
- 🌱 **`git init`**: if the folder isn't a git repo yet

---

## 🔄 Keep it up to date

```bash
cd ~/claude-bootstrap && git pull
```

New projects get the latest kit automatically. For an existing project, run `claude-init --force` inside it, or paste
the install prompt again.

---

## 🛠️ Changing the kit (maintainers)

| To… | Do this |
|---|---|
| Add a starter doc | Drop it in `init-things/` |
| Add a skill | Add its folder to `.claude/skills/` |
| Add a UI skill (a look) | Same, **plus** a GIF, screenshots and a section in [UI-STYLES.md](UI-STYLES.md#-adding-a-new-ui-style-required). Required: see `CLAUDE.md` |
| Remove a skill | Delete its folder from `.claude/skills/` |
| Add / remove a plugin | Edit `enabledPlugins` and `extraKnownMarketplaces` in `.claude/settings.json` |

Then commit and push so everyone gets it. This repo is **public**: never commit keys, `.env` files, client names or
client data.

---

## 🆘 Troubleshooting

| Problem | Fix |
|---|---|
| `claude-init: command not found` | Run `~/claude-bootstrap/setup.sh --link`, then check your `PATH` (see above) |
| `claude CLI not found` | Install Claude Code first (see "What you need first") |
| A plugin failed to install | Run the command it prints, e.g. `claude plugin install egm@egm --scope project` |
| Skills don't show up | Restart Claude Code inside the project folder |
| Claude asks to trust the folder / install plugins | Say **yes**: that's the kit's settings loading |
| Windows: `setup.sh` won't run | Use the install prompt instead, or run it inside WSL (Ubuntu) |

---

Third-party skills keep their own licences (see each skill folder). `obsidian-dashboard` includes files from
[ObsidianUI](https://github.com/Atharvsinh-codez/ObsidianUI) under the MIT licence (`LICENSE-ObsidianUI`).
