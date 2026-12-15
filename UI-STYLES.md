# 🎨 UI styles

The kit has ready-made looks for web apps. Look at the examples below, pick one, and name it in your request to
Claude. Claude copies the real files from the skill, so your app looks like the pictures.

| Style | Best for | Stack |
|---|---|---|
| [soham-ui](#soham-ui) | ERPs and back-office tools that people use all day: menus, lists, forms, records | Any: plain HTML, Django, Rails, Laravel, React, Next.js, Vue… |
| [obsidian-dashboard](#obsidian-dashboard) | Dashboards and admin apps with animated numbers and charts | Next.js (App Router) + React |

---

## soham-ui

An ERP look with an emerald skin: a top bar of main functions with fly-out department menus, a Ctrl+K "Go to a
screen" search, a Desktop with KPI tiles and work queues, status pills, a phone tab bar, and light, dark and night
themes.

![soham-ui walkthrough: menus, Go to search, light / dark / night themes](ui-examples/soham-ui/demo.gif)

| Light | Dark | Night |
|---|---|---|
| ![Light](ui-examples/soham-ui/desktop-light.png) | ![Dark](ui-examples/soham-ui/desktop-dark.png) | ![Night](ui-examples/soham-ui/desktop-night.png) |

<img src="ui-examples/soham-ui/phone.png" alt="soham-ui on a phone" width="260">

**Use it:**

```text
Build an inventory app with items, stock and purchase orders, in the soham-ui look.
```

Skill files: [`.claude/skills/soham-ui/`](.claude/skills/soham-ui/) · screen recipes in
[`references/screens.md`](.claude/skills/soham-ui/references/screens.md)

---

## obsidian-dashboard

A dashboard look based on [ObsidianUI](https://www.obsidianui.dev/components): a sidebar that folds to icons, KPI cards with rolling
numbers and sparklines, bar / area / donut / ranking / meter charts, a details panel that slides in from the right,
dark mode and accent colours.

![obsidian-dashboard walkthrough: rolling numbers, orders list, details panel, dark mode](ui-examples/obsidian-dashboard/demo.gif)

| Light | Dark |
|---|---|
| ![Overview](ui-examples/obsidian-dashboard/overview.png) | ![Overview, dark](ui-examples/obsidian-dashboard/overview-dark.png) |

| Details panel | Phone |
|---|---|
| ![Orders with the details panel](ui-examples/obsidian-dashboard/orders-panel.png) | <img src="ui-examples/obsidian-dashboard/phone-overview.png" alt="obsidian-dashboard on a phone" width="260"> |

**Use it:**

```text
Build a sales dashboard with KPI cards, a bar chart, a donut and a list of orders, in the obsidian-dashboard look.
```

Skill files: [`.claude/skills/obsidian-dashboard/`](.claude/skills/obsidian-dashboard/) · every chart with pictures in
[`references/charts.md`](.claude/skills/obsidian-dashboard/references/charts.md)

---

## ➕ Adding a new UI style (required)

A UI skill without examples is not finished. Before you commit a new UI skill (any skill that gives apps a look):

1. **Make a folder** `ui-examples/<skill-name>/`.
2. **Record `demo.gif`**: 10–20 seconds, clicking through the main parts (menus, a list, a panel or dialog, the theme
   switch). Keep it under 2 MB. [`ui-examples/record.mjs`](ui-examples/record.mjs) does this in headless Chrome:
   copy one of its branches and change the URL and the clicks.
3. **Add screenshots**: light, dark (if it has one) and a phone width (390 px).
4. **Add a section to this file** in the same shape as the ones above: what it is, the GIF, the screenshots, one
   prompt to use it, and links to the skill files. Add a row to the table at the top.
5. **Use made-up data only** in the examples. This repo is public: no client names or client data.
