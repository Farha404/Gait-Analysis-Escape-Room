/* ==========================================================
   team.js - Team creation screen
   ----------------------------------------------------------
   Asks for a team name only. When the name is valid it calls
   Game.startMission(teamName), which starts the 20-minute timer.
   ========================================================== */

const Team = {

  MAX_LENGTH: 30,

  init() {
    this.input = document.getElementById("team-name");
    this.error = document.getElementById("team-error");
    this.button = document.getElementById("btn-start-mission");

    this.button.addEventListener("click", () => this.submit());

    // Pressing Enter in the text box also starts the mission
    this.input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") this.submit();
    });

    // Hide the error as soon as the team starts typing
    this.input.addEventListener("input", () => {
      this.error.classList.add("hidden");
    });
  },

  submit() {
    // Remove extra spaces at the start, end and in the middle
    const name = this.input.value.trim().replace(/\s+/g, " ");

    if (name === "") {
      this.error.textContent = "Please enter a team name.";
      this.error.classList.remove("hidden");
      this.input.focus();
      return;
    }

    this.error.classList.add("hidden");
    Game.startMission(name.slice(0, this.MAX_LENGTH));
  }
};

document.addEventListener("DOMContentLoaded", () => Team.init());