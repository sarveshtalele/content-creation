# Changelog

## 4.1.0

- **New architecture style `loop` (agent loop).**
  - **Steps:** numbered step cards, each holding items or official logos, a checklist, or a decision diamond, plus an optional file pill and arrow labels.
  - **Loop:** a dashed bracket over the steps that repeat, with a "try again" arrow back.
  - **Side panels:** up to 4 for memory, guardrails, human review or done, joined to their step by labelled arrows that can point either way.
  - **Animation:** as a GIF and MP4, each step lights up in turn and dots run on every arrow.
  - **IDs:** design `arch-loop`, GIF `arch` with style `loop`.
  - **The README's "How it works" picture:** the plugin's own workflow drawn in this style.
- **Design Studio redesigned as a product:**
  - **Navigation:** a light side rail with Workspace (Dashboard, Projects, Gallery), Create and Settings.
  - **Dashboard (new home):** what waits for your approval, with the exact line to type in your agent, and a six-step tracker per project. It is read-only and never approves.
  - **Projects:** replaces Library. Temporary, test and sample folders and Studio quick renders no longer register as projects.
  - **Brand and CTA page:** with a live CTA preview.
  - **Gallery rebuilt:** sections by category; tabs including Architecture and Thumbnails and banners; filters for best fit, official logos and animated; 4 columns on desktop. Every card in a row has the same height, and banners use a wide 16:9 grid.
- **Text that fits:**
  - **Fixed:** 191 layout issues; no text is smaller than 12.5 px.
  - **New check:** `tests/e2e/ui_audit.mjs` checks every page and gallery tab at desktop, tablet and phone widths. It reports 0 issues and runs in the e2e suite (`ui`) and in CI.
- **Up-to-date samples:**
  - **GIF architecture sample:** now an AWS RAG app with official logos.
  - **New samples:** the stage-panels and agent-loop GIFs.
  - **Regenerated:** every GIF sample.
- **GIF header:** the Claude mark is placed from the title's measured width, so it never touches a short, wide title.
- **Works without ffprobe:** the GIF's 4:5 review gate reads the size from the GIF header when `ffprobe` is missing (setup installs only `ffmpeg`). It no longer fails on machines and CI runners that have only `ffmpeg`.
- **CI:**
  - The workflow file parses again (the concurrency block).
  - The render job installs Pillow for the e2e motion checks.
  - All 9 test jobs pass on Windows, macOS and Linux.

## 4.0.2

- **Windows:** every subprocess output and the approval hook's input are read as UTF-8, so a Windows code page can no longer break them. `test_platform` now refuses any subprocess text read without an encoding.
- **CI is green again on Windows, macOS and Linux:**
  - Python 3.11, 3.12 and 3.13 run on each system.
  - A new installer test runs in a throwaway home: install for all three agents, upgrade from explainer-studio 3.x, hooks merged without duplicates, the registered hook runs, uninstall removes only ours.
  - End-to-end renders (GIFs, stage panels, architecture slides, newsletter banner) run on all three systems through the e2e suite, which approves its own test projects. The old render step failed at the approval gate.
- **Release workflow:** pushing a `v*` tag checks that it matches the plugin version, runs the tests, builds the packages with checksums and publishes the release with notes from this changelog.
- **Repository:**
  - `.gitattributes`: LF line endings, CRLF for PowerShell, binaries marked.
  - `.editorconfig`, `CODEOWNERS` and Dependabot for actions and the runtime.
  - `install.ps1` for PowerShell.
  - The README shows the release and platform badges, and the pull request checklist includes Windows checks.
- **Authorship:** commits now use the maintainer's GitHub identity.

## 4.0.1

- **Approvals go to the right project**: the hook keeps the recent projects waiting for an approval, and the code in your message picks the project, so a later review elsewhere (a test run, a second post) can no longer take it.
- **finalize delivers the GIF's MP4**: the video is part of the reviewed files and lands in `final/` with the GIF and PNG.
- **Stage panels**: a stack of three outputs stays between the stage's header band and its caption.

