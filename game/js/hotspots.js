// The Last Lantern — hotspot definitions: where each clickable thing sits and
// what happens when Mira clicks it, with or without an item in hand.

const Hotspots = {
  // Six hotspots, in the order the story introduces them.
  defs: {
    lantern: { label: "Lantern" },
    cupboard: { label: "Cupboard" },
    cat: { label: "Biscuit" },
    mantel: { label: "Mantel" },
    window: { label: "Window" },
    mira: { label: "Mira" },
  },

  // What a click does when no inventory item is selected.
  inspect(state, id) {
    switch (id) {
      case "lantern":
        if (state.lit) return "windowLit";
        if (state.oilFilled) return "lanternOiled";
        if (state.wickSeated) return "lanternWickOnly";
        return "lanternDark";
      case "cupboard":
        if (state.cupboardOpen) return "cupboardAgain";
        state.cupboardOpen = true;
        state.hasOil = true;
        Inventory.refresh();
        return "cupboardOil";
      case "cat":
        if (state.catPetted) return "catPetted";
        if (!state.hasOil) return "catFirst";
        state.catPetted = true;
        state.hasWick = true;
        Inventory.refresh();
        return "catPet";
      case "mantel":
        if (state.mantelTaken) return "mantelAgain";
        state.mantelTaken = true;
        state.hasMatches = true;
        Inventory.refresh();
        return "mantelMatches";
      case "window":
        return state.lit ? "windowLit" : "windowLook";
      case "mira":
        return Hotspots.miraHint(state);
      default:
        return "noUseHere";
    }
  },

  // Mira's hint follows the puzzle: it always names the next step.
  miraHint(state) {
    if (state.lit) return "miraLit";
    if (state.oilFilled) return "miraMatchNext";
    if (state.wickSeated) return "miraOilNext";
    if (state.hasOil && !state.hasWick) return "miraOilHint";
    return "miraWickHint";
  },

  // What a click does when an inventory item is selected: each item has
  // exactly one right target, and every wrong use answers in story.
  useItem(state, item, id) {
    if (id === "lantern") return Hotspots.useOnLantern(state, item);
    if (id === "cat") {
      if (item === "oil") return "catOil";
      if (item === "wick") return "catWick";
      return "catMatches";
    }
    if (id === "window") {
      if (item === "wick") return "windowWick";
      if (item === "oil") return "windowOil";
      return "windowMatches";
    }
    if (id === "cupboard") return "cupboardWrong";
    if (id === "mira") return "miraWrong";
    return "noUseHere";
  },

  // The puzzle chain, in order: wick, then oil, then the match that lights it.
  useOnLantern(state, item) {
    if (item === "wick") {
      if (state.wickSeated) return "wickAlready";
      state.wickSeated = true;
      state.hasWick = false;
      state.selectedItem = null;
      Inventory.refresh();
      return "wickSeated";
    }
    if (item === "oil") {
      if (state.oilFilled) return "oilAlready";
      if (!state.wickSeated) return "oilNeedsWick";
      state.oilFilled = true;
      state.hasOil = false;
      state.selectedItem = null;
      Inventory.refresh();
      return "oilPoured";
    }
    // Matches: only a wicked and oiled lamp can catch.
    if (!state.wickSeated || !state.oilFilled) {
      if (state.wickSeated) return "matchesWickOnly";
      return "matchesTooSoon";
    }
    state.hasMatches = false;
    state.selectedItem = null;
    state.lit = true;
    Inventory.refresh();
    return "lampLit";
  },

  // One entry point for every hotspot click: use the selected item, or inspect.
  click(state, id) {
    let key;
    if (state.selectedItem) {
      key = Hotspots.useItem(state, state.selectedItem, id);
    } else {
      key = Hotspots.inspect(state, id);
    }
    Dialogue.say(key);
    if (state.lit) Main.onLit();
    return key;
  },
};
