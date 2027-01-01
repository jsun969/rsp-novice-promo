![Novice promotion interview](public/og.png)

# Novice promotion interview

A tool for RSP mentors running Novice promotion interviews. Tick off the required tasks, ask a balanced set of questions with the answers in front of you, and mark as you go.

## Features

- **Checklist** of the required Novice tasks, with a "Finish all" box for each part.
- **Random question sets** of 12 questions, with a timer.
- **Equal difficulty:** questions are rated from 1 to 5, and every new set averages 3. Changing a question shows how the average moves, and you can undo it.
- **Answers included:** what to listen for, big O times, and a chain of "why" follow-ups. Mark each question, follow-up and big O as got it, got it with a hint, partly, or missed.
- **Marks from 1 to 10** and notes for each question, with a suggested mark worked out from what they got and missed. Hints and partly count for half.
- **Hide answers** for when you share your screen.
- **Export to JSON**, then reset for the next student.

Everything is saved in your browser's local storage. Nothing is sent to a server.

## Run an interview

1. Enter the student's name and go through the checklist.
2. Open the Interview tab and start the timer.
3. Read out the yellow text. Yellow always means "say this out loud".
4. Mark each question, then export the JSON.
5. Reset before the next student.

## Development

Needs Node.js 22.12 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server |
| `pnpm build` | Type-checks and builds to `dist/` |
| `pnpm preview` | Serves the build |
| `pnpm typecheck` | Type-checks only |

Built with [SolidJS](https://www.solidjs.com), TypeScript and [Vite](https://vite.dev). Icons are from [Lucide](https://lucide.dev) and the typeface is [Recursive](https://www.recursive.design).

## Customise

| To change | Edit |
| --- | --- |
| Questions, answers and difficulty ratings | `src/data/questions/` |
| Checklist | `src/data/checklist.ts` |
| Question mix | `src/data/pools.ts` |
| Target difficulty | `src/data/difficulty.ts` |
| Link preview image | `design/og-image.html`, then save a 1200 x 630 screenshot as `public/og.png` |

## Deploy

The site runs on Cloudflare Workers as static files, set up in `wrangler.jsonc`. Connect the repository in the Cloudflare dashboard with the build command `pnpm build` and the deploy command `npx wrangler deploy`, and every push to `main` goes live.

To use another domain, change `routes` in `wrangler.jsonc` and `VITE_SITE_URL` in `.env`. Link previews need the full address, without a trailing slash.
