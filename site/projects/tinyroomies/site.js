"use strict";

const translatePage = window.bindProjectTranslation(document.body, window.TinyRoomiesChinese);
const inChinese = () => document.documentElement.lang.startsWith("zh");
const localText = text => inChinese() ? (window.TinyRoomiesChinese[text] ?? text) : text;

const detailDialog = document.getElementById("art-detail");
if (detailDialog) {
  const detailImage = detailDialog.querySelector("img");
  const title = detailDialog.querySelector("h2");
  const viewport = detailDialog.querySelector(".detail-viewport");
  const zoom = detailDialog.querySelector("[data-zoom]");
  const close = detailDialog.querySelector("[data-dismiss]");
  const stage = detailDialog.querySelector(".detail-stage");
  const previous = stage.querySelector(".browse-prev");
  const next = stage.querySelector(".browse-next");
  let gallery;
  let dragging;

  function fitImage() {
    viewport.classList.remove("magnified", "panning");
    detailImage.style.removeProperty("width");
    zoom.textContent = localText("Magnify 2×");
    zoom.setAttribute("aria-pressed", "false");
    viewport.scrollTo(0, 0);
    dragging = null;
  }
  function displayImage(trigger) {
    const img = trigger.querySelector("img");
    fitImage();
    detailImage.src = trigger.href || img.dataset.full || img.currentSrc || img.src;
    detailImage.alt = img?.alt || trigger.textContent;
    title.textContent = trigger.closest("figure")?.querySelector("figcaption strong")?.textContent || detailImage.alt;
  }
  function step(direction) {
    gallery.show(gallery.index + direction, false);
    displayImage(gallery.frames[gallery.index].querySelector("a[data-art-link]"));
  }

  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  detailDialog.addEventListener("keydown", event => {
    if (!gallery || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target === viewport && viewport.classList.contains("magnified")) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  });
  close.addEventListener("click", () => detailDialog.close());
  detailDialog.addEventListener("close", () => {
    fitImage();
    gallery?.frames[gallery.index].querySelector("a[data-art-link]").focus({ preventScroll: true });
    gallery = null;
  });
  zoom.addEventListener("click", () => {
    if (viewport.classList.contains("magnified")) {
      fitImage();
      return;
    }
    const width = Math.min(viewport.clientWidth, viewport.clientHeight * detailImage.naturalWidth / detailImage.naturalHeight);
    if (!Number.isFinite(width) || !width) return;
    detailImage.style.width = width * 2 + "px";
    viewport.classList.add("magnified");
    zoom.textContent = localText("Fit image");
    zoom.setAttribute("aria-pressed", "true");
    viewport.scrollTo((viewport.scrollWidth - viewport.clientWidth) / 2, (viewport.scrollHeight - viewport.clientHeight) / 2);
    viewport.focus({ preventScroll: true });
  });

  viewport.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !viewport.classList.contains("magnified")) return;
    dragging = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("panning");
  });
  viewport.addEventListener("pointermove", event => {
    if (dragging?.id === event.pointerId) viewport.scrollTo(dragging.left + dragging.x - event.clientX, dragging.top + dragging.y - event.clientY);
  });
  viewport.addEventListener("lostpointercapture", () => {
    dragging = null;
    viewport.classList.remove("panning");
  });

  for (const illustration of document.querySelectorAll(".case-story figure > img, .case-story .study-image > img")) {
    if (illustration.closest("[data-model], [data-tool-viewer], tiny-voices, tiny-films, [data-no-lightbox], a, button")) continue;
    const trigger = document.createElement("button");
    trigger.className = "enlarge-art";
    trigger.type = "button";
    trigger.setAttribute("aria-label", "Enlarge image: " + illustration.alt);
    illustration.replaceWith(trigger);
    trigger.appendChild(illustration);
  }
  document.addEventListener("click", event => {
    const trigger = event.target.closest(".enlarge-art, a[data-art-link]");
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const img = trigger.querySelector("img");
    if (!img && !trigger.href) return;
    event.preventDefault();
    const host = trigger.closest("portfolio-demo-gallery");
    gallery = host?.frames?.length > 1 ? host : null;
    stage.classList.toggle("browse-side-rails", !!gallery);
    previous.hidden = next.hidden = !gallery;
    displayImage(trigger);
    detailDialog.showModal();
    close.focus();
  });
}

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

// Resolve older section links to their current chapter.
function revealLinkedContent() {
  const id = location.hash.slice(1);
  const aliases = {
    "save-recovery": "results", "furniture-model": "furniture-collection", "furniture-choice": "furniture-collection",
    "furniture-room": "furniture-collection", "design-document": "game-design", "joinery-survey": "research",
    "repair-guide": "assembly", "bench-model": "piece-bench", "experience-film": "results",
    "spec-collection": "household", "spec-crafting": "assembly", "spec-decoration": "assembly",
    "spec-residents": "residents", "spec-care": "shared-life", "spec-life": "shared-life",
    "spec-space": "space", "spec-persistence": "results", "spec-production": "results"
  };
  let target = document.getElementById(id);
  if (!target) {
    const chapter = aliases[id] || (id.startsWith("survey-") && "research")
      || (id.startsWith("op-") && "assembly") || (id.startsWith("spec-") && "game-design");
    target = chapter && document.getElementById(chapter);
    if (target) {
      history.replaceState(history.state, "", "#" + chapter);
      target.scrollIntoView({ block: "start" });
    }
  }
}
window.addEventListener("hashchange", revealLinkedContent);
revealLinkedContent();

