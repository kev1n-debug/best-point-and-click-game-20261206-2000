// The Last Lantern — game state: what Mira carries, what the lamp holds, and reset.

const GameState = {
  // Fresh state for a new game. The lamp starts dark: no wick, no oil, unlit.
  fresh() {
    return {
      hasOil: false,
      hasWick: false,
      hasMatches: false,
      wickSeated: false,
      oilFilled: false,
      lit: false,
      catPetted: false,
      cupboardOpen: false,
      mantelTaken: false,
      selectedItem: null,
      miraHintStep: 0,
    };
  },

  // The lamp only wakes when the chain is complete, in story order:
  // wick seated, then oil poured, then a match struck.
  canLight(state) {
    return state.wickSeated && state.oilFilled && state.hasMatches;
  },

  // Reset in place so every module keeps pointing at the same object.
  reset(state) {
    const fresh = GameState.fresh();
    for (const key of Object.keys(fresh)) state[key] = fresh[key];
    return state;
  },
};
