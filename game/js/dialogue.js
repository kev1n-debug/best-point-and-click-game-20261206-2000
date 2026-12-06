// The Last Lantern — every dialogue line in the game, and the one line the bar shows.
// Speakers: Mira, Biscuit, Narrator. No placeholder text anywhere.

const Dialogue = {
  lines: {
    opening: {
      speaker: "Narrator",
      text: "Greyhook lighthouse is dark, and the Merryweather comes at midnight. Light the lamp, Mira.",
    },
    lanternDark: {
      speaker: "Mira",
      text: "The lamp is dark. No wick, no oil — and my matches are on the mantel.",
    },
    lanternWickOnly: {
      speaker: "Mira",
      text: "The wick is seated. Now the lamp needs oil.",
    },
    lanternOiled: {
      speaker: "Mira",
      text: "Wick in, oil in. One match and the lamp wakes.",
    },
    wickSeated: {
      speaker: "Mira",
      text: "The wick is seated. It fits the burner like it was made for it.",
    },
    oilPoured: {
      speaker: "Mira",
      text: "The reservoir gurgles full. Careful — not a drop to waste.",
    },
    oilNeedsWick: {
      speaker: "Mira",
      text: "The lamp needs its wick first — oil would only spill.",
    },
    oilAlready: {
      speaker: "Mira",
      text: "The reservoir is already full.",
    },
    wickAlready: {
      speaker: "Mira",
      text: "The wick is already seated.",
    },
    matchesTooSoon: {
      speaker: "Mira",
      text: "Nothing to burn yet — the lamp needs a wick and oil first.",
    },
    matchesWickOnly: {
      speaker: "Mira",
      text: "A match now would only singe the wick. Oil first.",
    },
    lampLit: {
      speaker: "Narrator",
      text: "The lamp catches! Gold spills across the cottage — and far out at sea, the Merryweather's horn answers.",
    },
    cupboardOil: {
      speaker: "Mira",
      text: "The oil can — good, it's still half full.",
    },
    cupboardAgain: {
      speaker: "Mira",
      text: "The cupboard holds only jars of jam and dried lavender now.",
    },
    cupboardWrong: {
      speaker: "Mira",
      text: "The cupboard is for keeping things, not for using them.",
    },
    catFirst: {
      speaker: "Narrator",
      text: "Biscuit doesn't budge. Something small and white is tucked under his paw.",
    },
    catPet: {
      speaker: "Narrator",
      text: "Biscuit stretches, yawns, and leaves a spare wick on the rug.",
    },
    catPetted: {
      speaker: "Mira",
      text: "Biscuit purrs. He knows he helped.",
    },
    catOil: {
      speaker: "Mira",
      text: "Biscuit glares. Not funny.",
    },
    catWick: {
      speaker: "Mira",
      text: "Biscuit sniffs the wick. He already gave you one.",
    },
    catMatches: {
      speaker: "Mira",
      text: "Biscuit flicks his tail. No fire near the cat.",
    },
    mantelMatches: {
      speaker: "Mira",
      text: "Matches, dry as bone. One should do.",
    },
    mantelAgain: {
      speaker: "Mira",
      text: "The mantel is bare now — only a soot smudge where the matches were.",
    },
    windowLook: {
      speaker: "Mira",
      text: "The Merryweather's lanterns are on the horizon. Midnight, no later.",
    },
    windowLit: {
      speaker: "Mira",
      text: "There she is — turning for the harbor. We did it.",
    },
    windowWick: {
      speaker: "Mira",
      text: "The wick belongs in the lamp, not the window.",
    },
    windowOil: {
      speaker: "Mira",
      text: "Oil on the window would only smear the glass.",
    },
    windowMatches: {
      speaker: "Mira",
      text: "A match by the window would blow out in the sea wind.",
    },
    miraOilHint: {
      speaker: "Mira",
      text: "Biscuit is hiding something white under his paw. Go on — pet him.",
    },
    miraWickHint: {
      speaker: "Mira",
      text: "The wick first, then oil, then a match.",
    },
    miraOilNext: {
      speaker: "Mira",
      text: "The wick is seated. The oil can is in the cupboard.",
    },
    miraMatchNext: {
      speaker: "Mira",
      text: "Wick in, oil in. The matches are on the mantel.",
    },
    miraLit: {
      speaker: "Mira",
      text: "Greyhook keeps its promise. The boat is safe.",
    },
    miraWrong: {
      speaker: "Mira",
      text: "Mira shakes her head. That won't help the lamp.",
    },
    noUseHere: {
      speaker: "Mira",
      text: "That doesn't work here.",
    },
  },

  // Show one line in the dialogue bar. The bar always shows exactly one line.
  say(key) {
    const line = Dialogue.lines[key];
    const speakerEl = document.getElementById("speaker");
    const lineEl = document.getElementById("line");
    speakerEl.textContent = line.speaker;
    lineEl.textContent = line.text;
    return line;
  },
};
