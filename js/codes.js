/* ==========================================================
   codes.js - The five room codes
   ----------------------------------------------------------
   Used by app.js:
     Codes.check(roomNumber, enteredText) -> true or false

   The codes are NEVER shown to the player. The team works each
   one out from its own answers. All codes are option letters.

   HOW EACH CODE IS DERIVED (the room files must follow this):

   Room 1: the seven answer letters in order.         C D B B A D C
   Room 2: A = True, B = False, in question order.    A B A B B
   Room 3: every phase card shows a fixed letter tag. The code is
           the tags read in the correct phase order:
             Initial contact  = D     Pre-swing      = A
             Loading response = F     Initial swing  = G
             Mid stance       = B     Mid swing      = C
             Terminal stance  = H     Terminal swing = E
           Correct order D F B H A G C E.
   Room 4: every dropdown offers these lettered options:
             A) 38%       B) 75%-87%     C) 2%-12%
             D) 12%       E) 50%-62%
           Loading response -> C, Pre-swing -> E, Mid swing -> B,
           Initial double stance -> D, Swing phase -> A.   C E B D A
   Room 5: the three answer letters in order.         C A C
   ========================================================== */

const Codes = {

  ROOM_CODES: {
    1: "CDBBADC",
    2: "ABABB",
    3: "DFBHAGCE",
    4: "CEBDA",
    5: "CAC"
  },

  /* Remove spaces and dashes, and make everything capital letters */
  clean(text) {
    return String(text).toUpperCase().replace(/[\s\-]/g, "");
  },

  /* Is the entered text the correct code for this room? */
  check(roomNumber, enteredText) {
    const correct = this.ROOM_CODES[roomNumber];
    if (!correct) return false;
    return this.clean(enteredText) === correct;
  }
};