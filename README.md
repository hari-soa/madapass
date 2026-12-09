# Password Game

A browser puzzle game where you build a password that satisfies a growing list of rules. Each new rule appears once all the previous ones pass.

## Features

- 23 rules revealed one at a time, with failing rules shown first
- CAPTCHA, daily word, country, moon phase and chess puzzles
- Roman numeral and periodic table math
- Bold formatting, a spreading fire and a chick to protect and feed

## Tech stack

- JavaScript
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 3

## Getting started

Requires Node.js 22.

```bash
git clone https://github.com/hari-soa/password-game.git
cd password-game
npm ci
npm run dev
```

Open the local URL printed in the terminal.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
├── data/       puzzle and periodic table data
├── events/     timed events
├── rules/      rule catalog and engine
├── sections/   page sections
├── styles/     Tailwind class constants
├── utils/      text helpers
├── widgets/    interactive puzzles
├── main.js     application entry
└── styles.js   style exports
```

## Warning

This is a game. Never type a real password into it, and never reuse a password you created here.
