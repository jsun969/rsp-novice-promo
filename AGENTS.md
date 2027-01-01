# Agent guide

`CLAUDE.md` is a symlink to this file.

## Rules

- Do not commit or push until the user explicitly asks. Each request covers only that one commit and push. Pushing to `main` deploys the live site.
- Never commit `references/`. It holds internal RSP documents and is gitignored because the repository is public.
- `README.md` is for people: what the tool is and how to use it. This file is for agents: everything technical. Keep each fact in only one of them.
- Desktop only. Do not spend effort on phone layouts.

## Stack

SolidJS 1.9, TypeScript, Vite and CSS modules. Lucide for icons, `solid-transition-group` for the undo toast. Solid 2 is not used because its Vite plugin was still a prerelease.

## Checks

- `pnpm typecheck` for types only, `pnpm build` for types and the production bundle.
- There is no test suite. Check behaviour changes in a browser against the dev server.

## Layout

| Path | Holds |
| --- | --- |
| `src/data/questions/` | The question bank, one file per pool (`adm`, `bits`, `code`, `vector` and so on) |
| `src/data/pools.ts` | `PLAN`: which pools make up a set, in order |
| `src/data/difficulty.ts` | The difficulty scale and `SET_DIFFICULTY`, the average every new set must hit |
| `src/data/checklist.ts` | Checklist sections |
| `src/lib/picker.ts` | Drawing, swapping and adding questions |
| `src/lib/suggestMark.ts` | Suggested mark for each question, with its weights |
| `src/lib/report.ts` | The JSON export |
| `src/lib/importReport.ts` | Reading an exported file back in |
| `src/state/interview.ts` | The store and every action on it. Components never call `setState`. |
| `src/state/storage.ts` | Loading and saving |
| `src/state/confirm.ts` | `askConfirm`, the one dialog for anything that would lose data |
| `src/components/` | One component per file, with its CSS module beside it |

## Questions

Students have written code only for the linked list, binary tree, graph, DFS and BFS. Everything else they have only read about. So:

- Ask how something works and why. No scenarios, use cases, puzzles or implementation details.
- Never ask them to write or change code. Only the `code` pool may ask them to open theirs.
- Keep any drawing tiny: three nodes or a few numbers.
- Write at least three `listen` points and three `why` follow-ups, each with its answer. Give big O costs for everything except design patterns.
- `topic` never repeats within a set, so questions on the same subject must share the exact same `topic`.
- `references/req.txt`, when present, is the brief for what a set must cover.

## Invariants

- State is saved in `localStorage` under `novice-promotion`. Older saves must still load, so new fields on `Answer` must be optional.
- Verdicts are saved by position in `why` and `cost`. Reordering or removing entries moves saved marks onto the wrong row.
- Question ids are saved too. Removing a question is safe: `repairSlots` swaps it out on load.
- Anything added to the export must be read back by `importReport.ts`. It finds questions by id, then by wording, because early exports have no ids.
- Any action that would delete or replace something the mentor entered must go through `askConfirm` first. Actions that lose nothing must not ask.
- The slider mark belongs to the mentor. Calculated marks must never overwrite it or count towards the overall mark.

## Style

- Yellow means "say this out loud and it is not judged yet". Do not use it for anything else, apart from the suggested mark dot.
- Colours and the font's voices (`--speech`, `--mono`) are variables in `src/styles/global.css`.
- CSS modules rename keyframes, so define each `@keyframes` in the module that uses it.
- Respect `prefers-reduced-motion`. Scripted animations go through `play` in `src/lib/motion.ts`, which already does.
- No em dashes or middle dots in any text.

## Deployment

- Cloudflare Workers serves `dist/` as static assets, configured in `wrangler.jsonc`. Cloudflare builds with `pnpm build` and deploys with `npx wrangler deploy`.
- Cloudflare's pnpm is older and fails on a `pnpm-workspace.yaml` without `packages`. Keep pnpm settings in `package.json`.
- To change the domain, update `routes` in `wrangler.jsonc`, `VITE_SITE_URL` in `.env` (no trailing slash, used for link previews) and the link in `README.md`.
- The link preview is `public/og.png`, a 1200 x 630 screenshot of `design/og-image.html`.