document.addEventListener("play", event => {
  if (!(event.target instanceof HTMLMediaElement)) return;
  for (const player of document.querySelectorAll("audio, video")) {
    if (player !== event.target && !player.paused) player.pause();
  }
}, true);

const drawingGuide = document.querySelector(".drawing-guide");
const referenceStill = document.querySelector("[data-manual-still]");
const referencePages = {
  "01_PageCabinet": ["display-cabinet", "Display cabinet · in-game manual", "收藏柜 · 游戏内图纸"],
  "02_KeeperFoldDesk": ["folding-worktable", "Folding worktable · in-game manual", "折叠工作桌 · 游戏内图纸"],
  "02_KeeperBench": ["knock-down-bench", "Knock-down bench · in-game manual", "可拆长凳 · 游戏内图纸"]
};
let openDrawing = "04_LeafShelf";
function updateManualStill() {
  const study = referencePages[openDrawing];
  const image = referenceStill.querySelector("img");
  const caption = study ? study[inChinese() ? 2 : 1] : localText("Reading shelf · in-game manual");
  const src = study ? "drawings/pieces/" + study[0] + (inChinese() ? "-zh.webp" : "-en.webp") : "narrative/manual-main.webp";
  if (image.getAttribute("src") !== src) image.src = src;
  image.alt = study ? caption : localText("The assembled shelf on the left page and the current insertion step on the right");
  referenceStill.querySelector("figcaption").textContent = caption;
  referenceStill.querySelector("button")?.setAttribute("aria-label", (inChinese() ? "放大图片：" : "Enlarge image: ") + image.alt);
}
window.addEventListener("message", event => {
  if (!drawingGuide || event.source !== drawingGuide.contentWindow) return;
  if (event.origin !== location.origin && !(location.protocol === "file:" && event.origin === "null")) return;
  const message = event.data;
  if (message?.type === "tinyroomies-guide-size" && Number.isFinite(message.height) && message.height > 0) {
    drawingGuide.height = String(Math.ceil(message.height) + 2);
  }
  if (message?.type === "tinyroomies-guide-piece") {
    openDrawing = message.piece;
    updateManualStill();
  }
});

const workshopMap = document.querySelector("[data-workshop-map]");
const workshopMovie = workshopMap.querySelector("video");
const views = document.querySelectorAll("[data-workshop-view]");
const diagram = workshopMap.querySelector(".workshop-model > a");
let workshopView = "map";

function showWorkshop(view) {
  workshopView = view;
  const playing = view !== "map";
  workshopMap.classList.toggle("is-playing", playing);
  workshopMovie.hidden = !playing;
  diagram.inert = playing;
  views.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.workshopView === view)));
  if (!playing) {
    workshopMovie.pause();
    return;
  }
  workshopMovie.src = "media/" + view + ".mp4";
  workshopMovie.play().catch(() => { if (workshopView === view) showWorkshop("map"); });
}
views.forEach(button => button.addEventListener("click", () => showWorkshop(button.dataset.workshopView)));
workshopMovie.addEventListener("ended", () => showWorkshop("map"));
workshopMovie.addEventListener("error", () => showWorkshop("map"));
workshopMap.querySelectorAll(".workshop-leaders path").forEach((path,index) => {
  path.setAttribute("pathLength", "1");
  path.style.setProperty("--order", index);
});
for (const selector of [".workshop-key li", ".workshop-leaders rect", ".workshop-pins span"]) {
  workshopMap.querySelectorAll(selector).forEach((element, index) => element.style.setProperty("--order", index));
}
new IntersectionObserver(([entry], observer) => {
  if (entry.isIntersecting) {
    workshopMap.classList.add("arrived");
    observer.disconnect();
  }
}, {threshold:.2}).observe(workshopMap);

function tellManual(message) {
  drawingGuide.contentWindow?.postMessage(message, location.protocol === "file:" ? "*" : location.origin);
}
function notifyManualLanguage() {
  tellManual({ type: "tinyroomies-language", language: inChinese() ? "zh" : "en" });
}
let lastGuideWidth;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === lastGuideWidth) return;
  lastGuideWidth = entry.contentRect.width;
  tellManual({ type: "tinyroomies-guide-measure" });
}).observe(drawingGuide);
drawingGuide.addEventListener("load", notifyManualLanguage);
document.addEventListener("tinyroomies-language-change", event => {
  translatePage(event.detail);
  document.title = localText("TinyRoomies — Game design portfolio") + " — Junyan He";
  for (const button of document.querySelectorAll(".enlarge-art")) {
    button.setAttribute("aria-label", (inChinese() ? "放大图片：" : "Enlarge image: ") + button.querySelector("img").alt);
  }
  for (const stage of document.querySelectorAll(".model-stage[aria-keyshortcuts]")) {
    stage.setAttribute("aria-label", stage.querySelector("img").alt + (inChinese()
      ? "。拖动或用方向键旋转，按 Home 复位。"
      : ". Drag to rotate, or use the arrow keys. Home resets the view."));
  }
  notifyManualLanguage();
  updateManualStill();
});
