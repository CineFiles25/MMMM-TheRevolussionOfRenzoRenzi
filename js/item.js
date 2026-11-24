/**
 * item.js — script of exhibition.html. Goes in js/item.js, after js/main.js.
 *
 * It does not write any layout: it finds elements by id (listed in HTML-IDS.md)
 * and fills them with data from data/items.json and data/narratives.json,
 * read through the Exhibition object of main.js.
 *
 * URL: exhibition.html?narrative=<narrative id>&item=<item id>
 */
(async function initItemPage() {
  "use strict";

  const $ = (id) => document.getElementById(id);

  try {
    await Exhibition.initPage();            // data + stored theme + #theme-select
  } catch (err) {
    console.error(err);
    $("item-title").textContent = "The exhibition data could not be loaded.";
    return;
  }

  const narrativeId = Exhibition.getQueryParam("narrative") || "renzo-renzi-a-life";
  let itemId = Exhibition.getQueryParam("item");
  if (!itemId) {                              // no item in the URL: start from the first one of the narrative
    const first = Exhibition.getNarrativeItems(narrativeId);
    itemId = first.length ? first[0].id : null;
  }
  const item = Exhibition.getItem(itemId);

  if (!item) {
    $("item-title").textContent = "Item not found.";
    return;
  }

  fillItem();
  fillMedia();
  fillRoomTexts();
  wireNavButtons();
  wireNarrativeSelect();
  wireStrip();
  Exhibition.wireTextSelector($("text-selector"), (voiceId) => {
    showText(voiceId);
    const radio = document.querySelector(`input[name="text-voice"][value="${voiceId}"]`);
    const label = radio && radio.closest("label");
    $("text-status").textContent = `Showing the text version: ${label ? label.textContent.trim() : voiceId}.`;
  });

  // ---------------------------------------------------------------------

  /** Title, creator, type/date, "where am I" line, text and rights. */
  function fillItem() {
    const meta = item.metadata || {};
    document.title = `${Exhibition.plainTitle(item.title)} — The Revolussion of Renzo Renzi`;

    $("item-title").innerHTML = Exhibition.formatInline(item.title);
    $("item-creator").textContent = item.creator || "Unknown creator";
    $("item-type").textContent = meta.type || "unknown type";
    $("item-date").textContent = meta.date ? `(${meta.date})` : "";
    $("item-rights").textContent = meta.rights || "";
    $("item-rights").hidden = !meta.rights;

    // "Renzo Renzi: a life — stop 8 of 15 · Renzo Renzi, the friend: Renzi & Fellini"
    const narrative = Exhibition.getNarrative(narrativeId);
    const order = narrative ? narrative.order : [];
    const stopNo = order.indexOf(item.id) + 1;                       // 0 = not in this narrative
    const stopLabel = narrative && narrative.stopLabels ? narrative.stopLabels[item.id] : null;
    const bits = [];
    if (narrative && stopNo > 0) bits.push(`${narrative.title} — stop ${stopNo} of ${order.length}${stopLabel ? ` (${stopLabel})` : ""}`);
    $("item-context").textContent = bits.join(" · ");

    showText(Exhibition.getVoice());
  }

  /** Puts the text of the chosen version (museum / archival / renzo) in #item-text. */
  function showText(voiceId) {
    const text = Exhibition.findText(item, { voice: voiceId });
    $("item-text").innerHTML = text ? Exhibition.formatText(text.content) : "<p>[text to be written]</p>";
  }

  /**
   * Media of the item, inside #item-media: every local file (an <img> for image
   * files, a video player for MP4s, a PDF viewer for a PDF, a link for anything else), then every entry of
   * item.externalLinks (an <iframe> when it has an embedUrl, e.g. YouTube; otherwise a link).
   */
  function fillMedia() {
    const box = $("item-media");
    box.replaceChildren();

    const documentTypes = ["Letter", "Manuscript", "Drawing"];
    const isDocument = documentTypes.includes((item.metadata || {}).type) || item.zoomable === true;
    const allPages = (item.images || []).filter((p) => /\.(jpe?g|png|gif|webp)$/i.test(p));
    const pages = isDocument ? allPages : [];
    if (pages.length) box.appendChild(makeImageViewer(pages));

    (item.images || []).forEach((path) => {
      if (pages.includes(path)) return;
      if (/\.(jpe?g|png|gif|webp)$/i.test(path)) {
        const img = document.createElement("img");
        img.className = "item-asset";
        img.src = encodeURI(path);
        img.alt = Exhibition.plainTitle(item.title);
        box.appendChild(img);
      } else if (/\.mp4$/i.test(path)) {
        const video = document.createElement("video");
        video.src = encodeURI(path);
        video.controls = true;
        video.preload = "metadata";
        video.setAttribute("aria-label", Exhibition.plainTitle(item.title));
        video.appendChild(makeLink(encodeURI(path), `Open ${path.split("/").pop()}`));
        box.appendChild(video);
      } else if (/\.pdf$/i.test(path)) {
        box.appendChild(makePdfViewer(path));
      } else {
        box.appendChild(makeLink(encodeURI(path), `Open ${path.split("/").pop()}`));
      }
    });

    (item.externalLinks || []).forEach((link) => {
      if (link.embedUrl) {
        const frame = document.createElement("iframe");
        frame.className = "item-embed";
        frame.src = link.embedUrl;
        frame.title = link.label;
        frame.loading = "lazy";
        frame.allowFullscreen = true;
        box.appendChild(frame);
      } else {
        box.appendChild(makeLink(link.url, link.label));
      }
    });

    if (!box.children.length) {
      const note = document.createElement("p");
      note.className = "asset-missing";
      note.textContent = "[media not uploaded yet — see item._todo in items.json]";
      box.appendChild(note);
    }
    box.classList.toggle("multi", box.children.length > 1);   // several media: the box scrolls
  }

  /**
   * Room texts of the chosen narrative. In the order of the narrative, the FIRST item of a room
   * shows the room's intro in #item-room-intro; the LAST item of a room (when another item follows)
   * shows the room's transition text in #item-next-room. Both come from rooms[] in items.json.
   */
  function fillRoomTexts() {
    const intro = $("item-room-intro");
    const nextRoom = $("item-next-room");
    if (intro) { intro.hidden = true; intro.replaceChildren(); }
    if (nextRoom) { nextRoom.hidden = true; nextRoom.replaceChildren(); }

    const narrative = Exhibition.getNarrative(narrativeId);
    const rooms = Exhibition.getRooms();
    const roomOf = (it) => (it && it.mapPosition ? rooms.find((r) => r.id === it.mapPosition.area) : null);
    const stops = narrative ? narrative.order.map((id) => Exhibition.getItem(id)).filter(Boolean) : [];
    const here = stops.findIndex((s) => s.id === item.id);
    const room = roomOf(item);
    if (here < 0 || !room) return;

    const sameRoom = (s) => roomOf(s) === room;
    const first = stops.findIndex(sameRoom);
    const last = stops.length - 1 - [...stops].reverse().findIndex(sameRoom);

    if (intro && here === first && room.intro) {
      const name = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = room.title;
      name.appendChild(strong);
      intro.append(name);
      intro.insertAdjacentHTML("beforeend", Exhibition.formatText(room.intro));
      intro.hidden = false;
    }
    if (nextRoom && here === last && here < stops.length - 1 && room.transition) {
      nextRoom.innerHTML = Exhibition.formatInline(room.transition);
      nextRoom.hidden = false;
    }
  }

  /** <select id="narrative-select"> (if the page has one): one option per narrative; choosing one opens its first item. */
  function wireNarrativeSelect() {
    const select = $("narrative-select");
    if (!select) return;
    Exhibition.getNarratives().forEach((n) => {
      const option = document.createElement("option");
      option.value = n.id;
      option.textContent = Exhibition.plainTitle(n.title);
      select.appendChild(option);
    });
    select.value = narrativeId;
    select.addEventListener("change", () => {
      const chosen = Exhibition.getNarrative(select.value);
      if (chosen && chosen.order.length) window.location.href = Exhibition.buildItemUrl(chosen.id, chosen.order[0]);
    });
  }

  /**
   * Film strip: #strip-toggle shows / hides #item-strip (closed at the start). Inside it only the strip of
   * the narrative in the URL (#strip-<narrative id>) is shown, and its slides that open the current item get
   * aria-current="true". The strips themselves are written in the HTML.
   */
  function wireStrip() {
    const toggle = $("strip-toggle");
    const panel = $("item-strip");
    if (!toggle || !panel) return;
    const strip = $(`strip-${narrativeId}`);
    panel.querySelectorAll("nav.indexslider").forEach((nav) => { nav.hidden = nav !== strip; });
    if (strip) {
      strip.querySelectorAll("a.index-slide").forEach((link) => {
        const query = (link.getAttribute("href") || "").split("?")[1] || "";
        if (new URLSearchParams(query).get("item") === item.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    const showLabel = toggle.textContent.trim();
    const hideLabel = toggle.dataset.hideLabel || "HIDE ITEMS";
    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? hideLabel : showLabel;
    }
    toggle.disabled = !strip;
    toggle.addEventListener("click", () => setOpen(panel.hidden));
    setOpen(false);
  }

  function makePdfViewer(path) {
    const viewer = $("pdf-viewer-template").content.firstElementChild.cloneNode(true);
    viewer.setAttribute("aria-label", Exhibition.plainTitle(item.title));
    const previous = viewer.querySelector(".pdf-previous");
    const next = viewer.querySelector(".pdf-next");
    const pageStatus = viewer.querySelector(".pdf-page-status");
    const zoomOut = viewer.querySelector(".pdf-zoom-out");
    const zoomIn = viewer.querySelector(".pdf-zoom-in");
    const zoomStatus = viewer.querySelector(".pdf-zoom-status");
    const viewport = viewer.querySelector(".item-pdf-viewport");
    const canvas = viewport.querySelector("canvas");
    const error = viewer.querySelector(".pdf-error");
    viewer.querySelector(".pdf-link").href = encodeURI(path);

    let pdf;
    let pageNumber = 1;
    let zoom = 1;
    let rendering = false;
    let renderAgain = false;
    let failed = false;

    function updateControls() {
      previous.disabled = !pdf || rendering || pageNumber <= 1;
      next.disabled = !pdf || rendering || pageNumber >= pdf.numPages;
      zoomOut.disabled = !pdf || rendering || zoom <= 0.5;
      zoomIn.disabled = !pdf || rendering || zoom >= 3;
      pageStatus.textContent = failed ? "PDF unavailable" : pdf ? `Page ${pageNumber} of ${pdf.numPages}` : "Loading PDF...";
      zoomStatus.textContent = `${Math.round(zoom * 100)}%`;
    }

    function showError(err) {
      console.error("Could not display PDF:", err);
      pdf = null;
      failed = true;
      error.hidden = false;
      viewport.hidden = true;
      updateControls();
    }

    async function renderPage() {
      if (!pdf) return;
      if (rendering) {
        renderAgain = true;
        return;
      }
      rendering = true;
      updateControls();
      try {
        const page = await pdf.getPage(pageNumber);
        const natural = page.getViewport({ scale: 1 });
        const fit = Math.min(viewport.clientWidth / natural.width, viewport.clientHeight / natural.height);
        const size = page.getViewport({ scale: fit * zoom });
        const pixelRatio = window.devicePixelRatio || 1;
        canvas.width = Math.floor(size.width * pixelRatio);
        canvas.height = Math.floor(size.height * pixelRatio);
        canvas.style.width = `${size.width}px`;
        canvas.style.height = `${size.height}px`;
        await page.render({
          canvasContext: canvas.getContext("2d"),
          viewport: size,
          transform: [pixelRatio, 0, 0, pixelRatio, 0, 0]
        }).promise;
      } catch (err) {
        showError(err);
      } finally {
        rendering = false;
        updateControls();
        if (renderAgain) {
          renderAgain = false;
          renderPage();
        }
      }
    }

    previous.addEventListener("click", () => { pageNumber--; renderPage(); });
    next.addEventListener("click", () => { pageNumber++; renderPage(); });
    zoomOut.addEventListener("click", () => { zoom -= 0.25; renderPage(); });
    zoomIn.addEventListener("click", () => { zoom += 0.25; renderPage(); });
    window.addEventListener("resize", renderPage);
    updateControls();

    import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs")
      .then((pdfjs) => {
        pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
        return pdfjs.getDocument(encodeURI(path)).promise;
      })
      .then((document) => {
        pdf = document;
        renderPage();
      })
      .catch(showError);

    return viewer;
  }

  /** Page images of a letter, manuscript or drawing: previous / next page and zoom, like the PDF viewer. */
  function makeImageViewer(paths) {
    const viewer = $("pdf-viewer-template").content.firstElementChild.cloneNode(true);
    viewer.setAttribute("aria-label", Exhibition.plainTitle(item.title));
    viewer.querySelector(".pdf-error").remove();
    const previous = viewer.querySelector(".pdf-previous");
    const next = viewer.querySelector(".pdf-next");
    const pageStatus = viewer.querySelector(".pdf-page-status");
    if (paths.length === 1) {
      previous.remove();
      next.remove();
      pageStatus.remove();
    }
    const zoomOut = viewer.querySelector(".pdf-zoom-out");
    const zoomIn = viewer.querySelector(".pdf-zoom-in");
    const zoomStatus = viewer.querySelector(".pdf-zoom-status");
    const viewport = viewer.querySelector(".item-pdf-viewport");
    viewport.querySelector("canvas").remove();
    const img = document.createElement("img");
    img.alt = Exhibition.plainTitle(item.title);
    viewport.appendChild(img);

    let pageNumber = 1;
    let zoom = 1;

    function show() {
      img.src = encodeURI(paths[pageNumber - 1]);
      img.style.width = `${zoom * 100}%`;
      previous.disabled = pageNumber <= 1;
      next.disabled = pageNumber >= paths.length;
      zoomOut.disabled = zoom <= 0.5;
      zoomIn.disabled = zoom >= 3;
      pageStatus.textContent = `Page ${pageNumber} of ${paths.length}`;
      zoomStatus.textContent = `${Math.round(zoom * 100)}%`;
    }

    previous.addEventListener("click", () => { pageNumber--; show(); });
    next.addEventListener("click", () => { pageNumber++; show(); });
    zoomOut.addEventListener("click", () => { zoom -= 0.25; show(); });
    zoomIn.addEventListener("click", () => { zoom += 0.25; show(); });
    show();
    return viewer;
  }

  function makeLink(href, label) {
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    p.appendChild(a);
    return p;
  }

  /** Previous / Next inside the chosen narrative (disabled at the two ends). */
  function wireNavButtons() {
    const prev = Exhibition.getPrevItem(narrativeId, item.id);
    const next = Exhibition.getNextItem(narrativeId, item.id);
    const prevBtn = $("prev-button");
    const nextBtn = $("next-button");
    prevBtn.disabled = !prev;
    nextBtn.disabled = !next;
    if (prev) prevBtn.onclick = () => { window.location.href = Exhibition.buildItemUrl(narrativeId, prev.id); };
    if (next) nextBtn.onclick = () => { window.location.href = Exhibition.buildItemUrl(narrativeId, next.id); };

    const narrativeBtn = $("next-narrative-button");
    const narratives = Exhibition.getNarratives();
    const current = narratives.findIndex((n) => n.id === narrativeId);
    if (!next && current !== -1 && narratives.length > 1) {
      const following = narratives[(current + 1) % narratives.length];
      narrativeBtn.hidden = false;
      narrativeBtn.onclick = () => { window.location.href = Exhibition.buildItemUrl(following.id, following.order[0]); };
    }
  }
})();