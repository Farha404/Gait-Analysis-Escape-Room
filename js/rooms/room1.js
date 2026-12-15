/* ==========================================================
   room1.js - Room 1: Multiple Choice (7 questions)
   ----------------------------------------------------------
   The team's door code is its seven answer letters, in order.
   No feedback is shown on individual answers.
   ========================================================== */

(function () {

  const QUESTIONS = [
    {
      text: "Habitual bipedal locomotion requires the central nervous system to integrate which three sensory inputs to generate appropriate motor actions?",
      options: [
        "Auditory, tactile, and thermal inputs",
        "Visual, auditory, and vestibular inputs",
        "Visual, proprioceptive, and vestibular inputs",
        "Proprioceptive, tactile, and olfactory inputs"
      ]
    },
    {
      text: "Which of the following is NOT listed among the prerequisites of normal gait?",
      options: [
        "Range of motion (ROM)",
        "Coordinated motor control",
        "Aerobic capacity",
        "Maximum ligament elasticity"
      ]
    },
    {
      text: "How does qualitative movement analysis differ from quantitative movement analysis?",
      options: [
        "It relies on mechanics and numbers and requires instrumentation",
        "It uses nonnumeric descriptions and requires no instrumentation",
        "It is performed with numerical precision using sensors",
        "It focuses on measuring distance and time in meters and seconds"
      ]
    },
    {
      text: "In a normal gait cycle, what defines the start and end of a single cycle?",
      options: [
        "Initial contact of one foot to initial contact of the opposite foot",
        "Initial contact of one foot to the next initial contact of the same (ipsilateral) foot",
        "Toe-off of one foot to initial contact of the opposite foot",
        "Heel contact to heel lift of the same foot"
      ]
    },
    {
      text: "Which subphase involves the moment when the heel just touches the floor and positions the limb with a heel rocker?",
      options: [
        "Initial contact (heel strike)",
        "Loading response (Foot flat)",
        "Mid stance",
        "Terminal stance (heel-off)"
      ]
    },
    {
      text: "Which subphase involves rapid unloading of the limb with large propulsive forces that propel the body forward into swing and the next gait cycle, with the objective of positioning the limb for swing?",
      options: [
        "Loading response (Foot flat)",
        "Mid stance",
        "Terminal stance (heel-off)",
        "Pre-swing (push-off)"
      ]
    },
    {
      text: "During which subphase does the knee extend and the limb prepare to contact the ground for initial contact?",
      options: [
        "Initial swing (Toe-off)",
        "Mid swing",
        "Late/Terminal swing",
        "Loading response (Foot flat)"
      ]
    }
  ];

  const LETTERS = ["A", "B", "C", "D"];

  Game.registerRoom(1, {
    title: "Multiple Choice",
    instructions: "Answer all seven questions. Your door code is made from your answers, in order.",

    render(container) {
      container.innerHTML = "";

      QUESTIONS.forEach((question, qIndex) => {
        const card = document.createElement("div");
        card.className = "question-card";

        const number = document.createElement("span");
        number.className = "question-number";
        number.textContent = "Question " + (qIndex + 1) + " of " + QUESTIONS.length;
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