/* ==========================================================
   multiplayer.js - Many teams, one start, live leaderboard
   Host page:  your-site-address/?host
   Team pages: your-site-address (type the Game PIN)
   It adds to the game without rewriting the other files.
   ========================================================== */
(() => {
  const BROKER = "wss://broker.emqx.io:8084/mqtt"; // free public relay
  const LIB = "https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js";

  const params = new URLSearchParams(location.search);
  const isHost = params.has("host");
  let client = null, pin = "", base = "";
  let teams = {}, started = false, hostSeen = false;
  let me = null;   // this laptop's team

  const $ = id => document.getElementById(id);
  const make = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  /* ---------- connection ---------- */
  const library = new Promise((ok, fail) => {
    const s = make("script");
    s.src = LIB; s.onload = ok; s.onerror = fail;
    document.head.appendChild(s);
  });

  async function connect(newPin) {
    await library;
    if (client) client.end(true);
    pin = newPin; base = "lockedlab-aiu/" + pin + "/";
    teams = {}; started = false; hostSeen = false;
    client = mqtt.connect(BROKER, { connectTimeout: 8000 });
    client.on("message", onMessage);
    await new Promise((ok, fail) => {
      const t = setTimeout(() => fail(new Error("timeout")), 9000);
      client.once("connect", () => {
        clearTimeout(t);
        client.subscribe(base + "#", { qos: 1 }, ok);
      });
    });
  }

  const send = (topic, data) =>
    client.publish(base + topic, JSON.stringify(data), { qos: 1, retain: true });

  function onMessage(topic, payload) {
    let data;
    try { data = JSON.parse(payload.toString()); } catch { return; }
    const key = topic.slice(base.length);
    if (key === "host") hostSeen = true;
    if (key === "start") { started = true; begin(); }
    if (key.startsWith("team/")) teams[key.slice(5)] = data;
    render();
  }

  /* ---------- leaderboard ---------- */
  const clock = ms => {
    const s = Math.floor(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };

  function render() {
    const list = Object.values(teams).sort((a, b) =>
      (b.score - a.score) || ((a.time ?? Infinity) - (b.time ?? Infinity)));

    document.querySelectorAll(".mp-board").forEach(board => {
      board.textContent = "";
      const table = make("table");
      const row = (cells, tag) => {
        const tr = make("tr");
        cells.forEach(c => tr.appendChild(make(tag, "", c)));
        table.appendChild(tr);
      };
      row(["#", "Team", "Score", "Time", "Status"], "th");
      list.forEach((t, i) => row([
        i + 1, t.name, t.score,
        t.time == null ? "--:--" : clock(t.time), t.status
      ], "td"));
      board.appendChild(table);
    });

    const start = $("mp-host-start");
    if (start) {
      start.disabled = started || list.length === 0;
      start.textContent = started ? "Game started" : "Start for all " + list.length + " team(s)";
    }
  }

  /* ---------- this team's progress ---------- */
  function report(status) {
    if (!me || !me.t0) return;
    if (status) me.status = status;
    if (status === "Escaped" || status === "Locked out") me.time = Date.now() - me.t0;
    me.score = Game.state.totalScore;
    send("team/" + me.id, { name: me.name, score: me.score, time: me.time, status: me.status });
  }

  let startOriginal;
  function begin() {
    if (!me || me.t0 || Game.state.status !== "lobby") return;
    me.t0 = Date.now();
    startOriginal(me.name);        // the normal game starts here (20:00)
    report("Playing");
  }

  async function join(name) {
    const error = $("team-error");
    const button = $("btn-start-mission");
    const fail = text => {
      error.textContent = text;
      error.classList.remove("hidden");
      button.disabled = false;
    };
    const code = $("mp-pin").value.trim();
    if (!/^\d{4}$/.test(code)) return fail("Enter the 4-digit Game PIN from your host.");

    button.disabled = true;
    try {
      await connect(code);
      await new Promise(r => setTimeout(r, 1500));   // receive what's already there
    } catch {
      return fail("Could not connect. Check the internet and try again.");
    }
    if (!hostSeen) return fail("No game found with this PIN.");
    if (started) return fail("That game has already started. Ask your host for a new PIN.");
    if (Object.values(teams).some(t => t.name.toLowerCase() === name.toLowerCase()))
      return fail("That team name is taken. Choose another.");

    button.disabled = false;
    me = { id: Math.random().toString(36).slice(2, 10), name, score: 0, time: null, status: "Waiting" };
    Game.state.status = "lobby";
    Game.state.teamName = name;
    $("mp-title").textContent = "Team " + name + " is in!";
    $("mp-note").textContent = "Waiting for the host to start the game...";
    Game.showScreen("lobby");
    send("team/" + me.id, { name, score: 0, time: null, status: me.status });
  }

  /* ---------- page setup ---------- */
  function addStyles() {
    const style = make("style");
    style.textContent =
      ".mp-board{width:100%;max-width:640px;margin:20px auto;overflow-x:auto}" +
      ".mp-board table{width:100%;border-collapse:collapse;background:#0b1220;color:#fff}" +
      ".mp-board th,.mp-board td{padding:8px 10px;border-bottom:1px solid #33415c;text-align:left}" +
      ".mp-board tr:nth-child(2) td{color:#ffd54a;font-weight:700}" +
      "#screen-lobby.active{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px}" +
      ".mp-pin{font-size:3rem;letter-spacing:.2em;font-weight:800}";
    document.head.appendChild(style);
  }

  document.addEventListener("DOMContentLoaded", () => {
    addStyles();

    const lobby = make("section", "screen");
    lobby.id = "screen-lobby";
    const title = make("h2"); title.id = "mp-title";
    const note = make("p"); note.id = "mp-note";
    lobby.append(title, note, make("div", "mp-board"));
    $("game").appendChild(lobby);

    ["victory", "gameover"].forEach(n =>
      document.querySelector("#screen-" + n + " .result-content")
        .appendChild(make("div", "mp-board")));

    // Team screen: add the PIN box
    const input = make("input");
    input.id = "mp-pin"; input.maxLength = 4; input.inputMode = "numeric";
    input.placeholder = "Game PIN"; input.autocomplete = "off";
    input.value = params.get("game") || "";
    $("btn-start-mission").before(input);
    $("btn-start-mission").textContent = "Join Game";
    document.querySelector("#screen-team p").textContent =
      "Enter your team name and Game PIN. The 20-minute countdown starts when the host starts the game.";

    // Hook into the existing game
    startOriginal = Game.startMission.bind(Game);
    Game.startMission = join;

    const after = (method, fn) => {
      const original = Game[method].bind(Game);
      Game[method] = (...args) => {
        const before = Game.state.status;
        original(...args);
        fn(before);
      };
    };
    after("loadRoom", () => report());
    after("codeAccepted", () =>
      report(Game.state.status === "finale" ? "Escaped" : undefined));
    after("gameOver", before => { if (before === "mission") report("Locked out"); });
    after("restart", () => { me = null; });

    if (isHost) hostScreen(title, note, lobby);
  });

  async function hostScreen(title, note, lobby) {
    const saved = params.get("host");
    const code = saved || String(Math.floor(1000 + Math.random() * 9000));
    history.replaceState(null, "", "?host=" + code);   // survives a refresh

    title.textContent = "Game PIN";
    note.textContent = "Connecting...";
    const start = make("button", "btn btn-primary btn-large", "Start");
    start.id = "mp-host-start"; start.disabled = true;
    note.before(make("div", "mp-pin", code));
    lobby.appendChild(start);
    Game.showScreen("lobby");

    try {
      await connect(code);
    } catch {
      note.textContent = "Could not connect. Check the internet and refresh.";
      return;
    }
    send("host", true);
    note.textContent = "Teams open " + location.origin + "/?game=" + code;
    start.addEventListener("click", () => { send("start", true); start.disabled = true; });
    render();
  }
})();
