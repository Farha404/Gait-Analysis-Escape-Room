/* ==========================================================
   story.js - Story scenes, dialogue and visual effects
   ----------------------------------------------------------
   Used by app.js:
     Story.start()              -> plays Scenes 1-3, then calls
                                   Game.showTeamCreation()
     Story.playFinale(onDone)   -> plays Scene 4, then calls onDone()
     Story.reset()              -> clears all effects and text

   Speaker names use the spellings from the character
   descriptions (Joumana, Nadeen). The dialogue text is
   exactly as supplied in the specification.
   ========================================================== */

const Story = {

  /* ---------- Who can speak ---------- */
  SPEAKERS: {
    nour:     { label: "Nour",                 character: "nour" },
    joumana:  { label: "Joumana",              character: "joumana" },
    noureen:  { label: "Noureen",              character: "noureen" },
    nadeen:   { label: "Nadeen",               character: "nadeen" },
    nada:     { label: "Nada",                 character: "nada" },
    all:      { label: "All Together",         character: "all" },
    doctor:   { label: "Responsible Doctor",   character: null },
    narrator: { label: "Narrator",             character: null }
  },

  DOCTOR_HINT: "A message appears on the computer screen. Read it, then press Next.",

  /* ---------- Scenes 1-3 (played BEFORE team creation) ----------
     fx options: blackout, red, green (true/false), doors ("visible",
     "locked", "open", "none"), doctor ("show", "success", "hide"),
     shake (true), scared (true) */
  INTRO_STEPS: [
    // Scene 1
    { who: "noureen", scene: "Scene 1: Inside the Clinic - 9:00 PM",
      text: "Finally! We're almost done with the patient's gait analysis report.",
      fx: { blackout: false, red: false, green: false, doors: "visible", doctor: "hide" } },
    { who: "nadeen",
      text: "Yes! But I'm still worried about the patient's walking pattern. Something isn't right." },
    { who: "joumana",
      text: "I agree. We need to finish this report tonight. The patient's surgery is tomorrow morning!" },
    { who: "nada",
      text: "Guys, look at the screen! Why is it suddenly turning red?!",
      fx: { red: true } },
    { who: "nour",
      text: "Wait... Did the lights just go off? And why are all the doors locked?!",
      fx: { blackout: true, red: true, doors: "locked", shake: true, scared: true } },

    // Scene 2
    { who: "narrator", scene: "Scene 2: The Mystery Begins",
      text: "The lights go out. The computer screen turns red. The laboratory doors lock. The responsible doctor appears on the computer screen.",
      fx: { blackout: true, red: true, doors: "locked", scared: true } },
    { who: "doctor",
      doctorText:
        "Welcome, specialists! You are now inside the Gait Escape Room.\n" +
        "You cannot leave until you solve five challenges about the Gait Cycle.\n" +
        "You have only 20 minutes before the patient's report is permanently deleted.\n" +
        "The patient's future is in your hands. Good luck!",
      fx: { doctor: "show", scared: true } },
    { who: "noureen",
      text: "Are you kidding me?! We're trapped?!",
      fx: { scared: true } },
    { who: "nadeen",
      text: "Five challenges? So each door must have a different question!" },
    { who: "joumana",
      text: "We don't have time to panic. We have to work together." },
    { who: "nada",
      text: "Exactly! We studied the Gait Cycle. We can do this!" },
    { who: "nour",
      text: "Then what are we waiting for? Let's open the first door!" },
    { who: "all",
      text: "Let's save the patient!" },

    // Scene 3
    { who: "narrator", scene: "Scene 3: The Escape Room Begins",
      text: "The first door opens, revealing the first challenge. The team solves the five room challenges one by one, racing against the 20-minute countdown to save the patient's report.",
      fx: { blackout: false, red: false, doors: "open", doctor: "hide" },
      nextLabel: "Create Team" }
  ],

  /* ---------- Scene 4 (played AFTER Room 5) ---------- */
  FINALE_STEPS: [
    { who: "narrator", scene: "Scene 4: The Final Escape",
      text: "The final exit is unlocked. The screen turns green and the doors unlock.",
      fx: { blackout: false, red: false, green: true, doors: "open", doctor: "hide" } },
    { who: "nour",
      text: "GUYS! The last door is OPEN!" },
    { who: "nada",
      text: "We did it! We solved all five challenges!" },
    { who: "nadeen",
      text: "Wait! Look at the screen! The patient's report is back!" },
    { who: "joumana",
      text: "That means we saved the patient's chance for surgery!" },
    { who: "noureen",
      text: "We did it together! Teamwork really makes the difference!" },
    { who: "doctor",
      doctorText:
        "Congratulations! You have successfully completed the Gait Escape Room.\n" +
        "The patient's future is safe. Never underestimate the power of teamwork and knowledge!",
      fx: { doctor: "success" } },
    { who: "all",
      text: "WE DID IT!",
      nextLabel: "See Results" }
  ],

  /* ---------- Internal state ---------- */
  el: {},
  steps: [],
  index: -1,
  onDone: null,
  typingTimer: null,
  typingEl: null,
  typingText: "",

  /* ==========================================================
     SET-UP
     ========================================================== */
  init() {
    const ids = [
      "story-stage", "fx-blackout", "fx-red-alert", "fx-green", "fx-doors",
      "story-scene-title", "doctor-panel", "doctor-text", "story-characters",
      "dialogue-box", "dialogue-speaker", "dialogue-text", "btn-story-next"
    ];
    ids.forEach(id => { this.el[id] = document.getElementById(id); });

    this.el["btn-story-next"].addEventListener("click", () => this.next());
  },

  /* ==========================================================
     PUBLIC FUNCTIONS (called by app.js)
     ========================================================== */
  start() {
    this.reset();
    this.steps = this.INTRO_STEPS;
    this.onDone = () => Game.showTeamCreation();
    this.next();
    this.el["btn-story-next"].focus();
  },

  playFinale(onDone) {
    this.reset();
    this.steps = this.FINALE_STEPS;
    this.onDone = onDone;
    this.next();
    this.el["btn-story-next"].focus();
  },

  /* Clear everything so the story can start from a clean state */
  reset() {
    this.stopTyping();
    this.steps = [];
    this.index = -1;
    this.onDone = null;

    const e = this.el;
    e["fx-blackout"].classList.remove("on");
    e["fx-red-alert"].classList.remove("on");
    e["fx-green"].classList.remove("on");
    e["fx-doors"].classList.remove("visible", "locked", "open");
    e["story-stage"].classList.remove("shake");

    e["doctor-panel"].classList.add("hidden");
    e["doctor-panel"].classList.remove("success");
    e["doctor-text"].textContent = "";

    e["story-scene-title"].textContent = "";
    e["dialogue-speaker"].textContent = "";
    e["dialogue-text"].textContent = "";
    e["dialogue-box"].removeAttribute("data-speaker");
    e["btn-story-next"].textContent = "Next";

    e["story-characters"].classList.remove("has-speaker");
    e["story-characters"].querySelectorAll(".character").forEach(c => {
      c.classList.remove("speaking", "scared");
    });
  },

  /* ==========================================================
     STEPPING THROUGH THE STORY
     ========================================================== */

  /* "Next" button: finish the typing first, then move on */
  next() {
    if (this.typingTimer !== null) {
      this.finishTyping();
      return;
    }

    this.index += 1;

    if (this.index >= this.steps.length) {
      const callback = this.onDone;
      this.onDone = null;
      if (typeof callback === "function") callback();
      return;
    }

    this.showStep(this.steps[this.index]);
  },

  showStep(step) {
    const speaker = this.SPEAKERS[step.who];
    const e = this.el;

    // Scene title
    if (step.scene) e["story-scene-title"].textContent = step.scene;

    // Visual effects
    this.applyFx(step.fx);

    // Speaker name, colour and highlighted character
    e["dialogue-speaker"].textContent = speaker.label;
    e["dialogue-box"].setAttribute("data-speaker", step.who);
    this.highlightSpeaker(speaker.character);

    // Button label
    e["btn-story-next"].textContent = step.nextLabel || "Next";

    // Text
    if (step.doctorText) {
      // Doctor message appears on the computer screen
      e["dialogue-text"].textContent = this.DOCTOR_HINT;
      this.typeInto(e["doctor-text"], step.doctorText);
    } else {
      this.popLine();
      this.typeInto(e["dialogue-text"], step.text);
    }
  },

  /* ==========================================================
     VISUAL EFFECTS
     ========================================================== */
  applyFx(fx) {
    if (!fx) fx = {};
    const e = this.el;

    // "scared" only lasts for the steps that ask for it
    e["story-characters"].querySelectorAll(".character").forEach(c => {
      c.classList.toggle("scared", !!fx.scared);
    });

    if ("blackout" in fx) e["fx-blackout"].classList.toggle("on", fx.blackout);
    if ("red" in fx)      e["fx-red-alert"].classList.toggle("on", fx.red);
    if ("green" in fx)    e["fx-green"].classList.toggle("on", fx.green);

    if ("doors" in fx) {
      e["fx-doors"].classList.remove("visible", "locked", "open");
      if (fx.doors !== "none") e["fx-doors"].classList.add(fx.doors);
    }

    if ("doctor" in fx) {
      const panel = e["doctor-panel"];
      if (fx.doctor === "hide") {
        panel.classList.add("hidden");
        panel.classList.remove("success");
        e["doctor-text"].textContent = "";
      } else {
        panel.classList.remove("hidden");
        panel.classList.toggle("success", fx.doctor === "success");
      }
    }

    if (fx.shake) {
      const stage = e["story-stage"];
      stage.classList.remove("shake");
      void stage.offsetWidth;            // restarts the animation
      stage.classList.add("shake");
      setTimeout(() => stage.classList.remove("shake"), 600);
    }
  },

  /* Highlight the character who is talking (or everyone for "all") */
  highlightSpeaker(characterKey) {
    const group = this.el["story-characters"];
    const characters = group.querySelectorAll(".character");

    characters.forEach(c => {
      const isSpeaking =
        characterKey === "all" || c.dataset.character === characterKey;
      c.classList.toggle("speaking", isSpeaking);
    });

    group.classList.toggle("has-speaker", characterKey !== null);
  },

  /* Small fade-in each time a new line appears */
  popLine() {
    const text = this.el["dialogue-text"];
    text.classList.remove("line-in");
    void text.offsetWidth;
    text.classList.add("line-in");
  },

  /* ==========================================================
     TYPEWRITER TEXT
     ========================================================== */
  typeInto(element, text) {
    this.stopTyping();

    // Show everything at once for people who prefer reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.textContent = text;
      return;
    }

    this.typingEl = element;
    this.typingText = text;
    element.textContent = "";

    let position = 0;
    this.typingTimer = setInterval(() => {
      position += 2;
      element.textContent = text.slice(0, position);
      if (position >= text.length) this.finishTyping();
    }, 20);
  },

  /* Show the full text right away */
  finishTyping() {
    if (this.typingEl) this.typingEl.textContent = this.typingText;
    this.stopTyping();
  },

  stopTyping() {
    if (this.typingTimer !== null) {
      clearInterval(this.typingTimer);
      this.typingTimer = null;
    }
    this.typingEl = null;
    this.typingText = "";
  }
};

document.addEventListener("DOMContentLoaded", () => Story.init());