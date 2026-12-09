# MadaPass

A browser puzzle game where you build a strong password while discovering Madagascar. Each new rule appears once all the previous ones pass.

## Features

- Three levels: Easy (8 rules), Normal (15 rules) and Hard (23 rules)
- Rules drawn at random from templates, so each game is different
- Madagascar animals, places, culture and vocabulary, answered in Malagasy
- A closable "How to play" panel for each level, reopened with the help button
- Rebus, secret codes, anagrams, colors, chess and more
- A strength meter with a rough crack time estimate and safety tips
- Timer, score, paid hints and best score saved in the browser
- The timer pauses when you leave the tab
- A baby lemur to protect and feed, and a bushfire to put out
- Installable and playable offline as a web app

## Tech stack

- JavaScript
- [Next.js](https://nextjs.org/) 16 with the App Router and static export
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 3

## Getting started

Requires Node.js 22.

```bash
git clone https://github.com/hari-soa/madapass.git
cd madapass
npm ci
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm start` | Serve the production build from `out/` |

## Install and play offline

The service worker is registered only in the production build.

1. Run `npm run build`, then `npm start`.
2. Open the served address in Chrome, Edge or Safari.
3. Use the browser's own install option (the install icon in the address bar, or Add to Home Screen on a phone).

After the first visit the game works without a connection.

## Project structure

```
public/
├── icons/      app icons
├── manifest.webmanifest
└── sw.js       service worker
src/
├── app/        Next.js layout and page
├── data/       Madagascar, puzzle, guide and element data
├── events/     timed events and effects
├── rules/      rule templates, generator and engine
├── sections/   page sections
├── styles/     Tailwind class constants
├── utils/      text, random, strength and score helpers
├── widgets/    interactive puzzles
├── main.js     game mount function
└── styles.js   style exports
```

## Warning

This is a game. Never type a real password into it, and never reuse a password you created here.
