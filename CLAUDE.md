# Astral Archives — Project Rules

## Stack & Hard Constraints
- Static Astro + Tailwind CSS. No React, Vue, or client frameworks unless explicitly requested.
- Prefer vanilla JS inside Astro `<script>` tags for interactivity.
- Official YouTube embeds must use `youtube-nocookie.com`, click-to-load thumbnails, `referrerpolicy="strict-origin-when-cross-origin"`, and `item.data.id` (never lowercased `item.id`).
- Never invent Honkai: Star Rail lore or unsupported frontmatter keys. Check `src/content.config.ts` first.

## Visual System (Editorial Codex + Data Bank)
- Palette:
  - Base obsidian: `#0d0d0f`
  - Surface: `#151417`
  - Hairline border: `#26242a`
  - Primary ink: `#ebe8e0`
  - Muted ink: `#969188`
  - Accent brass: `#c8a96e`
  - Signal cyan (interactive states only): `#76b7c2`
- Geometry: `0px` to `2px` border radius only. Use `1px` hairline rules and grid dividers instead of floating cards.
- Typography: `Newsreader` (editorial display/headings), `Inter` (body prose), `JetBrains Mono` (catalog IDs, metadata, keyboard hints).
- Banned defaults: No `slate-*` colors, no `rounded-xl` or `rounded-full` pills, no `shadow-xl`/`shadow-2xl`, no neon glows, no centered SaaS hero blocks.

## Done Check
- Run `npm run build` after changes and confirm exit code 0 before stopping.