## 4.0.0

**Renamed to content-creation**, the name of the GitHub repository. Every name now matches it. Full map: [docs/MIGRATION.md](docs/MIGRATION.md).

- **Names:**
  - Plugin and skill: `explainer-studio` -> `content-creation`.
  - Marketplace: `explainer-studio-marketplace` -> `content-creation-marketplace`.
  - Skill folder: `skills/content-creation/`.
  - Install folders: `~/.claude/skills/content-creation`, `~/.agents/skills/content-creation`, `~/.gemini/config/skills/content-creation`.
- **Slash commands:**
  - `/explainer` -> `/content-creation`.
  - `/explainer-studio` -> `/content-creation-studio`.
  - `/explainer-setup`, `-walkthrough`, `-update`, `-clean`, `-uninstall` -> `/content-creation-…`.
- **Data folder:** `~/.cache/explainer-studio` -> `~/.cache/content-creation`, moved automatically once. That covers your brand, photo, library, jobs and runtime; the repository's runtime link is re-pointed.
- **Environment variables:** `EXPLAINER_*` -> `CONTENT_CREATION_*`. The old names are still read.
- **Upgrading:** `install.py install` removes the old explainer-studio copies and commands and replaces the old hook entries. `uninstall` cleans them too.
- **Packages:** `content-creation-plugin-<version>.zip` and `content-creation-skill-<version>.zip`, plus `SHA256SUMS.txt`. Renders (`outputs/`), broken links and the demo videos are never packaged. Packages are published on GitHub Releases.
- **Web app:** titled "Design Studio" everywhere. The newsletter banner card prepares a request for your agent.
- **Plugin manifests:** new description, keywords, homepage and repository.
- **New docs:**
  - [INSTALL](docs/INSTALL.md)
  - [MIGRATION](docs/MIGRATION.md)
  - [APPROVAL_GATES](docs/APPROVAL_GATES.md)
  - [CLI](docs/CLI.md)
  - [ARCHITECTURE_DIAGRAMS](docs/ARCHITECTURE_DIAGRAMS.md)
  - [LOGOS](docs/LOGOS.md)
  - [RELEASING](docs/RELEASING.md)
  - a docs index
- **Updated docs:** README, ARCHITECTURE, CUSTOMIZE (banner photo), STUDIO, THUMBNAILS (banner), EVALUATION (every test), SECURITY (approval gates, icon import), CONTRIBUTING.

## 3.4.0

- **Approval gates on every harness**: the agent brainstorms with you and writes `plan.md` (`studio.py plan`), `studio.py gate` stamps it with a 4-character code, and nothing builds (`build`, `thumbs`, `cover`) until you type `approve plan XXXX`; `finalize` waits for `approve final XXXX` after the review. A hook records the approval from your own message (Claude Code and Codex `UserPromptSubmit`, Antigravity `PreInvocation`) and denies agent tool calls that touch the approval records (`PreToolUse`). The code is the plan's hash, so a changed plan needs a new approval. `install.py` registers the hooks in `~/.claude/settings.json`, `~/.codex/hooks.json` and `~/.gemini/config/hooks.json` (and `hooks/hooks.json` for the Claude plugin route); `uninstall` removes only them. The Design Studio and editor count your click as the approval.
- **Official logos in every design**: any icon can be `logo:NAME`. 204 logos ship (CC0 Iconify `logos` subset: AWS services, Google Cloud, Azure, Claude, Claude Code, OpenAI, Gemini, GitHub, Slack, MCP, Docker, Kubernetes, Terraform and more); `studio.py logos QUERY | --add NAME | --import DIR` (import an official icon pack you downloaded, such as the AWS Architecture Icons). `check` refuses a logo the source never names.
- **New architecture style `panels`**: 2-6 numbered stage cards, each input -> core -> outputs with a caption; as a GIF the active stage lights up in turn, its icons come alive and dots run along the wires. Design ID `arch-panels`.
- **LinkedIn newsletter banner** (`studio.py thumbs DIR --layouts banner`, 1920x1080 plus YouTube and Open Graph sizes): logo row, two-part title with a highlighted pill, subtitle bar, four-item checklist, laptop with three checked steps, up to two badges, your cut-out photo and your CTA. `studio.py brand --photo FILE` cuts you out of a photo once (Apple Vision on macOS, offline) or takes a transparent PNG.
- The cloud and swimlane samples now show official logos (an AWS RAG app; GitHub Actions).

