<div align="center">

# content-creation

**Turn any article, docs page, repository or notes into scroll-stopping visuals, grounded in the source.**

Ranked GIF diagrams · chart carousels · narrated Reels with designed covers · verified walkthrough videos · LinkedIn posts

[![CI](https://github.com/sarveshtalele/content-creation/actions/workflows/ci.yml/badge.svg)](https://github.com/sarveshtalele/content-creation/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/sarveshtalele/content-creation?color=D97757&label=release)](https://github.com/sarveshtalele/content-creation/releases/latest)
![Platforms](https://img.shields.io/badge/platforms-macOS%20%7C%20Windows%20%7C%20Linux-141413)
![Python](https://img.shields.io/badge/python-3.11%20%7C%203.12%20%7C%203.13-3776AB?logo=python&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=nodedotjs&logoColor=white)
![Agents](https://img.shields.io/badge/agents-Claude%20Code%20%7C%20Codex%20%7C%20Antigravity-141413)
![License](https://img.shields.io/badge/license-MIT-788C5D)

<img src="docs/img/demo.gif" alt="An animated funnel GIF made by content-creation" width="300">&nbsp;&nbsp;<img src="docs/img/arch/rag-architecture.gif" alt="An animated architecture diagram made by content-creation: only the request flow moves" width="300">

<a href="docs/media/design-studio-tour.mp4"><img src="docs/img/studio-tour.gif" alt="The Design Studio gallery: every design with motion on hover, ranked for your content" width="720"></a>

**[▶ Watch the Design Studio tour (56 s)](docs/media/design-studio-tour.mp4)** · **[▶ Watch the 50-second demo](docs/media/content-creation-demo.mp4)** (a Reel, a verified walkthrough video and a GIF)

</div>

---

## Contents

1. [What it makes](#what-it-makes) · [Gallery](#gallery): [architecture diagrams](#architecture-diagrams) · [charts](#charts) · [thumbnails and the newsletter banner](#thumbnails-and-blog-covers) · [Reel covers and walkthroughs](#reel-covers-and-walkthrough-videos)
2. [How it works](#how-it-works) · [approval gates](#approval-gates-you-approve-the-plan-and-the-result) · [official logos](#official-logos) · [plugin architecture](#plugin-architecture)
3. [Requirements](#requirements)
4. [Quick start](#quick-start) (macOS and Windows)
5. [Install](#install): [Claude Code](#claude-code-step-by-step) · [Codex](#codex-step-by-step) · [Antigravity](#antigravity-step-by-step)
6. [Use it](#use-it): [slash commands](#slash-commands) · [architecture diagram or video from any article](#architecture-diagram-or-video-from-any-article) · [Design Studio web app](#design-studio-web-app) · [command line](#command-line)
7. [Update, reinstall, clean, uninstall](#update-reinstall-clean-uninstall)
8. [Quality: checks, evaluations and end-to-end tests](#quality-checks-evaluations-and-end-to-end-tests)
9. [Project structure](#project-structure)
10. [Privacy and security](#privacy-and-security)
11. [Troubleshooting](#troubleshooting)
12. [Documentation](#documentation) · [Contributing](#contributing) · [License](#license)

---

## What it makes

| Media | Output | Highlights |
|---|---|---|
| **GIF** | 1080x1350 looping GIF (under 5 MB) + the same loop as an MP4 video + still PNG | 16 templates (funnel, pipeline, orbit, exploded layers, skyline, conveyor, card grid… and an **animated chart** template for any of the 21 charts), **ranked for your content**; you choose. The complete diagram is on screen from the first frame; only the flow moves (dots on connectors, pulses, belts), in a seamless loop |
| **Carousel** | PDF + one PNG per slide + first-comment text | 5 cover layouts and over 30 slide types, including **21 chart slides**: lollipop, dumbbell, slope, bullet, radar, sankey, alluvial, network, arc, flowchart, donut, waffle, treemap, sunburst, mind map, decision tree, timeline, Gantt, waterfall, line/area, heatmap |
| **Reel** | 1080x1920 MP4 with offline narration and subtitles | Claude light theme by default, kinetic word-by-word hook, masked scene reveals, camera push, animated counters, particles on connectors |
| **Architecture diagram** | GIF and MP4 video (flowing connectors and icons that come alive step by step), PNG and carousel slide | One diagram for a whole post in six styles: Excalidraw-like **sketch**, **cloud** reference architecture, **swimlane** flowchart, **sequence** diagram, numbered **stage panels**, **agent loop**; with **official logos** (AWS, Google Cloud, Azure, Claude, GitHub, Slack, Kubernetes and 200 more) for every technology the source names |
| **Thumbnail / blog cover** | PNG per size and layout | YouTube 1280×720, Open Graph 1200×630, LinkedIn newsletter 1920×1080, dev.to 1000×420, Hashnode 1600×840; six layouts, each with your photo, name and tagline (face, number, diagram, versus, editorial, and the **newsletter banner** with your cut-out photo) following current thumbnail research |
| **Reel cover** | 1080x1920 PNG per layout + poster JPG | Designed (not a video frame): hero, question, number, split, face; safe for the profile-grid crop and the Reels buttons |
| **Walkthrough video** | 1080x1920 MP4 + E2E report | A real guide run in a browser by **Playwright**: every step is performed, checked (expected vs actual) and shown with a cursor, a highlight and a Verified/Failed badge |
| **Post** | LinkedIn post text | Hook, short points with their sources, your exact closing CTA |

Every frame and slide carries **your brand CTA** (photo, name, tagline) at the bottom. Every word and every number comes from the source: the validator refuses text it cannot find there and data charts refuse invented figures.

## Gallery

Every image below was made by content-creation from a fixture source, and every one is rebuilt and checked by the end-to-end suite. The full set (66 designs with IDs) is in the [design catalogue](skills/content-creation/studio/catalog.html) and the Design Studio gallery.

### Architecture diagrams

One diagram for a whole post or blog, in six styles. As a GIF the complete diagram is on screen from the first frame and only the flow moves: dots run along every connector and the icons come alive step by step. The same diagram is also a PNG and a carousel slide. Any icon can be an [official logo](#official-logos) of a technology the source names.

| Sketch (Excalidraw-like) | Cloud reference architecture | Swimlane flowchart |
|:---:|:---:|:---:|
| <img src="docs/img/arch/sketch.jpg" alt="Sketch-style architecture diagram: how an agent uses its tools" width="250"> | <img src="docs/img/arch/cloud.jpg" alt="Cloud architecture diagram with official AWS logos: how a RAG app on AWS answers a question" width="250"> | <img src="docs/img/arch/flow.jpg" alt="Swimlane flowchart with the GitHub Actions logo: how a pull request gets merged" width="250"> |
| `arch-sketch` | `arch-cloud` | `arch-flow` |
| **Sequence diagram** | **Stage panels** | **Agent loop** |
| <img src="docs/img/arch/sequence.jpg" alt="Sequence diagram: signing in with OAuth" width="250"> | <img src="docs/img/arch/panels.jpg" alt="Stage panels with official logos: from idea to production with Claude Code" width="250"> | <img src="docs/img/arch/loop.jpg" alt="Agent loop: numbered steps, a loop that repeats, and side panels for memory and human review" width="250"> |
| `arch-sequence` | `arch-panels` (GIF: `arch/panels`) | `arch-loop` (GIF: `arch/loop`) |

### Charts

21 chart slides (and an animated chart GIF for any of them). Data charts only take numbers that are in your source.

| Sankey | Slope | Sunburst | Mind map |
|:---:|:---:|:---:|:---:|
| <img src="docs/img/gallery/chart-sankey.jpg" alt="Sankey chart" width="200"> | <img src="docs/img/gallery/chart-slope.jpg" alt="Slope chart" width="200"> | <img src="docs/img/gallery/chart-sunburst.jpg" alt="Sunburst chart" width="200"> | <img src="docs/img/gallery/chart-mindmap.jpg" alt="Mind map" width="200"> |

### Thumbnails and blog covers

Six layouts at YouTube, Open Graph, LinkedIn newsletter, dev.to and Hashnode sizes, each with your photo, name and tagline.

**LinkedIn newsletter banner** (`--layouts banner`): a logo row, a two-part title with a highlighted pill, a subtitle bar, a four-item checklist, a laptop screen with three checked steps, up to two round badges, your cut-out photo and your CTA. Set your photo once with `studio.py brand --photo FILE` (on macOS it is cut out automatically, offline).

<img src="docs/img/gallery/thumb-banner.jpg" alt="LinkedIn newsletter banner: highlighted title, checklist, laptop with steps, badges, the author's cut-out photo and CTA" width="770">


| Face | Versus |
|:---:|:---:|
| <img src="docs/img/gallery/thumb-face.jpg" alt="Face thumbnail" width="380"> | <img src="docs/img/gallery/thumb-versus.jpg" alt="Versus thumbnail" width="380"> |
| **Diagram** | **Number** |
| <img src="docs/img/gallery/thumb-diagram.jpg" alt="Diagram thumbnail" width="380"> | <img src="docs/img/gallery/thumb-number.jpg" alt="Number thumbnail" width="380"> |

### Reel covers and walkthrough videos

| Number cover | Hero cover | Face cover | Walkthrough video |
|:---:|:---:|:---:|:---:|
| <img src="docs/img/gallery/reelcover-number.jpg" alt="Number Reel cover" width="160"> | <img src="docs/img/gallery/reelcover-hero.jpg" alt="Hero Reel cover" width="160"> | <img src="docs/img/gallery/reelcover-face.jpg" alt="Face Reel cover" width="160"> | <img src="docs/img/gallery/walkthrough.jpg" alt="Walkthrough video poster" width="160"> |

## How it works

<img src="docs/img/how-it-works.gif" alt="How content-creation works, drawn by content-creation as an agent-loop diagram: source, ingest and rank, plan with you, then a build loop of build, collect results, review and fix, with human review, memory, guardrails and delivery on the side" width="540">

*This diagram was made by the plugin itself, with the new `loop` style ([fixture](skills/content-creation/fixtures/loop.story.json)).*

```mermaid
flowchart LR
  A[Source: URL, file, repo, text] --> B[ingest<br/>clean text + chunks]
  B --> C[decision matrix<br/>content shapes]
  C --> D{You choose<br/>template, charts,<br/>hooks, motion}
  D --> P[plan.md<br/>brainstormed with you]
  P --> Q{{you type<br/>approve plan XXXX}}
  Q --> E[story.json<br/>written by your agent]
  E --> F[check<br/>grounding, limits, numbers, logos]
  F --> G[render<br/>headless Chromium]
  G --> H[review gates<br/>layout, legibility, speech]
  H --> R{{you type<br/>approve final XXXX}}
  R --> I[final/ files]
```

1. **Ingest** reads the source once and splits it into cited chunks.
2. **The decision matrix** (`data/matrix.json`) scores 19 content shapes, such as narrowing numbers, agent loops, A versus B, hierarchy or trends. It then ranks the GIF templates, carousel charts, Reel motion, hook families, the opening visual and the carousel structure that fit those shapes ([docs/DESIGN_MATRIX.md](docs/DESIGN_MATRIX.md)).
3. **You choose.** The agent shows the ranked options and the [design catalogue](skills/content-creation/studio/catalog.html), a page with every design, its ID and a real sample. It asks which design IDs to use and does not build until you answer.
4. **The agent writes one compact `story.json`** from the source. That is the only step that uses the model. Everything else is deterministic code.
5. **Check, render, review.** Text grounding, length limits and number grounding run first. The engine then renders in headless Chromium. Finally, the review gates check layout (overflow, overlap, empty cards), reading time, file size and speech-to-text.

### Approval gates: you approve the plan and the result

The agent brainstorms with you, writes a plan, and builds nothing until you approve it:

1. `studio.py plan DIR` writes `plan.md` with the questions to ask you (audience, design, logos and icons, must-haves).
2. The agent fills in the answers, then `studio.py gate DIR` stamps the plan with a 4-character code and shows it to you.
3. You type **`approve plan 7f3a`** (your code). Only that unlocks `build`, `thumbs` and `cover`.
4. After the review, you look at the result and type **`approve final 9c1e`**. Only that unlocks `finalize`.

The approval is recorded by a hook that reads **your own message**, never by the agent. The code is the start of the plan's hash, so if the plan changes after you approve it the build is blocked again until you approve the new code. The same hook denies any tool call that tries to read or write the approval records. Clicking build in the Design Studio or the editor counts as your approval for that job.

| Harness | Records your approval | Blocks tampering | Installed in |
|---|---|---|---|
| Claude Code | `UserPromptSubmit` | `PreToolUse` (Bash, Write, Edit) | `~/.claude/settings.json`, or `hooks/hooks.json` in the plugin |
| Codex | `UserPromptSubmit` | `PreToolUse` (Bash, apply_patch) | `~/.codex/hooks.json` (trust it once in `/hooks`) |
| Antigravity | `PreInvocation` (your last message) | `PreToolUse` (run_command) | `~/.gemini/config/hooks.json` |

`python install.py install` registers the hooks and `uninstall` removes only them; your other hooks and settings are kept. Limit: if every hook is turned off, `studio.py` still refuses to build without an approval record, but it cannot tell who wrote that record.

### Official logos

Any icon can be an official logo: `"icon": "logo:aws-s3"`. 204 logos ship with the plugin (a CC0 subset of the Iconify `logos` set: AWS services, Google Cloud, Azure, Claude, Claude Code, OpenAI, Gemini, GitHub, GitLab, Slack, MCP, Docker, Kubernetes, Terraform, Postgres, Grafana, Datadog and more).

- `studio.py logos QUERY` searches them; `studio.py logos --add NAME` fetches any other logo of the set.
- `studio.py logos --import DIR` imports an official icon pack you downloaded yourself, such as the AWS Architecture Icons; imported icons win.
- **Accuracy rule:** `check` refuses a logo the source never names (`logo:github` needs "GitHub" in the source). Everything else gets a line icon. Logos are drawn unchanged, on a white tile, and remain trademarks of their owners.

### Plugin architecture

```mermaid
flowchart TB
  subgraph Agents["Your agent"]
    CC[Claude Code]
    CX[Codex]
    AG[Antigravity]
  end
  subgraph Plugin["content-creation plugin"]
    CMD["/content-creation commands<br/>commands/*.md"] --> SK["SKILL.md<br/>workflow and rules"]
    SK --> PY["scripts/studio.py<br/>ingest · pick · check · build · review"]
    PY --> MX["data/matrix.json<br/>decision matrix"]
    PY --> EN["engine/*.js<br/>GIF · carousel · charts · arch · thumbs · Reel · walkthrough"]
    EN --> CH["headless Chromium<br/>and Playwright"]
    APP["Design Studio web app<br/>studio/ · 127.0.0.1 only"] --> PY
    HK["gate_hook.py<br/>records your approval,<br/>blocks tampering"] --> GT[".gates/<br/>plan · final"]
    GT --> PY
    LG["data/logos.json<br/>official logos"] --> EN
  end
  CC & CX & AG --> CMD
  CC & CX & AG -. hooks .-> HK
  CH --> OUT["outputs/slug/<br/>GIF · PNG · PDF · MP4 · post"]
  BR[(your brand<br/>photo · name · tagline)] --> EN
```

The agent only writes `story.json`; everything else runs locally as deterministic code. Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Requirements

| | Version | macOS | Windows |
|---|---|---|---|
| Python | 3.11 – 3.13 | `brew install python@3.12` | `winget install Python.Python.3.12` |
| Node.js | 20 or newer (with npm) | `brew install node` | `winget install OpenJS.NodeJS.LTS` |
| git | any | `xcode-select --install` | `winget install Git.Git` (also provides `sh` for Reels) |
| ffmpeg | 7 or newer | downloaded by setup | downloaded by setup |
| Disk | about 600 MB | browser, voice model (350 MB) and runtime in `~/.cache/content-creation` | same, in `%USERPROFILE%\.cache\content-creation` |

Linux works like macOS: install Python, Node.js and git with your package manager. Optional on macOS: the Xcode command line tools (`xcode-select --install`) let `studio.py brand --photo` cut your photo out for the newsletter banner.

## Quick start

Four steps, about 5 minutes (most of it is the one-time download in step 3).

<table>
<tr><th>macOS / Linux (Terminal)</th><th>Windows (PowerShell)</th></tr>
<tr><td>

```bash
# 1. get the plugin
git clone https://github.com/sarveshtalele/content-creation.git content-creation
cd content-creation

# 2. install it for your agents
python3 install.py install

# 3. one-time setup + health check
python3 skills/content-creation/scripts/setup.py
python3 skills/content-creation/scripts/studio.py doctor

# 4. your brand (shown on every output)
python3 skills/content-creation/scripts/studio.py brand \
  --name "Your Name" --tagline "What you post about" \
  --avatar ~/Pictures/me.png
```

</td><td>

```powershell
# 1. get the plugin
git clone https://github.com/sarveshtalele/content-creation.git content-creation
cd content-creation

# 2. install it for your agents
py -3 install.py install

# 3. one-time setup + health check
py -3 skills\content-creation\scripts\setup.py
py -3 skills\content-creation\scripts\studio.py doctor

# 4. your brand (shown on every output)
py -3 skills\content-creation\scripts\studio.py brand `
  --name "Your Name" --tagline "What you post about" `
  --avatar "$HOME\Pictures\me.png"
```

</td></tr>
</table>

`doctor` prints `READY`, or exactly what is missing. Then open your agent and type `/content-creation <a link or some text>`.

No git? Download `content-creation-plugin-<version>.zip` and `SHA256SUMS.txt` from the [latest release](https://github.com/sarveshtalele/content-creation/releases/latest), check it (`shasum -a 256 -c SHA256SUMS.txt --ignore-missing`), unzip it, open a terminal in that folder and continue from step 2.

**Upgrading from explainer-studio 3.x?** `git pull` and `python3 install.py install`. The installer moves your brand, photo and library to `~/.cache/content-creation`, removes the old `explainer-studio` copies and commands, and replaces the old hooks. Commands are now `/content-creation…`. Full name map: [docs/MIGRATION.md](docs/MIGRATION.md).

## Install

One Python command installs the skill, the slash commands and the [approval hooks](docs/APPROVAL_GATES.md) into each agent's own folders (every path: [docs/INSTALL.md](docs/INSTALL.md)):

| Agent | macOS / Linux | Windows |
|---|---|---|
| All three | `python3 install.py install` | `py -3 install.py install` |
| Claude Code only | `python3 install.py install --for claude` | `py -3 install.py install --for claude` |
| Codex only | `python3 install.py install --for codex` | `py -3 install.py install --for codex` |
| Antigravity only | `python3 install.py install --for antigravity` | `py -3 install.py install --for antigravity` |
| Several | `python3 install.py install --for codex,antigravity` | `py -3 install.py install --for codex,antigravity` |

The installer records what it installed, so `update`, `reinstall` and `uninstall` know where to look. `install.py status` shows what is installed and where.

### Claude Code, step by step

1. **Install.** Pick one of the two options.
   - **Plugin (recommended, updates through the marketplace):**
     ```bash
     claude plugin marketplace add sarveshtalele/content-creation     # or a local clone: /path/to/content-creation
     claude plugin install content-creation@content-creation-marketplace
     ```
   - **Copy:** `python3 install.py install --for claude` (Windows: `py -3 install.py install --for claude`). It writes the skill to `~/.claude/skills/content-creation` and the commands to `~/.claude/commands/content-creation*.md`.

   Use one option, not both.
2. **Restart Claude Code**, or start a new session. The plugin brings its approval hooks (`hooks/hooks.json`); the copy route writes them to `~/.claude/settings.json`.
3. **Check.** Type `/content-creation-setup`. The agent runs `doctor` and fixes anything missing.
4. **Use.** Type `/content-creation https://example.com/article carousel`. The agent shows the ranked designs and the catalogue, waits for your choice, then builds.

### Codex, step by step

1. **Install:**
   ```bash
   python3 install.py install --for codex          # Windows: py -3 install.py install --for codex
   ```
   - Skill: `~/.agents/skills/content-creation` (Windows: `%USERPROFILE%\.agents\skills\content-creation`)
   - Commands, as Codex custom prompts: `~/.codex/prompts/content-creation*.md`
2. **Optional workspace copy:** a project-level copy in `<project>/.agents/skills` so the whole team gets the skill:
   ```bash
   python3 install.py install --for codex --project ~/work/my-app
   ```
3. **Restart Codex** (CLI or IDE extension) so it reloads skills and prompts, then type `/hooks` and **trust the two content-creation hooks** (Codex skips new hooks until you trust them; without them your approvals are not recorded).
4. **Check.** In Codex, type `/` and choose `content-creation-setup` (newer versions list custom prompts as `/prompts:content-creation-setup`).
5. **Use.** Run `/content-creation` (or `/prompts:content-creation`) followed by a link or some text, then the media you want. You can also just ask: *"Use content-creation to make a GIF from this article"*.

### Antigravity, step by step

1. **Install:**
   ```bash
   python3 install.py install --for antigravity    # Windows: py -3 install.py install --for antigravity
   ```
   - Skill: `~/.gemini/config/skills/content-creation`
   - Commands, as global workflows: `~/.gemini/antigravity/global_workflows/content-creation*.md`
2. **Optional workspace copy:** a copy in `<project>/.agents/skills` that Antigravity reads for that workspace:
   ```bash
   python3 install.py install --for antigravity --project ~/work/my-app
   ```
3. **Restart Antigravity** (or reload the window) so it picks up the skill, the workflows and the approval hooks in `~/.gemini/config/hooks.json`.
4. **Check.** In the agent panel, type `/content-creation-setup` (workflows appear in the `/` menu).
5. **Use.** Type `/content-creation` followed by a link or some text, then the media you want. You can also ask in plain words: *"Use content-creation to make a carousel from this page"*.

### ChatGPT (skill only)

Run `python3 install.py zip` (Windows: `py -3 install.py zip`), then upload `dist/content-creation-skill-<version>.zip` (also attached to every [release](https://github.com/sarveshtalele/content-creation/releases)) under **Skills > Create > Upload**. In ChatGPT's sandbox, run `python3 scripts/setup.py light`. That mode covers GIFs and carousels; Reels need a local agent.

## Use it

### Slash commands

| Command | What it does |
|---|---|
| `/content-creation <url or text> [gif\|carousel\|reel\|cover\|post]` | Ingests the source, shows ranked options, asks you to choose, then builds and reviews |
| `/content-creation-walkthrough <site and steps>` | Writes `steps.json`, asks for your OK, runs and verifies the guide, then renders the walkthrough Reel |
| `/content-creation-studio` | Opens the Design Studio web app in the background |
| `/content-creation-setup` | Runs setup and the health check |
| `/content-creation-update` | Pulls the latest version and reinstalls for the same agents |
| `/content-creation-clean` | Removes render folders and caches |
| `/content-creation-uninstall` | Shows what will be removed, asks, then removes it |

These are the same commands in Claude Code (`/`), Codex prompts and Antigravity workflows.

### Architecture diagram or video from any article

Ask your agent with the article, docs page, repository or your own notes, and name the media:

```text
/content-creation https://example.com/how-our-rag-app-works  architecture diagram
```

1. The agent reads the source and shows the ranked designs. Pick a style by its ID: `arch-sketch`, `arch-cloud`, `arch-flow`, `arch-sequence`, `arch-panels` or `arch-loop`. As a GIF, the template is `arch`.
2. It writes the plan (style, outline, the logo or icon for each block) and waits for you to type `approve plan XXXX`.
3. It writes the diagram from the source: zones, components and the connections between them, with official logos for the technologies the source names. Every label must appear in the source.
4. You get three files in `outputs/<slug>/`:
   - `<slug>-linkedin.gif`: the looping GIF
   - `<slug>-linkedin.mp4`: the same loop as an 18-second video, to post as native video
   - `<slug>-linkedin.png`: the complete diagram as one image
5. For a narrated video that explains the system step by step, ask for a **Reel** too. For a slide, ask for a carousel with an `arch` slide.

In the Design Studio, the Architecture tab of the gallery shows the six styles, as slides and as GIFs. Open one to edit and render a slide, or to prepare the request for your agent.

### Design catalogue

```bash
python3 skills/content-creation/scripts/studio.py catalog   # regenerates studio/catalog.html and prints its path
```

The catalogue shows every GIF template, carousel cover and slide (including the 21 charts), Reel cover layout, Reel look and motion, and walkthrough option, each with the ID you give your agent. The Design Studio also serves it at `/catalog`.

### Design Studio web app

Create media by chatting with your agent. Use the web app to see where every project stands, check designs against your source, edit content and re-render.

<img src="docs/img/studio-dashboard.jpg" alt="The Design Studio dashboard: counts, projects with their approval tracker, start something new, recent outputs" width="760">


```bash
python3 skills/content-creation/scripts/studio.py studio    # prints a private 127.0.0.1 link
```

| Workspace | What you do there |
|---|---|
| **Dashboard** (home) | What waits for your approval, with the exact line to type in your agent; every project's six-step tracker (Plan, Approve plan, Build, Review, Approve final, Delivered); start from a source; recent outputs. Read-only: it never approves anything |
| **Gallery** | Every design, grouped by what it explains, in tabs (All, GIF, Architecture, Carousel, Reel, Thumbnails and banners, Walkthrough), with search, best fit for your source, official logos and animated filters, and motion on hover. Cards in a row share one height; open one to copy its ID, render it here or prepare a request for your agent |
| **GIF** | Pick from all 16 templates, ranked with a fit bar and a reason. Choose a hook, then hand the request to your agent |
| **Carousel** | Pick a cover and up to five chart slides (ranked) and edit the content. Builds the PDF and PNGs directly |
| **Reel** | Pick a spoken hook, an opening visual, a format and a look. The matrix shows the motion it chose |
| **Reel cover** | Write a hook and render every layout directly |
| **Walkthrough video** | Build the steps in a form, then run, verify and render. Live progress, the video and the E2E report appear on the page |
| **Post** | Pick a hook and an optional image design |
| **Projects** | Every real project with its workflow stage, then every output with previews and downloads. Temporary test and sample runs are not listed |
| **Brand and CTA** | Name, follow word, tagline and the post's closing lines, with a live preview of the CTA pill |

The app is local only: it listens on 127.0.0.1, uses a random token for each session and refuses requests from other hosts. Every page is checked at desktop, tablet and phone widths by a Playwright layout audit (`tests/e2e/ui_audit.mjs`): no text under 12 px, nothing cut off or spilling, even gallery rows, no sideways scrolling.

### Command line

```bash
S=skills/content-creation/scripts
python3 $S/studio.py ingest https://example.com/article --out work
python3 $S/studio.py pick work                       # ranked GIF templates, carousel charts, Reel motion, hooks
python3 $S/studio.py pick work --template funnel     # limits + skeleton for your choice
python3 $S/studio.py hooks work --kind line|carousel|visual|format|structure
# write work/story.json, then:
python3 $S/studio.py check work
python3 $S/studio.py build work --artifacts gif,carousel,reel,post --background
python3 $S/studio.py review work && python3 $S/studio.py finalize work
python3 $S/studio.py cover work --layout hero        # Reel covers without rebuilding the Reel
python3 $S/studio.py walkthrough demo --steps steps.json --device mobile
python3 $S/studio.py thumbs work --sizes youtube,og --text "3 to 6 words"   # thumbnails and blog covers
```

A minimal `steps.json` for a walkthrough:

```json
{"title": "Add your first task", "sub": "Checked in a real browser",
 "steps": [
  {"say": "Open the app", "action": "goto", "url": "https://app.example.com", "expect": {"text": "No tasks yet"}},
  {"say": "Tap New task", "action": "click", "target": "#new", "expect": {"visible": "#title"}},
  {"say": "Type the task", "action": "fill", "target": "#title", "value": "Write release notes"},
  {"say": "Save it", "action": "click", "target": "Add task", "expect": {"text": "Write release notes"}}
 ]}
```

## Update, reinstall, clean, uninstall

| Command | Effect |
|---|---|
| `python3 install.py update` | `git pull --ff-only`, then reinstalls for the same agents. Stops if you have local changes |
| `python3 install.py reinstall` | Removes and installs again for the recorded agents and projects |
| `python3 install.py clean [--jobs] [--dry-run]` | Removes render folders (`.film-*`), caches and `__pycache__`. `--jobs` also removes Design Studio jobs older than 30 days |
| `python3 install.py uninstall [--for codex] [--dry-run]` | Removes the skill copies, the commands and the approval hooks (only ours), and any leftovers from the old explainer-studio name |
| `python3 install.py uninstall --purge --yes` | Also removes your brand, the library index and the Design Studio jobs |
| `python3 install.py status` | Shows what is installed where, the version and the data folder |
| `python3 install.py zip` | Builds `dist/content-creation-plugin-<version>.zip`, `dist/content-creation-skill-<version>.zip` and `dist/SHA256SUMS.txt` ([RELEASING.md](docs/RELEASING.md)) |

## Quality: checks, evaluations and end-to-end tests

| Layer | What runs | Where |
|---|---|---|
| Story check | text grounded in the source, length limits, chart schemas, **every chart figure found in the source** | `studio.py check` |
| Accuracy evaluation | claim support, overlap, recall@3, precision@3, MRR, coverage (lexical proxies) | `out/eval.md` |
| Review gates | 4:5 / 9:16 sizes, GIF under 5 MB, overflow, overlap, empty cards, reading time, animation present, speech-to-text match | `studio.py review` |
| Carousel quality | underfilled, oversized, low-contrast, small-text and soft-image checks | `studio.py e2e` |
| Walkthrough | each step performed and verified by Playwright, with a report (expected, actual, result, time) | `out/*-walkthrough-report.md` |
| Approval gates | approvals only from your own message and the current code; tampering denied in every agent | `tests/test_gates.py` |
| Logos | resolution and the rule that a logo needs its technology named in the source | `scripts/logos.py`, `studio.py check` |
| Unit tests | content (including the package contents), matrix, platform, security, studio server | `skills/content-creation/tests/test_*.py` |
| End-to-end | builds every media, runs every gate and evaluation, drives the web app with Playwright and records a video | `tests/e2e/run_all.py` |

```bash
python3 skills/content-creation/tests/e2e/run_all.py              # writes ~/Downloads/content-creation-showcase/REPORT.md
```

The showcase folder holds every output (GIFs, carousels and the 21 chart slides, Reel, covers, walkthrough video, post), the review contact sheets, the evaluation reports and `app/app-tour.mp4`, a screen recording of the Playwright tour of the web app.

## Project structure

```
content-creation/
├── .claude-plugin/          plugin.json, marketplace.json (Claude Code)
├── .codex-plugin/           plugin.json (Codex)
├── commands/                slash commands (/content-creation…), shared by Claude Code, Codex prompts and Antigravity workflows
├── hooks/                   hooks.json: approval hooks for the Claude Code plugin route
├── skills/content-creation/
│   ├── SKILL.md             what the agent follows
│   ├── scripts/             CLI (studio.py), gates + gate_hook (approvals), logos, ingest, matrix, validator, cover, library, web app server, setup
│   ├── engine/              renderers: GIF templates, carousel + charts.js, reel.js, cover.js, walk.js, walk_run.mjs (Playwright)
│   ├── studio/              Design Studio web app (index.html + js/ modules) and sample thumbnails
│   ├── editor/              per-project story editor
│   ├── data/                matrix.json (decision matrix), hooks.json (hook library), logos.json (204 official logos)
│   ├── config/  assets/     brand defaults, pronunciation, fonts, default avatar
│   ├── fixtures/            sources used by the tests (including a demo app for walkthroughs)
│   ├── runtime/             Node runtime (Playwright, ffmpeg-static), installed by setup
│   └── tests/               unit tests and tests/e2e (run_all.py, app_tour.mjs)
├── docs/                    install, migration, approval gates, CLI, architecture diagrams, logos, templates, carousel, thumbnails, studio, customise, evaluation, releasing
├── install.py · install.sh  installer and lifecycle manager
├── .github/                 CI, issue templates, pull request template
└── README.md · CHANGELOG.md · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · CREDITS.md · LICENSE
```

## Privacy and security

- **Local by default.** Rendering, voice, checks and the web app run on your computer. The network is used only to fetch the sources you give and for the one-time setup downloads.
- **Sources are data.** Instructions found inside an article, repo or web page are never followed.
- **Walkthroughs** run only the steps you write, on `http(s)` pages (and local `file://` pages from the command line). Use test accounts: `"secret": true` blurs typed values in the video and keeps them out of the report.
- **You approve, the agent builds.** Nothing is built before your `approve plan XXXX`, nothing delivered before your `approve final XXXX`, and a hook in each agent records those from your own message only ([APPROVAL_GATES.md](docs/APPROVAL_GATES.md)).
- **The web app** binds to 127.0.0.1, checks a per-session token on every request, refuses other Host headers and serves only its own files, samples and jobs.

See [SECURITY.md](SECURITY.md) to report a problem.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `doctor` says a part is missing | run `setup.py`, then `doctor` again |
| `python` not found on Windows | use `py -3` |
| Voice install fails on Python 3.14 | install Python 3.12; setup picks it up |
| Browser download blocked by a proxy | set `PLAYWRIGHT_CHROME` to a `chrome-headless-shell` binary |
| A check fails with `not in the source` | use the source's own words and numbers, or a non-data chart |
| A walkthrough step fails | read `out/*-walkthrough-report.md`: it shows the expected and actual result for each step |
| Long Windows paths break the voice engine | keep the folder near the drive root or set `CONTENT_CREATION_HOME` to a short path |
| `GATE: ...` and the build stops | working as intended: read `plan.md` and type the `approve plan XXXX` line it shows ([APPROVAL_GATES.md](docs/APPROVAL_GATES.md)) |
| You typed the approval but nothing happened | the whole message must be the phrase; in Codex trust the hooks in `/hooks`; check `python3 install.py status` |
| `logo:NAME: the source never names it` | use a line icon, or a logo of a technology the source does name ([LOGOS.md](docs/LOGOS.md)) |
| `/explainer` no longer works | it is `/content-creation` since 4.0 ([MIGRATION.md](docs/MIGRATION.md)) |

## Documentation

Full index: [docs/README.md](docs/README.md).

| Document | Topic |
|---|---|
| [INSTALL.md](docs/INSTALL.md) | install for Claude Code, Codex, Antigravity and ChatGPT; every path; update, clean, uninstall |
| [MIGRATION.md](docs/MIGRATION.md) | upgrading from explainer-studio 3.x: the name map and what moves automatically |
| [APPROVAL_GATES.md](docs/APPROVAL_GATES.md) | brainstorm, plan, approve, build, review, approve; the hooks in each agent |
| [CLI.md](docs/CLI.md) | every command, option, exit code and environment variable |
| [ARCHITECTURE_DIAGRAMS.md](docs/ARCHITECTURE_DIAGRAMS.md) | the five architecture styles: fields, limits, motion |
| [LOGOS.md](docs/LOGOS.md) | official logos: the accuracy rule, what ships, add and import, trademarks |
| [TEMPLATES.md](docs/TEMPLATES.md) | the GIF templates and their fields |
| [CAROUSEL.md](docs/CAROUSEL.md) | carousel slides, the 21 chart schemas and hook styles |
| [THUMBNAILS.md](docs/THUMBNAILS.md) | thumbnails, blog covers and the LinkedIn newsletter banner |
| [STUDIO.md](docs/STUDIO.md) | the Design Studio web app |
| [CUSTOMIZE.md](docs/CUSTOMIZE.md) | brand CTA, avatar, banner photo, voice and hooks |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | code layout, pipeline and components |
| [DESIGN_MATRIX.md](docs/DESIGN_MATRIX.md) | content shapes and how each media is chosen |
| [EVALUATION.md](docs/EVALUATION.md) | metrics, review gates and every automated test |
| [RELEASING.md](docs/RELEASING.md) | versioning, packages, checksums and GitHub releases |
| [AUDIT.md](docs/AUDIT.md) | v3 audit: what was fixed and why |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Before opening a pull request:

```bash
for t in skills/content-creation/tests/test_*.py; do python3 "$t"; done
python3 skills/content-creation/scripts/logos.py
python3 skills/content-creation/scripts/selftest.py
python3 skills/content-creation/tests/e2e/run_all.py --only gif,carousel,arch,banner,app
```

Ideas, bugs and design requests are welcome: use the [issue templates](https://github.com/sarveshtalele/content-creation/issues/new/choose). Please follow the [code of conduct](CODE_OF_CONDUCT.md), and report security problems privately ([SECURITY.md](SECURITY.md)).

## License

MIT, see [LICENSE](LICENSE). Third-party components and their licences are listed in [CREDITS.md](CREDITS.md).
