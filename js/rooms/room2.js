/* ==========================================================
   room2.js - Room 2: True or False (5 statements)
   ----------------------------------------------------------
   Each statement is answered as a multiple-choice question:
       A) True      B) False
   The team's door code is its five answer letters, in order.
   No feedback is shown on individual answers.
   ========================================================== */

(function () {

  const STATEMENTS = [
    "The swing phase has three subphases: initial swing, mid swing and terminal swing.",
    "The stance phase is about 40% of the gait cycle and the swing phase is about 60%.",
    "Loading response ends when the other foot leaves the floor (toe off).",
    "Heel off is the event that marks the beginning of pre-swing.",
    "Both feet are on the ground during mid-stance."
  ];

  const CHOICES = [
    { letter: "A", label: "True" },
    { letter: "B", label: "False" }
  ];

  Game.registerRoom(2, {
    title: "True or False",
    instructions: "Decide whether each statement is True (A) or False (B). Your door code is made from your answer letters, in order.",

    render(container) {
      container.innerHTML = "";

      STATEMENTS.forEach((statement, index) => {
        const card = document.createElement("div");
        card.className = "question-card";

        const number = document.createElement("span");
        number.className = "question-number";
        number.textContent = "Statement " + (index + 1) + " of " + STATEMENTS.length;
        card.appendChild(number);

        const text = document.createElement("p");
        text.className = "question-text";
        text.textContent = statement;
        card.appendChild(text);

        const buttons = document.createElement("div");
        buttons.className = "tf-buttons";

        CHOICES.forEach(choice => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "tf-btn";
          button.textContent = choice.letter + ") " + choice.label;
          button.setAttribute("aria-pressed", "false");

          // Choose this answer (and un-choose the other one)
          button.addEventListener("click", () => {
            buttons.querySelectorAll(".tf-btn").forEach(b => {
              b.classList.remove("selected");
              b.setAttribute("aria-pressed", "false");
            });
            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");
          });

          buttons.appendChild(button);
        });

        card.appendChild(buttons);
        container.appendChild(card);
      });
    }
  });

})();