## 3.3.3

- **Animated icons in architecture diagrams**: every block can carry an icon (cards, start/end pills, and a round badge on decision diamonds). In the GIF and MP4 the icons come alive in workflow order: the step the flow has reached pops and glows, and every icon bobs gently, in the same seamless loop.
- **Swimlane (`flow`) layout**: lanes are sized by how many steps they hold; a decision in another lane sits beside the step it judges (fewer, taller rows); diamonds are drawn above the lane backgrounds (they were washed out); loop-backs run to the right of every block they pass instead of through the labels in a lane gutter; labelled edges get room for their pill between rows; edge labels never leave the diagram.
- The swimlane sample now has icons; flow steps accept `icon` in story.json.

## 3.3.2

- **Video for every GIF, including architecture diagrams**: `build --artifacts gif` now also writes `<slug>-linkedin.mp4`, the same seamless loop as an 18-second 1080x1350 video for posting as native video. The loop renders at 20 fps, so the video is smooth; the GIF stays at 10 fps.
- README: how to get an architecture diagram or video from any article.

## 3.3.1

Full review of the app and every sample asset; fixes for what it found.

- **Slope chart**: the fill-the-slide step ignored straight SVG lines (a 0px-wide box), scaled the chart 1.28x and pushed its axes through the brand pill. Lines now count; the scale fits the data range, and the two moments are named over their axes instead of in a colour legend that did not match the row colours.
- **Flowchart**: the loop label ("No, retry") sits beside the dotted return line, not on it.
- **Donut**: a fourth slice no longer repeats the first slice's colour; the sample centre shows the largest share.
- **Reel cover (number)**: the headline is never printed again under the ring (case and punctuation ignored when comparing).
- **Thumbnail (versus)**: both halves have the same height, and neither column's bullets run under the VS seal.
- **Samples**: parallel sample builds could claim the same job folder and abort; job folders are now claimed atomically. `studio_jobs.py reelcovers thumbs` rebuilds the Reel cover and thumbnail samples; the walkthrough sample is the real poster frame.
- **App on phones**: the navigation is one sticky, scrollable row instead of five stacked rows, media tabs scroll instead of wrapping, and no page scrolls sideways at 375px.

## 3.3.0

- **Gallery-first Design Studio**: the home page is one filterable gallery of all 66 designs across GIF, carousel, Reel, thumbnails and walkthroughs, with media tabs, categories, search and best-fit ranking for your source. Cards play the real motion on hover (19 small MP4 previews, 1 MB in total). A side panel gives the ID, why it fits, and an action: prepare a request, edit and render, render covers or thumbnails, or open the walkthrough builder.
- **LinkedIn newsletter cover** size (1920×1080) for thumbnails and blog covers.
- **Personal branding on every thumbnail**: your profile photo (face crop for small circles, head and shoulders for the face layout), name and tagline; `face_x` / `face_y` in the brand file tune the crop.
- Fixes: the gallery panel no longer leaks into other pages; `gif_samples.py` reports fixtures without a GIF as skipped.
- App tour covers the gallery: motion on hover, ranking, panel request, five-size thumbnail render (21 checks).

## 3.2.0

