const STORAGE_KEY = "bloxd-studio-settings-v1";

const DEFAULT_SETTINGS = {
  theme: "bloxd",
  font: "outfit",
  showGrid: true,
  compactMode: false,
  reducedMotion: false
};

const THEME_LABELS = {
  bloxd: "Bloxd",
  bloxdhub: "BloxdHub",
  crimson: "Crimson",
  emerald: "Emerald",
  amethyst: "Amethyst",
  sunset: "Sunset"
};

const FONT_FAMILIES = [
  "Outfit", "Space Grotesk", "JetBrains Mono", "Press Start 2P", "Roboto",
  "Open Sans", "Lato", "Montserrat", "Poppins", "Inter", "Roboto Condensed",
  "Oswald", "Raleway", "Nunito", "Nunito Sans", "Playfair Display", "Merriweather",
  "Source Sans 3", "Source Code Pro", "DM Sans", "DM Serif Display", "Manrope",
  "Rubik", "Ubuntu", "Work Sans", "Fira Sans", "Fira Code", "IBM Plex Sans",
  "IBM Plex Mono", "Noto Sans", "Noto Serif", "PT Sans", "PT Serif",
  "Libre Baskerville", "Lora", "Cormorant Garamond", "Crimson Text", "EB Garamond",
  "Inconsolata", "Space Mono", "Roboto Mono", "Ubuntu Mono", "Azeret Mono", "Barlow",
  "Barlow Condensed", "Cabin", "Karla", "Mulish", "Quicksand", "Comfortaa", "Exo 2",
  "Orbitron", "Audiowide", "Rajdhani", "Chakra Petch", "Titillium Web", "Josefin Sans",
  "Abril Fatface", "Anton", "Bebas Neue", "Archivo", "Archivo Black", "Arimo", "Asap",
  "Assistant", "Bitter", "Dosis", "Heebo", "Hind", "Kanit", "Lexend", "League Spartan",
  "Merriweather Sans", "Mukta", "Overpass", "Prompt", "Sora", "Syne", "Urbanist",
  "Vollkorn", "Yanone Kaffeesatz", "Zilla Slab", "Alegreya", "Arvo",
  "Bricolage Grotesque", "Bungee", "Cinzel", "Fraunces", "Gabarito", "IBM Plex Serif",
  "Jost", "Public Sans", "Red Hat Display", "Signika", "Spectral", "Teko", "Ysabeau",
  "Barlow Semi Condensed", "Golos Text", "Instrument Sans"
];

const FONT_VALUE_ALIASES = {
  Outfit: "outfit",
  "Space Grotesk": "space",
  "JetBrains Mono": "mono",
  "Press Start 2P": "pixel"
};

const MONOSPACE_FONTS = new Set([
  "JetBrains Mono", "Press Start 2P", "Source Code Pro", "Fira Code", "IBM Plex Mono",
  "Inconsolata", "Space Mono", "Roboto Mono", "Ubuntu Mono", "Azeret Mono"
]);

const SERIF_FONTS = new Set([
  "Playfair Display", "Merriweather", "DM Serif Display", "Noto Serif", "PT Serif",
  "Libre Baskerville", "Lora", "Cormorant Garamond", "Crimson Text", "EB Garamond",
  "Vollkorn", "Zilla Slab", "Alegreya", "Arvo", "Bitter", "IBM Plex Serif",
  "Spectral", "Fraunces"
]);

const FONT_OPTIONS = FONT_FAMILIES.map((family) => ({
  family,
  value: FONT_VALUE_ALIASES[family] ?? family.toLowerCase().replace(/[^a-z0-9]+/g, "-")
}));

const MODULE_META = {
  docs: {
    badge: "Documentation",
    title: "Texture Pack Documentation",
    description: "Browse bloxd.io folder layouts, texture naming rules, resolution guidelines, and pack installation guides.",
    icon: "fa-solid fa-book-open"
  },
  upload: {
    badge: "Customizer",
    title: "Customize Uploaded Pack",
    description: "Import a .zip archive or texture folder to inspect, swap, recolor, and re-export your pack.",
    icon: "fa-solid fa-file-zipper"
  },
  scratch: {
    badge: "Builder",
    title: "Build Pack From Scratch",
    description: "Generate a blank bloxd.io template pack and paint blocks, items, and UI textures right in your browser.",
    icon: "fa-solid fa-layer-group"
  },
  css: {
    badge: "CSS Studio",
    title: "Custom CSS Maker",
    description: "Style the bloxd.io HUD, hotbar, buttons, menus, and typography with a live preview and instant CSS export.",
    icon: "fa-solid fa-code"
  },
  merger: {
    badge: "Extra Tool",
    title: "Pack Merger",
    description: "Upload two or more texture packs and visually choose which textures take priority when conflicts appear.",
    icon: "fa-solid fa-object-group"
  },
  crosshair: {
    badge: "Extra Tool",
    title: "Crosshair & Skybox Lab",
    description: "Create custom PvP crosshairs and gradient skyboxes with a live preview canvas.",
    icon: "fa-solid fa-crosshairs"
  },
  validator: {
    badge: "Extra Tool",
    title: "Pack Validator",
    description: "Audit your texture pack for invalid paths, mismatched dimensions, duplicate entries, and oversized assets.",
    icon: "fa-solid fa-shield-check"
  }
};

const loadSettings = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
};

const saveSettings = (settings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
};

let settings = loadSettings();

const htmlEl = document.documentElement;
const bodyEl = document.body;
const homeView = document.getElementById("home-view");
const workspaceView = document.getElementById("workspace-view");
const workspaceBadge = document.getElementById("workspace-badge");
const workspaceTitle = document.getElementById("workspace-title");
const workspaceDescription = document.getElementById("workspace-description");
const workspaceIcon = document.getElementById("workspace-icon");
const activeThemeBadge = document.querySelector("#active-theme-badge span");

