/* ==========================================================
   room3.js - Room 3: Arrange the Correct Phases
   ----------------------------------------------------------
   The team arranges the eight gait-cycle phases in order.
   Every phase card has a fixed letter tag. The door code is
   the tags, read in the team's current order.
   Correct order: D F B H A G C E  (see codes.js)
   No feedback is shown while arranging.
   ========================================================== */

(function () {

  /* Letter tag for every phase (must match the comment in codes.js) */
  const TAGS = {
    "Initial contact":  "D",
    "Loading response": "F",
    "Mid stance":       "B",
    "Terminal stance":  "H",
    "Pre-swing":        "A",
    "Initial swing":    "G",
    "Mid swing":        "C",
    "Terminal swing":   "E"
  };

  /* The scrambled order the team starts with */
  const START_ORDER = [
    "Mid swing",
    "Pre-swing",
    "Initial contact",
    "Terminal swing",
    "Loading response",
    "Initial swing",
    "Terminal stance",
    "Mid stance"
  ];

  let current = [];      // the phases in the team's current order
  let dragIndex = null;  // which card is being dragged
  let list = null;       // the <ul> element

  /* Move the card at position "from" to position "to" */
  function moveTo(from, to) {
    if (to < 0 || to >= current.length || from === to) return;
    const item = current.splice(from, 1)[0];
    current.splice(to, 0, item);
    draw();
  }

  /* Draw all eight cards in the current order */
  function draw(focusIndex, focusDir) {
    list.innerHTML = "";

    current.forEach((name, i) => {
      const li = document.createElement("li");
      li.className = "order-item";
      li.draggable = true;

      // Position number (1-8)
      const position = document.createElement("span");
      position.className = "order-position";
      position.textContent = i + 1;

      // Drag handle
      const grip = document.createElement("span");
      grip.className = "order-grip";
      grip.setAttribute("aria-hidden", "true");
      grip.textContent = "\u22EE\u22EE";

      // Letter tag
      const tag = document.createElement("span");
      tag.className = "option-letter";
      tag.textContent = TAGS[name];

      // Phase name
      const label = document.createElement("span");
      label.className = "order-label";
      label.textContent = name;

      // Up / down buttons
      const controls = document.createElement("div");
      controls.className = "order-controls";

      const up = document.createElement("button");
      up.type = "button";
      up.className = "order-move";
      up.dataset.dir = "up";
      up.textContent = "\u25B2";
      up.setAttribute("aria-label", "Move " + name + " up");
      up.disabled = (i === 0);
      up.addEventListener("click", () => moveWithFocus(i, i - 1, "up"));

      const down = document.createElement("button");
      down.type = "button";
      down.className = "order-move";
      down.dataset.dir = "down";
      down.textContent = "\u25BC";
      down.setAttribute("aria-label", "Move " + name + " down");
      down.disabled = (i === current.length - 1);
      down.addEventListener("click", () => moveWithFocus(i, i + 1, "down"));

      controls.appendChild(up);
      controls.appendChild(down);

      // Drag and drop
      li.addEventListener("dragstart", (event) => {
        dragIndex = i;
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", String(i));
        li.classList.add("dragging");
      });

      li.addEventListener("dragover", (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        li.classList.add("drag-over");
      });

      li.addEventListener("dragleave", () => {
        li.classList.remove("drag-over");
      });

      li.addEventListener("drop", (event) => {
        event.preventDefault();
        if (dragIndex !== null && dragIndex !== i) {
          moveTo(dragIndex, i);
        }
        dragIndex = null;
      });

      li.addEventListener("dragend", () => {
        dragIndex = null;
        list.querySelectorAll(".dragging, .drag-over").forEach(el => {
          el.classList.remove("dragging", "drag-over");
        });
      });

      li.appendChild(position);
      li.appendChild(grip);
      li.appendChild(tag);
      li.appendChild(label);
      li.appendChild(controls);
      list.appendChild(li);
    });

    // Keep keyboard focus on the card that was just moved
    if (focusIndex !== undefined) {
      const item = list.children[focusIndex];
      if (item) {
        let button = item.querySelector('.order-move[data-dir="' + focusDir + '"]');
        if (!button || button.disabled) {
          button = item.querySelector(".order-move:not(:disabled)");
        }
        if (button) button.focus();
      }
    }
  }

  function moveWithFocus(from, to, dir) {
    if (to < 0 || to >= current.length) return;
    const item = current.splice(from, 1)[0];
    current.splice(to, 0, item);
    draw(to, dir);
  }

  Game.registerRoom(3, {
    title: "Arrange the Correct Phases",
    instructions: "Put the eight gait-cycle phases in the correct order, from first to last. Drag the cards or use the arrow buttons. Your door code is made from the letter tags, in your order.",

    render(container) {
      container.innerHTML = "";

      const help = document.createElement("p");
      help.className = "order-help";
      help.textContent = "Drag a card to a new position, or use \u25B2 and \u25BC.";
      container.appendChild(help);

      list = document.createElement("ul");
      list.className = "order-list";
      container.appendChild(list);

      current = START_ORDER.slice();
      dragIndex = null;
      draw();
    },

    /* app.js calls this to fill the keypad: the letter tags in order */
    getCode() {
      return current.map(name => TAGS[name]).join("");
    }
  });

})();