- **Architecture diagrams** (`engine/arch.js`): one diagram for a whole post in four styles: `sketch` (Excalidraw-like hand-drawn strokes, hachure fills, Excalifont), `cloud` (zone bands, service cards, labelled connectors, legend), `flow` (swimlanes, decisions, loops) and `sequence`. Available as a carousel slide (`type: arch`) and a flow-only GIF (`gif.template: arch`, dots on every connector). Validation refuses unknown edge targets, bad indexes and zones with more than 6 nodes.
- **Thumbnails and blog covers** (`studio.py thumbs`, `engine/thumb.js`): YouTube 1280×720, Open Graph 1200×630, dev.to 1000×420 and Hashnode 1600×840, in five layouts (face, number, diagram, versus, editorial) built on current thumbnail research (docs/THUMBNAILS.md). Every image goes through the layout gates; YouTube layouts keep the duration-badge corner clear.
- **Carousel recommendations** in the decision matrix (printed by `studio.py plan`) and a new quality check: one idea per slide (60 words at most).
- The decision matrix and picker rank `arch` for architecture, agent-loop and process content; the catalogue has Architecture and Thumbnails sections.
- `studio_jobs.py [design-id ...]` re-renders only the named samples, four at a time.

## 3.1.0

- **GIFs show the whole diagram from the first frame**; the only motion is flow (dots on connectors, pulses, belts, spins). Every repeating motion snaps to a period that divides the loop, so GIFs loop seamlessly with no fade. New end-to-end checks: frame 0 matches the finished still, and the loop seam differs by less than 4% of pixels.
- **Animated chart GIF motion**: marching dashes on lines, a travelling brightness wave on ribbons and wedges, pulsing dots.
- Merged the outputs-folder change from `main`: every build is also copied to `./outputs/<slug>/`.

## 3.0.0

- **Animated chart GIF** (`gif.template: chart`): any of the 21 charts as a GIF, with blocks revealed in reading order, lines tracing in and shapes fading in. Sankey layout: end nodes share the last column, columns are ordered by their inputs, ribbons are filled bands that do not cross, and labels have a halo.
- **Design catalogue** (`studio.py catalog`, `/catalog`); agents must show it and wait for your design choice before building. The editorial cover has a curved glossy funnel. The bars slide fills its space. The number cover needs a real figure.
- **Open-source project files**: README with macOS and Windows commands and step-by-step guides for Claude Code, Codex and Antigravity; code of conduct; issue and pull request templates; CI badge; a 50-second demo video (`docs/media/explainer-studio-demo.mp4`).
- **Decision matrix** (`data/matrix.json`, [docs/DESIGN_MATRIX.md](docs/DESIGN_MATRIX.md)): 19 content shapes scored from the source; ranked GIF templates, carousel charts, Reel motion, hook families, visual hook and carousel structure per format. `studio.py pick` lists every GIF template ranked with a reason (with a variety penalty for the last three builds) and asks you to choose; `--template NAME` prints the skeleton.
- **21 chart slides** (`engine/charts.js`): lollipop, dumbbell, slope, bullet, radar, sankey, alluvial, network, arc, flowchart, donut, waffle/pictogram, treemap, sunburst, mind map, decision tree, timeline, Gantt, waterfall, line/area, heatmap. Declarative limits in the validator; **data charts refuse any figure that is not in the source**.
- **Glossy 3D cone funnel** replaces the tower and ring funnels (old slide types draw as the cone); the GIF funnel uses the same look.
- **Rounded, smooth design system**: every connector elbow is rounded in `kit.path`, polygons are rounded paths, SVG joins are round; long URLs and commands break at `/ . : _ -`.
- **Reel**: Claude light theme by default (`reel.look: cinematic` for the dark grade), kinetic word-by-word hook with a highlight sweep, masked scene reveals, camera push and drift, parallax, animated counters, particles on connectors.
- **Designed Reel cover** (`engine/cover.js`): hero, question, number (only with a real figure), split and face layouts; `studio.py cover`.
- **Walkthrough video** (`studio.py walkthrough`): Playwright performs a step-by-step guide, verifies each step (expected vs actual), and renders a Reel with a cursor, highlight, camera zoom, before/after screenshots, Verified/Failed badges, a summary checklist and an E2E report.
- **One CTA everywhere**: the author's brand pill at the bottom of every carousel slide, Reel, GIF, cover and walkthrough frame. The text CTA strip and `studio.py cta` are removed.
- **Hook library**: 12 visual hooks, 16 Reel formats and 37 carousel structures added; `studio.py hooks DIR --kind line|carousel|visual|format|structure` boosts the families the matrix chose.
- **Design Studio rebuilt**: one workspace per media (GIF, Carousel, Reel, Reel cover, Walkthrough video, Post) plus Home analysis and Library; plain JS modules; new `/api/analyze`, `/api/cover`, `/api/walk`, `/api/job`.
- **Plugin packaging**: slash commands in `commands/` for Claude Code, Codex prompts and Antigravity workflows; `install.py install|update|reinstall|uninstall|clean|status|zip`; builds go to `dist/`. Example outputs removed from the repository.
- **Tests**: `tests/test_matrix.py`; `tests/e2e/run_all.py` builds every media with gates and evaluations into a showcase; `tests/e2e/app_tour.mjs` drives the web app with Playwright and records a video.

