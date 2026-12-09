# Password Game

A browser puzzle game where you build a strong password while discovering Madagascar. Each new rule appears once all the previous ones pass.

## Features

- Three levels: Easy (8 rules), Normal (15 rules) and Hard (23 rules)
- Rules drawn at random from templates, so each game is different
- Madagascar animals, places, culture and vocabulary
- Rebus, secret codes, anagrams, colors, chess and more
- A strength meter with a rough crack time estimate and safety tips
- Timer, score, paid hints and best score saved in the browser
- A baby lemur to protect and feed, and a bushfire to put out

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
├── data/       Madagascar, puzzle and element data
├── events/     timed events and effects
├── rules/      rule templates, generator and engine
├── sections/   page sections
├── styles/     Tailwind class constants
├── utils/      text, random, strength and score helpers
├── widgets/    interactive puzzles
├── main.js     application entry
└── styles.js   style exports
```

## Warning

This is a game. Never type a real password into it, and never reuse a password you created here.
