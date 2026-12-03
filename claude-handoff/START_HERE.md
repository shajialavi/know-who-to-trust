# Know Who To Trust — Claude Handoff Pack

Read this file first. This folder gives Claude the project context so the user does not need to repeat the background in every session.

## Project owner and purpose
- Programme/brand: **Know Who To Trust** (KWT), a relationship and trust-coaching programme created by Shaji Alavi.
- Coach: Shaji Alavi.
- Primary audience: Indian adults, with a large Hindi-speaking audience. Use clear Indian English and natural Hindi/Hinglish where appropriate.
- Public-facing materials must not mention Scientology or L. Ron Hubbard.
- Do not assume that all historical course material is approved for reuse. Treat uploaded decks/PDFs as reference material; create original wording and visuals and flag possible copyright/IP issues.

## Website and repository
- Live website: https://shajialavi.github.io/know-who-to-trust/
- GitHub repository: https://github.com/shajialavi/know-who-to-trust
- Default/live branch: `main`
- Development branch: `feature/hbs-foundation-galaxy`
- **Only work on the development branch. Never modify main or publish to the live website without explicit approval.**
- Current website files include `index.html`, `app.js`, `content.js`, `editor.js`, `questions.js`, `questions-hi.js`, `hbs-galaxy.html`, `hbs-galaxy.css`, `hbs-galaxy.js`, and `img/` assets. Inspect the branch before editing.

## Product development sequence — follow this order
1. Complete the HBS Foundation visual prototype.
2. Build the Advanced HBS system with 23 parameters.
3. Update all course PowerPoint presentations using the approved names and structure.
4. Design the physical coursebook.
5. Build the full HBS application.

Do not jump ahead or build all stages at once.

## Current active task
Replace the previous concentric/orbital Galaxy concept with a **10-step HBS Behaviour Staircase**. The approved character collection has eight selectable Indian cartoon characters. See `CURRENT_BUILD_BRIEF.md`.

## General working style
- The user is a beginner with coding and wants plain-language explanations and click-by-click instructions.
- Work in small phases: inspect, propose, wait for approval, implement, test, report.
- Do not claim a feature works until tested.
- Keep the existing site architecture where practical; avoid unnecessary dependencies.
- Keep code maintainable and modular.
- Do not invent course facts, indicators, or source content. Distinguish source-derived material from your suggestions.
