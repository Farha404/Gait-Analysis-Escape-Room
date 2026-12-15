# Game Architecture

## 1. Architecture style

A small client-side, multi-page-feeling single-page application (SPA) built with **HTML, CSS, and vanilla JavaScript**. It runs in one browser on one laptop. No backend or database is required for the initial version.

The HTML provides the app shell and screen containers. CSS handles layout, room-specific styling, character art, and responsive behavior. JavaScript modules own navigation, story/team setup, timer state, scoring, room content, and code validation.

## 2. High-level component map

```text
index.html
  ├── Landing / Story / Team / Game / Completion / Game Over screens
  ├── css/
  │    ├── style.css       Shared layout and components
  │    ├── story.css       Story and team setup screens
  │    └── rooms.css       Room and puzzle presentation
  └── js/
       ├── app.js          App entry point and screen navigation
       ├── story.js        Story sequence
       ├── team.js         Team name/setup and team-derived code
       ├── timer.js        20-minute countdown
       ├── scoring.js      Room points and penalties
       ├── codes.js        Room-code validation and attempt tracking
       └── rooms/
            ├── room1.js   Multiple-choice room
            ├── room2.js   True/False room
            ├── room3.js   Arrange-in-order room
            ├── room4.js   Matching room
            └── room5.js   Clinical-case room
```

## 3. Screen and game flow

### Landing
- Presents the game title and a Start action.
- Start moves to the story screen.

### Story
- Introduces the scenario and characters.
- The story is completed before the timer begins.

### Team setup
- Collects the team details needed by the game.
- The team derives/creates its own team code.
- The team code is entered as part of the agreed game flow.
- Starting the actual room challenge starts the 20-minute timer.

### Rooms
- Rooms are played in sequence: 1 → 2 → 3 → 4 → 5.
- Each room has its own interaction format and awards up to 30 points.
- After completing a room, the player enters that room's unlock code.
- A correct code advances to the next room while retaining the current score.
- No correctness feedback or hints are displayed.

### Completion
- Reached after the correct code is entered for the final room.
- Displays completion state and final score out of 150.

### Game Over
- Triggered when the third incorrect room-code attempt is made.
- Displays Game Over and allows a full restart.

## 4. Room formats

| Room | Interaction format | Suggested module |
|---|---|---|
| 1 | Multiple-choice questions | `js/rooms/room1.js` |
| 2 | True / False | `js/rooms/room2.js` |
| 3 | Arrange items in the correct order | `js/rooms/room3.js` |
| 4 | Matching pairs | `js/rooms/room4.js` |
| 5 | Clinical cases | `js/rooms/room5.js` |

Room 2 follows the same overall presentation and progression pattern as Room 1, while using True/False questions instead of multiple-choice questions.

## 5. State model

Keep one central game state in the app layer. Suggested fields:

```js
const gameState = {
  currentScreen: "landing",
  currentRoom: 1,
  teamName: "",
  teamCode: "",
  score: 0,
  roomScores: [0, 0, 0, 0, 0],
  incorrectCodeAttempts: 0,
  timeRemainingSeconds: 20 * 60,
  timerStarted: false,
  completed: false
};
```

Room modules should report their result to the app/scoring layer rather than independently changing navigation or the global timer.

## 6. Responsibilities and boundaries

- `app.js` owns the central state and transitions between screens.
- `team.js` owns team setup and team-derived code handling.
- `timer.js` owns countdown behavior and timeout handling.
- `scoring.js` owns room awards, penalties, and final score calculation.
- `codes.js` validates entered room codes, tracks incorrect attempts, and signals advance/Game Over.
- Each `roomN.js` owns only that room's content, rendering, and answer interaction.
- CSS files own appearance; avoid putting styling logic in JavaScript.

## 7. Suggested event flow

```text
Story finished
   ↓
Team setup / team code
   ↓
Start game → timer starts at 20:00
   ↓
Room N completed → award up to 30 points
   ↓
Enter room unlock code
   ├── Correct → next room
   │               └── after Room 5 → Completion screen
   └── Incorrect → subtract 10 points
                    ├── attempts 1–2 → remain on current code screen
                    └── attempt 3 → Game Over / Restart
```

## 8. Deployment

Because the initial architecture is static HTML/CSS/JavaScript, it can be deployed to a static hosting service. Keep asset paths relative, avoid machine-specific paths, and test the complete flow from the deployed URL. No server is needed unless later requirements introduce shared sessions, remote teams, or persistent online results.
