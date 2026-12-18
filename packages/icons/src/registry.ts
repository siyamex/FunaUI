export type IconCategory =
  | "interface"
  | "navigation"
  | "communication"
  | "developer"
  | "media"
  | "security"
  | "status"
  | "nature";

export interface IconDefinition {
  name: string;
  category: IconCategory;
  keywords: string[];
  paths: string[];
}

export const ICON_REGISTRY: IconDefinition[] = [
  {
    name: "sparkle",
    category: "interface",
    keywords: ["ai", "magic", "new", "experimental", "star"],
    paths: [
      "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z",
      "M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z",
    ],
  },
  {
    name: "search",
    category: "interface",
    keywords: ["find", "lookup", "magnifier", "query"],
    paths: ["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", "M20 20l-4.2-4.2"],
  },
  {
    name: "close",
    category: "interface",
    keywords: ["x", "dismiss", "cancel", "remove"],
    paths: ["M6 6l12 12", "M18 6L6 18"],
  },
  {
    name: "check",
    category: "status",
    keywords: ["done", "success", "confirm", "tick"],
    paths: ["M5 12.5l4.5 4.5L19 7.5"],
  },
  {
    name: "plus",
    category: "interface",
    keywords: ["add", "create", "new"],
    paths: ["M12 5v14", "M5 12h14"],
  },
  {
    name: "minus",
    category: "interface",
    keywords: ["subtract", "remove", "collapse"],
    paths: ["M5 12h14"],
  },
  {
    name: "arrow-right",
    category: "navigation",
    keywords: ["next", "forward", "direction"],
    paths: ["M5 12h14", "M13 6l6 6-6 6"],
  },
  {
    name: "arrow-left",
    category: "navigation",
    keywords: ["back", "previous", "return"],
    paths: ["M19 12H5", "M11 6l-6 6 6 6"],
  },
  {
    name: "chevron-down",
    category: "navigation",
    keywords: ["expand", "dropdown", "select"],
    paths: ["M6 9l6 6 6-6"],
  },
  {
    name: "chevron-right",
    category: "navigation",
    keywords: ["next", "breadcrumb", "submenu"],
    paths: ["M9 6l6 6-6 6"],
  },
  {
    name: "menu",
    category: "navigation",
    keywords: ["hamburger", "sidebar", "nav"],
    paths: ["M4 7h16", "M4 12h16", "M4 17h16"],
  },
  {
    name: "home",
    category: "navigation",
    keywords: ["start", "main", "house"],
    paths: [
      "M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5z",
      "M9.5 20.5v-6h5v6",
    ],
  },
  {
    name: "sun",
    category: "nature",
    keywords: ["light", "theme", "day", "bright"],
    paths: [
      "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
      "M12 2v2",
      "M12 20v2",
      "M4.9 4.9l1.4 1.4",
      "M17.7 17.7l1.4 1.4",
      "M2 12h2",
      "M20 12h2",
      "M4.9 19.1l1.4-1.4",
      "M17.7 6.3l1.4-1.4",
    ],
  },
  {
    name: "moon",
    category: "nature",
    keywords: ["dark", "theme", "night"],
    paths: ["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"],
  },
  {
    name: "copy",
    category: "interface",
    keywords: ["duplicate", "clipboard", "clone"],
    paths: [
      "M9 9h10a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 21H9a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 9 9z",
      "M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5",
    ],
  },
  {
    name: "code",
    category: "developer",
    keywords: ["brackets", "source", "html", "jsx"],
    paths: ["M8.5 8L4 12l4.5 4", "M15.5 8L20 12l-4.5 4", "M13.5 5l-3 14"],
  },
  {
    name: "terminal",
    category: "developer",
    keywords: ["cli", "shell", "command", "console"],
    paths: [
      "M4 5h16a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 5z",
      "M7 9.5l3 2.5-3 2.5",
      "M12 14.5h5",
    ],
  },
  {
    name: "layers",
    category: "interface",
    keywords: ["stack", "design", "components", "depth"],
    paths: ["M12 3l9 4.5-9 4.5-9-4.5L12 3z", "M3 12l9 4.5 9-4.5", "M3 16.5L12 21l9-4.5"],
  },
  {
    name: "palette",
    category: "interface",
    keywords: ["theme", "color", "design", "paint"],
    paths: [
      "M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h4.5A4.5 4.5 0 0 0 21 8.5 5.5 5.5 0 0 0 12 3z",
      "M7.5 10.5h.01",
      "M10.5 7.5h.01",
      "M14.5 7.5h.01",
    ],
  },
  {
    name: "sliders",
    category: "interface",
    keywords: ["settings", "controls", "customize", "filter"],
    paths: [
      "M4 7h7",
      "M15 7h5",
      "M11 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0z",
      "M4 17h3",
      "M11 17h9",
      "M7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0z",
    ],
  },
  {
    name: "bell",
    category: "communication",
    keywords: ["notification", "alert", "toast"],
    paths: [
      "M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5z",
      "M10 19a2 2 0 0 0 4 0",
    ],
  },
  {
    name: "mail",
    category: "communication",
    keywords: ["email", "message", "inbox"],
    paths: [
      "M4 6h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 18H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 6z",
      "M3.5 7l8.5 6 8.5-6",
    ],
  },
  {
    name: "lock",
    category: "security",
    keywords: ["auth", "password", "private", "secure"],
    paths: [
      "M6 10.5h12a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19v-7A1.5 1.5 0 0 1 6 10.5z",
      "M8 10.5V7.5a4 4 0 0 1 8 0v3",
    ],
  },
  {
    name: "shield",
    category: "security",
    keywords: ["protect", "safe", "verified"],
    paths: ["M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z"],
  },
  {
    name: "info",
    category: "status",
    keywords: ["help", "details", "about"],
    paths: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 11v5", "M12 8h.01"],
  },
  {
    name: "alert",
    category: "status",
    keywords: ["warning", "danger", "error", "caution"],
    paths: [
      "M12 3.5L2.5 19.5h19L12 3.5z",
      "M12 9.5v4.5",
      "M12 16.5h.01",
    ],
  },
  {
    name: "play",
    category: "media",
    keywords: ["video", "audio", "start", "run"],
    paths: ["M7 5.5l11 6.5-11 6.5V5.5z"],
  },
  {
    name: "pause",
    category: "media",
    keywords: ["stop", "hold", "media"],
    paths: ["M7 5.5h3v13H7z", "M14 5.5h3v13h-3z"],
  },
  {
    name: "volume",
    category: "media",
    keywords: ["sound", "audio", "speaker"],
    paths: [
      "M5 9.5h3.5L13 5.5v13l-4.5-4H5v-5z",
      "M16.5 8.5a5 5 0 0 1 0 7",
      "M19 6a8.5 8.5 0 0 1 0 12",
    ],
  },
  {
    name: "download",
    category: "interface",
    keywords: ["export", "save", "arrow"],
    paths: ["M12 4v11", "M7.5 11.5L12 16l4.5-4.5", "M5 19.5h14"],
  },
  {
    name: "external-link",
    category: "navigation",
    keywords: ["open", "new tab", "url"],
    paths: ["M14 4.5h5.5V10", "M10.5 13.5L19.5 4.5", "M18.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5V7a1.5 1.5 0 0 1 1.5-1.5h5"],
  },
  {
    name: "zap",
    category: "nature",
    keywords: ["fast", "performance", "motion", "lightning"],
    paths: ["M13 2.5L4.5 13.5H12l-1 8 8.5-11H12l1-8z"],
  },
];
