# File Guide

## Root
- `index.html` — Single HTML entry point; contains or mounts the landing, story, team, room, completion, and Game Over screens.

## CSS
- `css/style.css` — Global typography, colors, buttons, shared layout, and responsive rules.
- `css/story.css` — Story and team-setup presentation.
- `css/rooms.css` — Room layouts, question cards, answer controls, code-entry area, and room backgrounds.

## JavaScript
- `js/app.js` — Initializes the application, owns central game state, and coordinates screen navigation.
- `js/story.js` — Story sequence and transition to team setup.
- `js/team.js` — Team details and team-derived code flow.
- `js/timer.js` — Starts the 20-minute timer after story/team setup, updates the display, and handles time expiration.
- `js/scoring.js` — Adds room points, applies code-attempt penalties, and calculates the final score.
- `js/codes.js` — Handles room-code input, validation, attempt count, progression, and Game Over signaling.
- `js/rooms/room1.js` — Multiple-choice room.
- `js/rooms/room2.js` — True/False room, following Room 1's overall structure.
- `js/rooms/room3.js` — Ordering puzzle.
- `js/rooms/room4.js` — Matching puzzle.
- `js/rooms/room5.js` — Clinical-case room.

## Assets
- `assets/characters/` — Character illustrations for Noureen, Nadine, Jomana, Nada, and Nour.
- `assets/backgrounds/` — Landing, story, and room backgrounds.
- `assets/animations/` — Optional character and interface animations.
- `assets/sounds/` — Optional sound effects and background audio.

## Implementation guidance
Build one file at a time. Start with the HTML shell and shared CSS, then the app state/navigation, then the story/team flow, timer/scoring/code validation, and finally each room module individually. Test each step before moving on.