## 2.17.0

- **One outputs folder**: every build and every Design Studio result is copied to `./outputs/<slug>/` (GIF, Reel, PDF, PNG slides, covers, post text, subtitles). `EXPLAINER_OUTPUTS` sets another folder. The build prints `ALL OUTPUTS -> path`.
- **Tower funnel** rebuilt closer to the cut-away reference (glass floors, railings, plants, roof crowd, entrance).
- **Plugin zip for GitHub**: `python install.py --zip` now also builds `explainer-studio-plugin.zip` with `.claude-plugin/`, `.codex-plugin/`, `.agent-plugin/` and `skills/explainer-studio/` at the root, which is what GitHub and plugin uploaders accept (the old zip, with the skill folder at the root, is only for ChatGPT).
- **A call to action on every carousel slide**: the cover says "Swipe for the next one", middle slides say "Next: <title of the next slide>", the last slide asks for the follow, and a single image says "Follow for more like this". Your own per-slide `cta` still wins.
- **Review fixes**: the Reel camera push no longer moves titles outside the safe margin; Reels are read at video pace (20 characters a second) and the pauses between scenes are shorter, so the sample Reel runs 56 s instead of 68 s and the narration cap is 115 words. The contrast check now understands text drawn over SVG shapes, small kickers and card captions were darkened, tower tags are at least 20 px (max 18 characters), the tower funnel uses the brand colours, and the studio home page no longer scrolls sideways. New `tests/test_content.py`; CI now runs it, the carousel end-to-end check and a grid GIF build.
- **Card grid poster** ("20 AI algorithms visualised" style): a title banner, group legend and 4, 6 or 9 numbered cards, each with a small diagram (`bars curve tree flow cluster network loop steps split pixels`), a caption, a title and one line, in the Claude light theme with your branding. Available as a PNG infographic, as a carousel slide (`type: grid`) and as a GIF template (`gif.template: grid`, cards pop in and each diagram's highlight pulses).
- **Choose by design**: the GIF page shows a preview of every GIF style and the Post page shows every image design; the pick goes into the request for your agent.
- **Reel narration**: capitalised words in code or text (SKILL, NEVER) are spoken as words instead of letter by letter; only known initialisms (API, CLI, ...) are spelled. Faster voice (1.12), tighter pauses, narration capped at about 130 words so reels stay short.
- **Carousel workflow**: you choose an infographic for each slide; the cover is made from your headline (no template step). The PDF and separate PNG images are always both delivered.
- **3D ring funnel** redrawn as lit cylinders in the Claude light palette.

## 2.16.0

- **Two new funnel infographics** built from the reference designs: **3D Ring Funnel** (`ring`: icons feed a stack of blue rings that narrow to a glowing spout, with a numbered list) and **Cut-away Tower Funnel** (`tower`: floors are stages, with banners, a note and a figure on the right and altitude notes on the left). They replace the flat bar funnel in the studio.
- **Viral hook library** (`data/hooks.json`, from the research text): 15 carousel first-slide formulas and 65 opening lines across 9 types, with a best-fit picker. `studio.py hooks "topic or project folder" [--kind carousel|line]` returns the patterns that fit the concept. In the studio, every cover headline has "Show viral hook ideas" and the Post, GIF and Reel pages suggest opening lines as you type.
- **Infographic-first carousels**: the studio asks you to choose the infographic types before it will generate a carousel, and agents must ask which infographic types to use before building.

## 2.15.0

- **The local app now launches from any agent** (Antigravity, Codex, Gemini CLI, Claude Code): `studio.py studio` and `studio.py editor` start the server detached and return at once with `APP_URL=...`. A second call reuses the running app. `--status` and `--stop` manage it. Cause of the old failure: the server ran in the foreground, so the agent's terminal call never returned.
- **Reels and GIFs run in the background**: `studio.py build W --artifacts reel --background` returns at once; poll with `studio.py jobstatus W`. A Reel takes about three minutes, which agent terminals kill.
- **Cinematic Reel look** (default; `reel.look: "light"` restores the old one): dark grade, every scene scaled and centred to fill the frame (the old reel left the lower half empty), slow camera push, light sweep at each scene change, vignette, impact shake and flash on key moments. Content is measured from painted pixels, not layout boxes.
- **Carousel quality**: slide heading pinned at the top of every slide; underfilled slides scale up and centre below it; funnel rows enlarged; closing slide rebuilt (large question, next-step rows, profile card, follow button).
- **Claude light is the default carousel theme.** Cover photo removed everywhere (your photo stays in the header avatar and the CTA). Four selectable cover templates: Poster Bold, Gradient Stage, Editorial Masthead, Terminal.
- **Design Studio is now a full web app**: Home, Library of everything made on this computer (studio jobs and every project a build ran in), and a creation page per artifact: Carousel, Infographic or cover, GIF, Post, Reel. GIF, Post and Reel pages prepare a request for your agent and show whether this computer is ready.

## 2.14.0

- **Design Studio** (`studio.py studio`): a local web app where you pick the design, see a preloaded sample of each, fill in your content and generate. 5 covers and 6 infographics, as one image or a carousel (PDF, images or both, always asked). See `docs/STUDIO.md`.
- New cover layouts: **Poster Bold with your photo**, **Gradient Stage**, **Editorial Masthead**. Cover photo is a separate transparent PNG (`assets/photo_cutout.png`, replaceable in the studio); the profile photo is unchanged.
- Carousel shots now wait for every image to decode (large photos could come out blank).
- `carousel.single` (no pager) and `carousel.short` (2-7 slides) story flags for studio output.

## 2.13.1

- **Bold poster cover** (`title.layout: "bold"`): giant headline, one accent word on a colour box (`title.accent`), swoosh, 3D slab stack with topic icon tiles and a chip row (`title.chips`, 2-4). No photo or character on the cover.
- New light **`sky`** carousel theme (blue/white, from the poster references).
- CTA pill and carousel header show your profile photo (rounded square; `brand.avatar_shape: "circle"` to change). The 3D character is removed entirely.
- `studio.py build --artifacts carousel` now requires `--format pdf|images|both` and stops with a question otherwise; the plan asks it first.
- Loop-slide label contrast fixed so e2e passes.

## 2.12.0

- **3D character** (`assets/character.png`) replaces the round photo in the CTA pill, the carousel header and the closing slide; `pageshot.mjs --transparent` added.
- **Conveyor** restyled: grey studio floor and an orange belt (from the reference reel screenshot).
- `docs/DESIGN_MATRIX.md`: which design fits which content, and `studio.py plan` points to it.

## 2.11.0

- **`studio.py cover DIR --hooks "A B" "C D" "E F"`**: video thumbnails in two looks (`face`: your photo, hook and an isometric object; `poster`: dark cinematic) and three sizes (YouTube 1280x720, Reel/Short 1080x1920, grid 1080x1350), one file per hook variant for A/B tests. Hooks are limited to 4 words; text sits clear of the platform UI zones.

## 2.10.0

- **ChatGPT**: `setup.py light` installs only the browser and ffmpeg (no voice model, no Python 3.11-3.13 requirement); `studio.py doctor --for carousel|gif|reel` checks only what the chosen output needs.
- **Motion**: every GIF template now has cards that float gently once they arrive (shared, in `gif_common.js`). A drifting background and camera zoom were tried and dropped: they cut the GIF from 900 px to 640 px and pushed the title out of the safe zone.
- **New `funnel` GIF template**: a real 3D funnel (shaded drums sized by each stage's share, falling beads that drop out stage by stage, flat label cards), 3-5 stages, with a fixture, validator rules and a picker score.

## 2.9.0

- **ChatGPT is supported** through the zipped skill upload; README and install notes updated.
- **`studio.py plan DIR`**: scans the source for figures, steps, loops, contrasts, layers, commands and links, then writes `plan.md` with questions to ask first and a slide-by-slide infographic proposal to approve before building.
- **New `funnel` slide type** (3-5 narrowing stages with values) beside bars, stat ring and waffle.
- **e2e fit gates**: underfilled slides (content under 50% of the body), oversized slides (content into the CTA strip) and an avatar-resolution warning (under 256 px looks soft).
- Shipped avatar replaced with an 800 px photo so the CTA is sharp.

## 2.8.0

- **Carousels no longer look alike.** Four colour themes (`carousel.theme`: paper, midnight, sunrise, mint), three title layouts (`title.layout`: classic, poster, terminal) and four new infographic slide types: `loop` (cycle diagram), `stack` (layered slabs), `terminal` (command transcript) and `shot` (page frame with heading, caption and link).
- **Hook-first covers.** Hooks are capped at 72 characters in the validator and the e2e gate wants 60 or fewer; the SKILL guide lists the viral patterns to use (contrarian reframe, specific audience, "read this before...", number proof, POV).
- **Page cards for links.** `studio.py readercard` renders a labelled summary card with Playwright; `studio.py shot` screenshots a public page. Cards are never presented as screenshots.
- **`studio.py e2e`**: every slide rendered in a real browser; checks PNG size, PDF pages, image loading and upscaling, text contrast, minimum text size, hook length and slide variety.
- Sharper avatar: shown at its native 112 px on the closing slide.

## 2.7.0

- **Carousel (on demand).** 5-7 slides: a title slide with a hook, content slides (points, stat ring + waffle, bars, compare, flow, big), a closing CTA slide from your brand. Every slide has a bottom CTA strip you can edit. Outputs: one PDF (LinkedIn document), a 1080x1350 PNG per slide, and the first-comment text.
- **Resource carousel.** `studio.py resources W URL...` fetches each link (SSRF-guarded, secrets redacted) so the one-liners are grounded in the pages; three per slide, links on the slides and in the comment, CTA "Link in comments".
- **Hook styles:** contradiction, specificity, timeframe, pov (paraphrased patterns).
- **Full control:** `studio.py cta`, `studio.py edit`, `build --slide N`, and `studio.py editor`, a local browser editor for every field of story.json, the brand and the CTAs, with build buttons and previews.
- Not in this release: the shared motion upgrade of the 13 GIF templates and the new data-viz templates (planned next).

## 2.6.0

- **conveyor rebuilt as a data-driven animated infographic.** Each gate now carries a pass rate (`stat{value,pct}`): a ring gauge on the gate, a count-up bar in a tally panel, a light curtain that pulses when a box passes, and a numbered badge. The boxes encode the data too: the share that fails drops off the belt at its gate with a red mark, survivors take the gate's colour. Techniques: staged reveal, count-up numbers, one value shown twice (ring and bar), motion that carries meaning. `conveyor.tally` is the panel heading.
- **Image by default.** `studio.py build` now also writes `<slug>-linkedin.png`, the complete diagram as one 1080x1350 still (the last full frame before the closing fade). It is attested and copied by `finalize` with the GIF. The narrated Reel stays on demand (`--artifacts reel`).
- Fix: Reel "big" scenes could overflow their box for short phrases; the box height now scales with the font size.
- Added a Reel story to the conveyor fixture so the sample video can be rebuilt.

## 2.5.0

- Three new 3D "cutaway city" templates, inspired by isometric building-cutaway infographics (layout idea only, no third-party branding):
  - **tower**: an isometric building, one glass room per floor with a small illustrated scene, numbered markers and side callouts joined by flowing-dot leaders.
  - **skyline**: isometric towers whose height encodes a ranking (`size` 1-10), with a value flag on each roof and lit windows.
  - **conveyor**: an isometric belt running through 3-4 gates, boxes changing colour at each gate.
- A shared scene library (`engine/gif_scenes.js`): 14 flat illustrations (screen, chart, chat, docs, gears, checklist, search, shield, cloud, people, rocket, database, bulb, target) built from plain shapes, so every render is identical.
- `studio.py pick` scores the new templates; `studio.py spec` lists their limits and the scene names. Words stay in flat, axis-aligned cards; only decoration is 3D.

## 2.4.0
- Four 3D motion templates: `exploded` (layers pulled apart), `isoflow` (isometric flow), `orbit` (core with tilted rings and 4-6 cards), `stairs` (isometric levels that climb). CSS 3D transforms and exact isometric blocks for the shapes, flat axis-aligned cards for every word, so the same layout gates apply.
- `engine/gif_3d.js` helpers; `uniformSub` gives every card in a diagram one sub-text size.
- Fixtures, validators, picker skeletons and previews for all four.

## 2.3.0
- `studio.py brand`: change the follow pill (name, follow word, tagline, avatar), the post's closing CTA lines and the voice with one command. Stored in `~/.cache/explainer-studio/brand.json`, so updates never overwrite it; `--reset` restores the defaults.
- New guide `docs/CUSTOMIZE.md`: update the CTA, rewrite the hook, then recreate the GIF, Reel or post.
- README restructured: hero with live demo, navigation, why/features, quick start, FAQ, documentation index.

## 2.2.0
- Windows, macOS and Linux parity: `setup.py` and `install.py` replace the shell-only scripts (the `.sh` files remain as wrappers). Link fallback (symlink, junction, copy), resumable Python download, UTF-8 console and file handling, `py -3` interpreter discovery.
- GIF encoding is now plain ffmpeg from Python (no `sh`); the Reel mux step finds Git for Windows' `sh.exe`, and `doctor` reports it.
- Git clone hardening uses `os.devnull` (was `/dev/null`); `.gitattributes` pins LF endings so shell scripts survive a Windows checkout.
- README badges, install matrix and platform notes; GitHub Actions CI on macOS, Windows and Ubuntu; `tests/test_platform.py`.

## 2.1.1
- Rebuilt `ecosystem` and `framework` with measured text fitting (the browser measures each text, so sizes match the checks): no overflow, no empty cards, no overlapping boxes.
- New Playwright checks on the final frame: `BOX-OVERLAP` (two boxes overlapping without nesting) and `EMPTY-CARD` (a card whose text leaves more than 32% of its height empty). Bands and section headers are marked `bg` and exempt.
- Tightened card sizes and bigger fitted text in `hub`, `columns`, `pipeline` and `lanes`. Ecosystem hub text now fits inside its circle.

## 2.1.0
- New GIF templates: `ecosystem` (core fanning into sections) and `framework` (6 or 9 mini-diagram cards plus takeaways).
- One GIF by default; Reel and post only when requested. Male Reel voice (am_michael).
- Security hardening: SSRF guard, secret redaction, injection warning, symlink and hook-safe cloning, checksummed model downloads, tests.
- Documentation set: architecture, templates, evaluation, security, contributing.
- `pick` prints a fill-in skeleton to cut tokens.

## 2.0.0
- Own bundled runtime, four flow-dot templates (hub, columns, pipeline, lanes), template picker, interactive narration arc, review and finalize gate.
