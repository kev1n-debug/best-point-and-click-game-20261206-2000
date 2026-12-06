// The Last Lantern — the satchel: three SVG item icons, select to use, use on a hotspot.
// Items: oil can, wick, matches. Each has exactly one right target.

const Inventory = {
  // Item definitions: id, name, and a small hand-drawn SVG icon (no files, no network).
  items: {
    oil: {
      name: "Oil can",
      svg: '<svg viewBox="0 0 64 64" role="img" aria-label="Oil can"><path d="M14 30h26l6 22H14z" fill="#c9a24a" stroke="#6b4d12" stroke-width="2"/><path d="M40 34l14-12 3 5-13 11z" fill="#c9a24a" stroke="#6b4d12" stroke-width="2"/><path d="M14 30a8 8 0 0 1 8-8h4v8z" fill="#a67c2e" stroke="#6b4d12" stroke-width="2"/><circle cx="27" cy="42" r="5" fill="#3a2a08"/></svg>',
    },
    wick: {
      name: "Wick",
      svg: '<svg viewBox="0 0 64 64" role="img" aria-label="Wick"><path d="M20 50C14 34 30 26 26 12c8 4 4 12 10 16s14 2 10 14-12 14-26 8z" fill="#f5efe0" stroke="#8a7f63" stroke-width="2"/><path d="M28 48c-2-8 6-12 6-20" fill="none" stroke="#b9a986" stroke-width="2"/></svg>',
    },
    matches: {
      name: "Matches",
      svg: '<svg viewBox="0 0 64 64" role="img" aria-label="Matches"><rect x="12" y="22" width="40" height="24" rx="3" fill="#7a4a2b" stroke="#4a2a14" stroke-width="2"/><rect x="12" y="22" width="12" height="24" rx="3" fill="#5d3a22" stroke="#4a2a14" stroke-width="2"/><path d="M30 30l14-12" stroke="#e8c98a" stroke-width="3"/><circle cx="46" cy="16" r="3" fill="#d94f2a"/><path d="M34 36l12-10" stroke="#e8c98a" stroke-width="3"/><circle cx="48" cy="24" r="3" fill="#d94f2a"/></svg>',
    },
  },

  // The order the satchel shows items in.
  order: ["oil", "wick", "matches"],

  // Rebuild the three slots from the state: held items show their icon, the rest stay empty.
  refresh() {
    const slots = document.getElementById("slots");
    slots.innerHTML = "";
    for (const id of Inventory.order) {
      const held = Main.state["has" + id[0].toUpperCase() + id.slice(1)];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "slot" + (held ? "" : " empty");
      button.dataset.item = id;
      if (held) {
        button.innerHTML = Inventory.items[id].svg;
        button.setAttribute("aria-label", Inventory.items[id].name + " — click to select");
        button.addEventListener("click", () => Inventory.select(id));
      } else {
        button.setAttribute("aria-label", "Empty slot");
        button.disabled = true;
      }
      if (Main.state.selectedItem === id) button.classList.add("selected");
      slots.appendChild(button);
    }
  },

  // Click an item to select it (click again to put it back); Escape deselects.
  select(id) {
    Main.state.selectedItem = Main.state.selectedItem === id ? null : id;
    Inventory.refresh();
    const hotspots = document.querySelectorAll(".hotspot");
    for (const hotspot of hotspots) {
      hotspot.classList.toggle("using", Main.state.selectedItem !== null);
    }
  },

  // Keyboard: 1, 2, 3 select oil, wick, matches when held.
  selectByKey(key) {
    const index = { 1: 0, 2: 1, 3: 2 }[key];
    if (index === undefined) return;
    const id = Inventory.order[index];
    if (Main.state["has" + id[0].toUpperCase() + id.slice(1)]) Inventory.select(id);
  },
};
