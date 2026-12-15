/* ==========================================================
   room5.js - Room 5: Clinical Scenarios (3 questions)
   ----------------------------------------------------------
   The team's door code is its three answer letters, in order.
   Correct code: C A C  (see codes.js)
   No feedback is shown on individual answers.
   ========================================================== */

(function () {

  const QUESTIONS = [
    {
      text: "\u201CMy body weight is directly over the supporting lower extremity, the body progresses over a single, stable limb.\u201D Which phase am I in?",
      options: [
        "Initial contact",
        "Loading response",
        "Mid stance",
        "Pre-swing"
      ]
    },
    {
      text: "\u201CMy foot is flat on the ground and weight is rapidly transferred onto the outstretched limb and this phase is called first period of double limb support.\u201D Which phase am I in?",
      options: [
        "Loading response",
        "Pre-swing",
        "Terminal stance",
        "Initial swing"
      ]
    },
    {
      text: "\u201CMy left heel has just touched the floor, but my right foot has not left the ground yet.\u201D In which phase is my right limb, and which period of double limb support is this?",
      options: [
        "Loading response, first double limb support",
        "Terminal stance, single limb support",
        "Pre-swing, second double limb support",
        "Initial swing, single limb support"
      ]
    }
  ];

  const LETTERS = ["A", "B", "C", "D"];

  Game.registerRoom(5, {
    title: "Clinical Scenarios",
    instructions: "Read each clinical scenario and choose the correct answer. Your door code is made from your answers, in order.",

    render(container) {
      container.innerHTML = "";

      QUESTIONS.forEach((question, qIndex) => {
        const card = document.createElement("div");
        card.className = "question-card";

        const number = document.createElement("span");
        number.className = "question-number";
        number.textContent = "Scenario " + (qIndex + 1) + " of " + QUESTIONS.length;
        card.appendChild(number);

        const text = document.createElement("p");
        text.className = "question-text";
        text.textContent = question.text;
        card.appendChild(text);

        const list = document.createElement("div");
        list.className = "options-list";

        question.options.forEach((optionText, oIndex) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "option-btn";
          button.setAttribute("aria-pressed", "false");

          const letter = document.createElement("span");
          letter.className = "option-letter";
          letter.textContent = LETTERS[oIndex];

          const label = document.createElement("span");
          label.textContent = optionText;

          button.appendChild(letter);
          button.appendChild(label);

          // Choose this option (and un-choose the others in this question)
          button.addEventListener("click", () => {
            list.querySelectorAll(".option-btn").forEach(b => {
              b.classList.remove("selected");
              b.setAttribute("aria-pressed", "false");
            });
            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");
          });

          list.appendChild(button);
        });

        card.appendChild(list);
        container.appendChild(card);
      });
    }
  });

})();