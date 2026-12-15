/* ==========================================================
   room4.js - Room 4: Matching
   ----------------------------------------------------------
   The team matches each phase/event with a percentage or timing.
   Every dropdown offers the same lettered options:
       A) 38%       B) 75%-87%     C) 2%-12%
       D) 12%       E) 50%-62%
   The door code is the five chosen letters, top to bottom.
   Correct code: C E B D A  (see codes.js)
   No feedback is shown on individual choices.
   ========================================================== */

(function () {

  /* Rows, in the order they appear on screen */
  const ITEMS = [
    "Loading response",
    "Pre-swing",
    "Mid swing",
    "Initial double stance",
    "Swing phase"
  ];

  /* Dropdown options (letters must match codes.js) */
  const OPTIONS = [
    { letter: "A", text: "38%" },
    { letter: "B", text: "75%\u201387%" },
    { letter: "C", text: "2%\u201312%" },
    { letter: "D", text: "12%" },
    { letter: "E", text: "50%\u201362%" }
  ];

  let selects = [];   // the five dropdowns, top to bottom

  Game.registerRoom(4, {
    title: "Matching",
    instructions: "Match each gait phase or event with the correct percentage or timing. Your door code is made from your chosen letters, from top to bottom.",

    render(container) {
      container.innerHTML = "";
      selects = [];

      const list = document.createElement("div");
      list.className = "match-list";

      ITEMS.forEach((name, i) => {
        const row = document.createElement("div");
        row.className = "match-row";

        const label = document.createElement("label");
        label.className = "match-item";
        label.textContent = (i + 1) + ". " + name;
        label.htmlFor = "match-select-" + i;

        const select = document.createElement("select");
        select.className = "match-select";
        select.id = "match-select-" + i;

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Choose\u2026";
        select.appendChild(placeholder);

        OPTIONS.forEach(option => {
          const choice = document.createElement("option");
          choice.value = option.letter;
          choice.textContent = option.letter + ") " + option.text;
          select.appendChild(choice);
        });

        selects.push(select);
        row.appendChild(label);
        row.appendChild(select);
        list.appendChild(row);
      });

      container.appendChild(list);
    },

    /* app.js calls this to fill the keypad ("?" = not chosen yet) */
    getCode() {
      return selects.map(select => select.value || "?").join("");
    }
  });

})();