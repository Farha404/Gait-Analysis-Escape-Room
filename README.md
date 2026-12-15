# Game Architecture Package

This ZIP contains the agreed architecture and a clean starter folder structure for the browser-based educational escape-room game.

## Project at a glance
- **Platform:** Browser-based website
- **Technology:** HTML, CSS, vanilla JavaScript
- **Deployment target:** Static website hosting
- **Play setup:** One laptop
- **Language:** English
- **Visual style:** 2D characters and room backgrounds
- **Characters:** Noureen, Nadine, Jomana, Nada, and Nour (lab coats)
- **Game duration:** 20-minute countdown, started after the story/team-creation stage

## Game flow
1. Landing / start screen
2. Story introduction
3. Team creation; the team derives its own team code
4. Start the 20-minute timer
5. Complete Rooms 1–5 in order
6. Enter the room code to unlock the next room
7. After the final correct code, show the completion screen and final score

## Scoring rules
- Each room is worth **30 points**.
- Maximum room points: **150**.
- Each incorrect room-code attempt deducts **10 points**.
- The **third incorrect code attempt** causes Game Over and offers a restart.
- A correct code unlocks the next room and preserves the remaining score.
- Do not show correctness feedback or hints after answers (per the agreed requirement).

See `docs/ARCHITECTURE.md` for the detailed architecture and `docs/FILE_GUIDE.md` for responsibilities of each file.
