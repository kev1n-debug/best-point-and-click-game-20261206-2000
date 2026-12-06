// The Last Lantern — init, wiring, the win sequence, play again, and the
// screenshot states the maker drives with ?shot= (start, cat, lit, inventory).

const Main = {
  state: GameState.fresh(),

  // Scale the fixed 1280x720 stage to fit any desktop window, keeping its shape.
  fitStage() {
    const stage = document.getElementById("stage");
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.transform = "scale(" + scale + ")";
  },

  // The win sequence: brighten the scene, show the banner, mark the stage lit.
  onLit() {
    const stage = document.getElementById("stage");
    stage.classList.remove("unlit");
    stage.classList.add("lit");
    document.getElementById("winBanner").hidden = false;
  },

  // Play again: fresh state, dark room, banner away, opening line back.
  playAgain() {
    GameState.reset(Main.state);
    const stage = document.getElementById("stage");
    stage.classList.remove("lit");
    stage.classList.add("unlit");
    document.getElementById("winBanner").hidden = true;
    Inventory.refresh();
    Dialogue.say("opening");
  },

  // Screenshot states (?shot=): the same states normal play reaches, set at once.
  // start — the dark room and the opening line.
  // cat — Biscuit petted, the wick in the satchel, his line on screen.
  // lit — the lamp lit, beam sweeping, win banner up.
  // inventory — all three items held, Mira watching the horizon.
  applyShot(shot) {
    const stage = document.getElementById("stage");
    // Freeze animation only for the staged screenshot states, so each shot
    // shows its final state at once. Normal play keeps its transitions.
    if (shot === "cat" || shot === "lit" || shot === "inventory") {
      stage.classList.add("no-anim");
    }
    if (shot === "cat") {
      Main.state.hasOil = true;
      Main.state.hasWick = true;
      Main.state.catPetted = true;
      Main.state.cupboardOpen = true;
      Inventory.refresh();
      Dialogue.say("catPet");
    } else if (shot === "lit") {
      Main.state.hasMatches = false;
      Main.state.wickSeated = true;
      Main.state.oilFilled = true;
      Main.state.catPetted = true;
      Main.state.lit = true;
      Inventory.refresh();
      Dialogue.say("lampLit");
      Main.onLit();
    } else if (shot === "inventory") {
      Main.state.hasOil = true;
      Main.state.hasWick = true;
      Main.state.hasMatches = true;
      Main.state.catPetted = true;
      Main.state.cupboardOpen = true;
      Main.state.mantelTaken = true;
      Inventory.refresh();
      Dialogue.say("windowLook");
    } else {
      Dialogue.say("opening");
    }
  },

  init() {
    Main.fitStage();
    window.addEventListener("resize", Main.fitStage);

    const hotspots = document.querySelectorAll(".hotspot");
    for (const hotspot of hotspots) {
      hotspot.addEventListener("click", () => {
        Hotspots.click(Main.state, hotspot.dataset.hotspot);
      });
    }
    document.getElementById("playAgain").addEventListener("click", Main.playAgain);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        Main.state.selectedItem = null;
        Inventory.refresh();
      } else if (event.key >= "1" && event.key <= "3") {
        Inventory.selectByKey(event.key);
      }
    });

    Inventory.refresh();
    const shot = new URLSearchParams(window.location.search).get("shot");
    Main.applyShot(shot || "start");
  },
};

Main.init();