const settingsModal = document.getElementById("settings-modal");
const openSettingsBtn = document.getElementById("open-settings-btn");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const doneSettingsBtn = document.getElementById("done-settings-btn");
const resetSettingsBtn = document.getElementById("reset-settings-btn");
const themeButtons = document.querySelectorAll(".theme-option");
const fontSelect = document.getElementById("font-select");
const fontSearch = document.getElementById("font-search");
const fontResultsCount = document.getElementById("font-results-count");
const fontProviderLink = document.getElementById("font-provider-link");
const toggleGrid = document.getElementById("toggle-grid");
const toggleCompact = document.getElementById("toggle-compact");
const toggleMotion = document.getElementById("toggle-motion");

const applySettings = () => {
  const selectedFont = FONT_OPTIONS.find((font) => font.value === settings.font) ?? FONT_OPTIONS[0];
  const fallback = MONOSPACE_FONTS.has(selectedFont.family)
    ? "monospace"
    : SERIF_FONTS.has(selectedFont.family)
      ? "serif"
      : "sans-serif";
  settings.font = selectedFont.value;
  htmlEl.dataset.theme = settings.theme;
  htmlEl.dataset.font = settings.font;
  htmlEl.style.setProperty("--interface-font", `"${selectedFont.family}", ${fallback}`);
  fontProviderLink.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(selectedFont.family)}&display=swap`;

  bodyEl.classList.toggle("bg-grid-enabled", settings.showGrid);
  bodyEl.classList.toggle("compact-mode", settings.compactMode);
  bodyEl.classList.toggle("reduced-motion", settings.reducedMotion);

  if (activeThemeBadge) {
    activeThemeBadge.textContent = THEME_LABELS[settings.theme] ?? "Bloxd";
  }

  themeButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeValue === settings.theme);
  });

  fontSelect.value = settings.font;
  toggleGrid.checked = settings.showGrid;
  toggleCompact.checked = settings.compactMode;
  toggleMotion.checked = settings.reducedMotion;
};

const renderFontOptions = (query = "") => {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingFonts = FONT_OPTIONS.filter((font) => font.family.toLocaleLowerCase().includes(normalizedQuery));
  fontSelect.replaceChildren();

  if (matchingFonts.length === 0) {
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "No matching fonts";
    emptyOption.disabled = true;
    fontSelect.append(emptyOption);
  } else {
    matchingFonts.forEach((font) => {
      const option = document.createElement("option");
      option.value = font.value;
      option.textContent = font.family;
      fontSelect.append(option);
    });
  }

  fontResultsCount.textContent = `${matchingFonts.length} of ${FONT_OPTIONS.length} fonts available`;
  fontSelect.value = matchingFonts.some((font) => font.value === settings.font)
    ? settings.font
    : "";
};

const openSettings = () => {
  settingsModal.classList.remove("hidden");
  settingsModal.classList.add("flex");
  bodyEl.classList.add("modal-open");
};

const closeSettings = () => {
  settingsModal.classList.add("hidden");
  settingsModal.classList.remove("flex");
  bodyEl.classList.remove("modal-open");
};

const openWorkspace = (mode) => {
  const meta = MODULE_META[mode];
  if (!meta) return;

  workspaceBadge.textContent = meta.badge;
  workspaceTitle.textContent = meta.title;
  workspaceDescription.textContent = meta.description;
  workspaceIcon.innerHTML = `<i class="${meta.icon}"></i>`;

  homeView.classList.add("hidden");
  workspaceView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: settings.reducedMotion ? "auto" : "smooth" });
};

const showHome = () => {
  workspaceView.classList.add("hidden");
  homeView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: settings.reducedMotion ? "auto" : "smooth" });
};

document.querySelectorAll(".workflow-card[data-mode]").forEach((card) => {
  card.addEventListener("click", () => openWorkspace(card.dataset.mode));
});

document.getElementById("home-btn").addEventListener("click", showHome);
document.getElementById("back-home-btn").addEventListener("click", showHome);

openSettingsBtn.addEventListener("click", openSettings);
closeSettingsBtn.addEventListener("click", closeSettings);
doneSettingsBtn.addEventListener("click", closeSettings);

settingsModal.addEventListener("click", (event) => {
  if (event.target === settingsModal) closeSettings();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !settingsModal.classList.contains("hidden")) {
    closeSettings();
  }
});

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    settings.theme = btn.dataset.themeValue;
    applySettings();
    saveSettings(settings);
  });
});

fontSelect.addEventListener("change", (event) => {
  if (!FONT_OPTIONS.some((font) => font.value === event.target.value)) return;
  settings.font = event.target.value;
  applySettings();
  saveSettings(settings);
});

fontSearch.addEventListener("input", () => {
  renderFontOptions(fontSearch.value);
});

toggleGrid.addEventListener("change", (event) => {
  settings.showGrid = event.target.checked;
  applySettings();
  saveSettings(settings);
});

toggleCompact.addEventListener("change", (event) => {
  settings.compactMode = event.target.checked;
  applySettings();
  saveSettings(settings);
});

toggleMotion.addEventListener("change", (event) => {
  settings.reducedMotion = event.target.checked;
  applySettings();
  saveSettings(settings);
});

resetSettingsBtn.addEventListener("click", () => {
  settings = { ...DEFAULT_SETTINGS };
  fontSearch.value = "";
  renderFontOptions();
  applySettings();
  saveSettings(settings);
});

renderFontOptions();
applySettings();
