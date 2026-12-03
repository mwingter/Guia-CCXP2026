(() => {
  const locations = window.CCXP_MAP_LOCATIONS;
  const viewport = document.querySelector("#map-viewport");
  const stage = document.querySelector("#map-stage");
  const pinsContainer = document.querySelector("#map-pins");
  const selectedTitle = document.querySelector("#selected-title");
  const selectedLocation = document.querySelector("#selected-location");
  const zoomIn = document.querySelector("#zoom-in");
  const zoomOut = document.querySelector("#zoom-out");
  const reset = document.querySelector("#reset-map");
  const params = new URLSearchParams(window.location.search);
  const requestedBrand = params.get("brand");
  const requestedExperience = params.get("experience");
  const pins = new Map();
  const minimumZoom = 1;
  const maximumZoom = 5;
  let zoom = minimumZoom;
  let offsetX = 0;
  let offsetY = 0;
  let focusedBrand = "";
  let focusedExperience = "";
  let dragStart = null;

  function applyTransform() {
    stage.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`;
  }

  function clampOffsets() {
    offsetX = Math.min(0, Math.max(viewport.clientWidth * (1 - zoom), offsetX));
    offsetY = Math.min(0, Math.max(viewport.clientHeight * (1 - zoom), offsetY));
  }

  function setSelection(brand, experience = "") {
    const location = locations[brand];
    if (!location) {
      selectedTitle.textContent = "Localização não encontrada";
      selectedLocation.textContent = "Este estande não está identificado no mapa simplificado.";
      return;
    }

    focusedBrand = brand;
    focusedExperience = experience;
    pins.forEach((pin, pinBrand) => {
      const active = pinBrand === brand;
      pin.classList.toggle("active", active);
      pin.setAttribute("aria-pressed", String(active));
    });
    selectedTitle.textContent = experience || brand;
    selectedLocation.textContent = `Local indicado no mapa: ${location.label}. A posição do pin é aproximada.`;
  }

  function focusBrand(brand, experience = "") {
    const location = locations[brand];
    if (!location) {
      setSelection(brand);
      return;
    }

    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    zoom = 3.2;
    offsetX = width / 2 - (width * location.x / 100) * zoom;
    offsetY = height / 2 - (height * location.y / 100) * zoom;
    clampOffsets();
    applyTransform();
    setSelection(brand, experience);
  }

  function zoomAroundCenter(nextZoom) {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    const centerX = (width / 2 - offsetX) / zoom;
    const centerY = (height / 2 - offsetY) / zoom;
    zoom = Math.min(maximumZoom, Math.max(minimumZoom, nextZoom));
    offsetX = width / 2 - centerX * zoom;
    offsetY = height / 2 - centerY * zoom;
    clampOffsets();
    applyTransform();
  }

  function resetMap() {
    zoom = minimumZoom;
    offsetX = 0;
    offsetY = 0;
    focusedBrand = "";
    focusedExperience = "";
    pins.forEach((pin) => {
      pin.classList.remove("active");
      pin.setAttribute("aria-pressed", "false");
    });
    selectedTitle.textContent = "Mapa completo";
    selectedLocation.textContent = "Selecione um pin para ver o estande ou use “Ver no mapa” em uma experiência.";
    applyTransform();
  }

  Object.entries(locations).forEach(([brand, location]) => {
    const pin = document.createElement("button");
    const label = document.createElement("span");
    pin.type = "button";
    pin.className = "map-pin";
    pin.style.left = `${location.x}%`;
    pin.style.top = `${location.y}%`;
    pin.setAttribute("aria-label", `${brand}: ${location.label}`);
    pin.setAttribute("aria-pressed", "false");
    label.className = "map-pin-label";
    label.textContent = brand;
    pin.append(label);
    pin.addEventListener("click", () => focusBrand(brand));
    pinsContainer.append(pin);
    pins.set(brand, pin);
  });

  zoomIn.addEventListener("click", () => zoomAroundCenter(zoom * 1.25));
  zoomOut.addEventListener("click", () => zoomAroundCenter(zoom / 1.25));
  reset.addEventListener("click", resetMap);

  viewport.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".map-pin")) return;
    dragStart = { x: event.clientX - offsetX, y: event.clientY - offsetY };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("dragging");
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!dragStart) return;
    offsetX = event.clientX - dragStart.x;
    offsetY = event.clientY - dragStart.y;
    clampOffsets();
    applyTransform();
  });
  const stopDragging = () => {
    dragStart = null;
    viewport.classList.remove("dragging");
  };
  viewport.addEventListener("pointerup", stopDragging);
  viewport.addEventListener("pointercancel", stopDragging);

  window.addEventListener("resize", () => {
    if (focusedBrand) focusBrand(focusedBrand, focusedExperience);
    else resetMap();
  });

  if (requestedBrand) focusBrand(requestedBrand, requestedExperience || "");
  else resetMap();
})();
