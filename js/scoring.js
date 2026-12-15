/* ==========================================================
   scoring.js - Points and code-attempt rules
   ----------------------------------------------------------
   Used by app.js:
     Scoring.startRoom()      -> room starts with 30 points, 0 attempts used
     Scoring.wrongAttempt()   -> deducts 10 points, counts the attempt
                                 returns { gameOver, attemptsLeft, roomPoints }
     Scoring.completeRoom()   -> adds the room's points to the total score

   Rules (from the specification):
     - Each room is worth 30 points.
     - Each wrong ROOM CODE costs 10 points (wrong quiz answers cost nothing).
     - Three wrong codes in the same room = Game Over.
     - Maximum total: 150. Minimum for finishing all rooms: 50.
   ========================================================== */

const Scoring = {

  /* New room: full points, no attempts used */
  startRoom() {
    const s = Game.state;
    s.roomPoints = Game.POINTS_PER_ROOM;
    s.attemptsUsed = 0;
  },

  /* A wrong code was entered */
  wrongAttempt() {
    const s = Game.state;

    s.attemptsUsed += 1;
    s.roomPoints = Math.max(0, s.roomPoints - Game.PENALTY_PER_WRONG_CODE);

    const attemptsLeft = Game.MAX_ATTEMPTS - s.attemptsUsed;

    return {
      gameOver: attemptsLeft <= 0,   // third wrong code
      attemptsLeft: attemptsLeft,
      roomPoints: s.roomPoints
    };
  },

  /* The correct code was entered: keep the room's remaining points */
  completeRoom() {
    const s = Game.state;

    s.roomScores.push(s.roomPoints);
    s.totalScore += s.roomPoints;

    return s.totalScore;
  }
};