/**
 * index.js — page initialization for index.html.
 * The shared main.js setup loads exhibition data and wires the theme selector.
 */
(async function initIndexPage() {
  "use strict";

  const descriptions = document.querySelectorAll("[data-narrative-description]");
  try {
    await Exhibition.initPage();
    descriptions.forEach((element) => {
      const id = element.dataset.narrativeDescription;
      const narrative = Exhibition.getNarrative(id);
      if (!narrative || !narrative.description) {
        console.error(`Missing narrative description: ${id}`);
        element.textContent = "The narrative description could not be loaded.";
        return;
      }
      element.innerHTML = Exhibition.formatText(narrative.description);
    });
    buildRoomPreview();
    keepHashInView();
  } catch (err) {
    console.error("Could not initialize the index page:", err);
    descriptions.forEach((element) => {
      element.textContent = "The narrative description could not be loaded.";
    });
  }
})();

/**
 * Links such as index.html#narratives are resolved before the theme stylesheet and the images have
 * finished loading, so the target ends up far from the top. Once the page has settled, scroll to it again.
 */
function keepHashInView() {
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  const scrollToTarget = () => target.scrollIntoView();
  scrollToTarget();
  window.addEventListener("load", () => setTimeout(scrollToTarget, 300), { once: true });
}

/**
 * Room preview on the museum plan (#preview-map > #preview-rooms).
 * Everything comes from rooms[] in data/items.json: mapShape (outline of the room, as percentages
 * of the plan image), title, intro and color. For every room the script draws:
 *   - a copy of the plan, clipped to the room outline, that is lifted (CSS) on hover / focus;
 *   - an invisible link over the room (to map.html?room=<room id>);
 *   - a card (title, intro, number of objects) shown on hover, focus or, on touch screens, first tap.
 */
function buildRoomPreview() {
  const layer = document.getElementById("preview-rooms");
  const svg = document.getElementById("preview-map");
  if (!layer || !svg) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const IMG_W = 4032, IMG_H = 3024;          // size of the plan image the percentages refer to
  const plan = svg.querySelector("image");
  const items = Exhibition.getAllItems();
  const touchOnly = window.matchMedia("(hover: none)").matches;
  const svgEl = (name, attrs) => {
    const el = document.createElementNS(SVG_NS, name);
    Object.entries(attrs || {}).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
  };

  // Small screens: the card inside the plan would be too small to read, so the same text is shown
  // in a panel under the plan (#room-info, see css/room-preview.css).
  let panel = document.getElementById("room-info");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "room-info";
    panel.setAttribute("role", "status");
    panel.hidden = true;                      // shown at the first hover / tap
    svg.insertAdjacentElement("afterend", panel);
  }
  const showInfo = (room, count) => {
    panel.replaceChildren();
    const heading = document.createElement("p");
    heading.className = "room-info-title";
    heading.textContent = room.title;
    const text = document.createElement("p");
    text.innerHTML = Exhibition.formatInline(room.intro || "");
    panel.append(heading, text);
    panel.hidden = false;
  };

  layer.replaceChildren();
  // Cards go in their own layer, drawn after every room, so no room's plan image can cover them.
  const cardLayer = svgEl("g", { class: "room-cards" });
  Exhibition.getRooms().forEach((room) => {
    if (!Array.isArray(room.mapShape) || room.mapShape.length < 3) return;
    const points = room.mapShape.map(([x, y]) => `${(x / 100) * IMG_W},${(y / 100) * IMG_H}`).join(" ");
    const count = items.filter((item) => item.mapPosition && item.mapPosition.area === room.id).length;

    const group = svgEl("g", { class: "room", "data-room": room.id });

    const clip = svgEl("clipPath", { id: `preview-clip-${room.id}` });
    clip.appendChild(svgEl("polygon", { points }));
    group.appendChild(clip);

    const body = svgEl("g", { class: "room-body", "aria-hidden": "true" });
    body.appendChild(svgEl("image", {
      href: plan.getAttribute("href"), x: 0, y: 0, width: IMG_W, height: IMG_H,
      "clip-path": `url(#preview-clip-${room.id})`,
    }));
    group.appendChild(body);

    const card = svgEl("foreignObject", { class: "room-card", x: 1200, y: 850, width: 2650, height: 900, "aria-hidden": "true" });
    const box = document.createElement("div");
    box.className = "room-card-body";
    const title = document.createElement("p");
    title.className = "room-title";
    title.id = `preview-title-${room.id}`;
    title.textContent = room.title;
    const intro = document.createElement("p");
    intro.className = "room-intro";
    intro.id = `preview-intro-${room.id}`;
    intro.innerHTML = Exhibition.formatInline(room.intro || "");
    const total = document.createElement("p");
    total.className = "room-count";
    total.textContent = `${count} ${count === 1 ? "object" : "objects"}`;
    box.append(title, intro, total);
    card.appendChild(box);
    cardLayer.appendChild(card);

    const link = svgEl("a", {
      class: "room-link",
      href: `map.html?narrative=all&room=${encodeURIComponent(room.id)}`,
      "aria-labelledby": title.id,
      "aria-describedby": intro.id,
    });
    link.appendChild(svgEl("polygon", { class: "room-hit", points }));
    group.appendChild(link);

    const setCard = (on) => card.classList.toggle("active", on);
    group.addEventListener("mouseenter", () => { setCard(true); showInfo(room); });
    group.addEventListener("mouseleave", () => { if (!card.classList.contains("open")) setCard(false); });
    group.addEventListener("focusin", () => { setCard(true); showInfo(room); });
    group.addEventListener("focusout", () => { if (!card.classList.contains("open")) setCard(false); });

    // Touch screens have no hover: the first tap opens the card, the second one follows the link.
    link.addEventListener("click", (event) => {
      if (!touchOnly || group.classList.contains("open")) return;
      event.preventDefault();
      layer.querySelectorAll(".room.open").forEach((other) => other.classList.remove("open"));
      cardLayer.querySelectorAll(".room-card.open").forEach((other) => other.classList.remove("open", "active"));
      group.classList.add("open");
      card.classList.add("open", "active");
      showInfo(room);
    });
    layer.appendChild(group);
  });
  layer.appendChild(cardLayer);
}
