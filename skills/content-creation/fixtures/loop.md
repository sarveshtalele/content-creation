# How content-creation works

This is how content-creation works. It turns a source into a diagram, a video or a post, and you approve the plan and the result. The agent loops until every gate passes.

The source can be an article, a URL, a GitHub repo or your notes. Ingest reads it once into source.md with cited chunks, and the decision matrix ranks the designs that fit it.

Then the agent plans with you. It asks its questions, you choose the design ID, and it picks the logos and icons. The answers go into plan.md, and you type approve plan in your agent. That human review is the first gate.

The build loop starts with the approved plan. Build renders with Playwright, Python and Node.js. Then it collects the results: the GIF, the MP4, the PNG and the PDF, each with a pass or a fix. The build repeats until the gates pass.

Review asks one question: gates pass? If not yet, the agent fixes the story: it rewords, swaps the design, asks you, or stops. Then it tries again.

Memory keeps story.json, plan.md and your brand, and every step can read and write it. Guardrails constrain the results: the approval hooks and the source grounding check. When the gates pass and you type approve final, the final files are delivered.
