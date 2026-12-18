export type IconCategory = string;

export interface IconDefinition {
  name: string;
  category: IconCategory;
  keywords: string[];
  paths: string[];
}

export const ICON_REGISTRY: IconDefinition[] = [
  {
    "name": "sparkle",
    "category": "interface",
    "keywords": [
      "sparkle",
      "interface",
      "interface-sparkle"
    ],
    "paths": [
      "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z",
      "M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"
    ]
  },
  {
    "name": "search",
    "category": "interface",
    "keywords": [
      "search",
      "interface",
      "interface-search"
    ],
    "paths": [
      "M20 20l-3.8-3.8",
      "M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "close",
    "category": "interface",
    "keywords": [
      "close",
      "interface",
      "interface-close"
    ],
    "paths": [
      "M6 6l12 12",
      "M18 6L6 18"
    ]
  },
  {
    "name": "check",
    "category": "interface",
    "keywords": [
      "check",
      "interface",
      "interface-check"
    ],
    "paths": [
      "M5 12.5l4.5 4.5L19 7.5"
    ]
  },
  {
    "name": "plus",
    "category": "interface",
    "keywords": [
      "plus",
      "interface",
      "interface-plus"
    ],
    "paths": [
      "M12 5v14",
      "M5 12h14"
    ]
  },
  {
    "name": "minus",
    "category": "interface",
    "keywords": [
      "minus",
      "interface",
      "interface-minus"
    ],
    "paths": [
      "M5 12h14"
    ]
  },
  {
    "name": "arrow-right",
    "category": "navigation",
    "keywords": [
      "arrow-right",
      "navigation",
      "navigation-arrow-right"
    ],
    "paths": [
      "M5 12h14",
      "M13 6l6 6-6 6"
    ]
  },
  {
    "name": "arrow-left",
    "category": "navigation",
    "keywords": [
      "arrow-left",
      "navigation",
      "navigation-arrow-left"
    ],
    "paths": [
      "M19 12H5",
      "M11 6l-6 6 6 6"
    ]
  },
  {
    "name": "chevron-down",
    "category": "navigation",
    "keywords": [
      "chevron-down",
      "navigation",
      "navigation-chevron-down"
    ],
    "paths": [
      "M6 9l6 6 6-6"
    ]
  },
  {
    "name": "chevron-right",
    "category": "navigation",
    "keywords": [
      "chevron-right",
      "navigation",
      "navigation-chevron-right"
    ],
    "paths": [
      "M9 6l6 6-6 6"
    ]
  },
  {
    "name": "menu",
    "category": "interface",
    "keywords": [
      "menu",
      "interface",
      "interface-menu"
    ],
    "paths": [
      "M4 7h16",
      "M4 12h16",
      "M4 17h16"
    ]
  },
  {
    "name": "home",
    "category": "navigation",
    "keywords": [
      "home",
      "navigation",
      "navigation-home"
    ],
    "paths": [
      "M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5z",
      "M9.5 20.5v-6h5v6"
    ]
  },
  {
    "name": "sun",
    "category": "weather",
    "keywords": [
      "sun",
      "weather",
      "weather-sun"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "moon",
    "category": "weather",
    "keywords": [
      "moon",
      "weather",
      "weather-moon"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "copy",
    "category": "interface",
    "keywords": [
      "copy",
      "interface",
      "interface-copy"
    ],
    "paths": [
      "M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1",
      "M8 8h12v12h-12z"
    ]
  },
  {
    "name": "code",
    "category": "developer",
    "keywords": [
      "code",
      "developer",
      "developer-code"
    ],
    "paths": [
      "M8.5 8L4 12l4.5 4",
      "M15.5 8L20 12l-4.5 4",
      "M13.5 5l-3 14"
    ]
  },
  {
    "name": "terminal",
    "category": "developer",
    "keywords": [
      "terminal",
      "developer",
      "developer-terminal"
    ],
    "paths": [
      "M7 10l3 2.5L7 15",
      "M12 15h5",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "layers",
    "category": "navigation",
    "keywords": [
      "layers",
      "navigation",
      "navigation-layers"
    ],
    "paths": [
      "M12 3l9 4.5-9 4.5-9-4.5L12 3z",
      "M3 12l9 4.5 9-4.5",
      "M3 16.5L12 21l9-4.5"
    ]
  },
  {
    "name": "palette",
    "category": "design",
    "keywords": [
      "palette",
      "design",
      "design-palette"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sliders",
    "category": "interface",
    "keywords": [
      "sliders",
      "interface",
      "interface-sliders"
    ],
    "paths": [
      "M4 7h7",
      "M15 7h5",
      "M4 17h3",
      "M11 17h9",
      "M11 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M7 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "bell",
    "category": "interface",
    "keywords": [
      "bell",
      "interface",
      "interface-bell"
    ],
    "paths": [
      "M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5z",
      "M10 19a2 2 0 0 0 4 0"
    ]
  },
  {
    "name": "mail",
    "category": "communication",
    "keywords": [
      "mail",
      "communication",
      "communication-mail"
    ],
    "paths": [
      "M3 7l9 6 9-6",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "lock",
    "category": "security",
    "keywords": [
      "lock",
      "security",
      "security-lock"
    ],
    "paths": [
      "M8 10.5V7.5a4 4 0 0 1 8 0v3",
      "M5 10.5h14v9.5h-14z"
    ]
  },
  {
    "name": "shield",
    "category": "security",
    "keywords": [
      "shield",
      "security",
      "security-shield"
    ],
    "paths": [
      "M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z"
    ]
  },
  {
    "name": "info",
    "category": "interface",
    "keywords": [
      "info",
      "interface",
      "interface-info"
    ],
    "paths": [
      "M12 11v5",
      "M12 8h.01",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "alert",
    "category": "interface",
    "keywords": [
      "alert",
      "interface",
      "interface-warning"
    ],
    "paths": [
      "M12 3.5L2.5 19.5h19L12 3.5z",
      "M12 9.5v4.5",
      "M12 16.5h.01"
    ]
  },
  {
    "name": "play",
    "category": "media",
    "keywords": [
      "play",
      "media",
      "media-play"
    ],
    "paths": [
      "M7 5l11 7-11 7V5z"
    ]
  },
  {
    "name": "pause",
    "category": "media",
    "keywords": [
      "pause",
      "media",
      "media-pause"
    ],
    "paths": [
      "M6 5h4v14h-4z",
      "M14 5h4v14h-4z"
    ]
  },
  {
    "name": "volume",
    "category": "media",
    "keywords": [
      "volume",
      "media",
      "media-volume-high"
    ],
    "paths": [
      "M4 9h4l5-4v14l-5-4H4V9z",
      "M16 8.5a5 5 0 0 1 0 7",
      "M18.5 6a8.5 8.5 0 0 1 0 12"
    ]
  },
  {
    "name": "download",
    "category": "interface",
    "keywords": [
      "download",
      "interface",
      "interface-download"
    ],
    "paths": [
      "M12 4v11",
      "M7.5 11.5L12 16l4.5-4.5",
      "M5 19.5h14"
    ]
  },
  {
    "name": "external-link",
    "category": "navigation",
    "keywords": [
      "external-link",
      "navigation",
      "navigation-external-link"
    ],
    "paths": [
      "M14 4.5h5.5V10",
      "M10.5 13.5L19.5 4.5",
      "M18.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5V7a1.5 1.5 0 0 1 1.5-1.5h5"
    ]
  },
  {
    "name": "zap",
    "category": "weather",
    "keywords": [
      "zap",
      "weather",
      "weather-lightning"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "interface-search",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "search"
    ],
    "paths": [
      "M20 20l-3.8-3.8",
      "M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "interface-close",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "close"
    ],
    "paths": [
      "M6 6l12 12",
      "M18 6L6 18"
    ]
  },
  {
    "name": "interface-check",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "check"
    ],
    "paths": [
      "M5 12.5l4.5 4.5L19 7.5"
    ]
  },
  {
    "name": "interface-plus",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "plus"
    ],
    "paths": [
      "M12 5v14",
      "M5 12h14"
    ]
  },
  {
    "name": "interface-minus",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "minus"
    ],
    "paths": [
      "M5 12h14"
    ]
  },
  {
    "name": "interface-menu",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "menu"
    ],
    "paths": [
      "M4 7h16",
      "M4 12h16",
      "M4 17h16"
    ]
  },
  {
    "name": "interface-more-horizontal",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "more",
      "horizontal"
    ],
    "paths": [
      "M5 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M17 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "interface-more-vertical",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "more",
      "vertical"
    ],
    "paths": [
      "M11 6a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M11 18a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "interface-settings",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "settings"
    ],
    "paths": [
      "M12 3v2",
      "M12 19v2",
      "M4.9 4.9l1.4 1.4",
      "M17.7 17.7l1.4 1.4",
      "M3 12h2",
      "M19 12h2",
      "M4.9 19.1l1.4-1.4",
      "M17.7 6.3l1.4-1.4",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "interface-sliders",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "sliders"
    ],
    "paths": [
      "M4 7h7",
      "M15 7h5",
      "M4 17h3",
      "M11 17h9",
      "M11 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M7 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "interface-filter",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "filter"
    ],
    "paths": [
      "M4 5h16l-6 7v6l-4 2v-8L4 5z"
    ]
  },
  {
    "name": "interface-sort",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "sort"
    ],
    "paths": [
      "M7 5v14",
      "M4 8l3-3 3 3",
      "M17 19V5",
      "M14 16l3 3 3-3"
    ]
  },
  {
    "name": "interface-copy",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "copy"
    ],
    "paths": [
      "M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1",
      "M8 8h12v12h-12z"
    ]
  },
  {
    "name": "interface-paste",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "paste"
    ],
    "paths": [
      "M9 3h6v4H9V3z",
      "M5 5h14v16h-14z"
    ]
  },
  {
    "name": "interface-cut",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "cut"
    ],
    "paths": [
      "M8.8 15.2L17 5",
      "M15.2 15.2L7 5",
      "M4.5 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M14.5 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "interface-edit",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "edit"
    ],
    "paths": [
      "M4 20h4l10-10-4-4L4 16v4z",
      "M13 7l4 4"
    ]
  },
  {
    "name": "interface-trash",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "trash"
    ],
    "paths": [
      "M4 7h16",
      "M9 7V4h6v3",
      "M6 7l1 13h10l1-13"
    ]
  },
  {
    "name": "interface-pin",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "pin"
    ],
    "paths": [
      "M12 17v4",
      "M7 4h10l-1.5 6 2 3H6.5l2-3L7 4z"
    ]
  },
  {
    "name": "interface-bookmark",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "bookmark"
    ],
    "paths": [
      "M6 4h12v16l-6-4-6 4V4z"
    ]
  },
  {
    "name": "interface-star",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "star"
    ],
    "paths": [
      "M12 3.5l2.6 5.4 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3.5z"
    ]
  },
  {
    "name": "interface-heart",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "heart"
    ],
    "paths": [
      "M12 20s-7.5-4.8-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z"
    ]
  },
  {
    "name": "interface-share",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "share"
    ],
    "paths": [
      "M8.2 10.8l7.6-4.1",
      "M8.2 13.2l7.6 4.1",
      "M15.5 5.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M3.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M15.5 18.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "interface-download",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "download"
    ],
    "paths": [
      "M12 4v11",
      "M7.5 11.5L12 16l4.5-4.5",
      "M5 19.5h14"
    ]
  },
  {
    "name": "interface-upload",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "upload"
    ],
    "paths": [
      "M12 16V5",
      "M7.5 9.5L12 5l4.5 4.5",
      "M5 19.5h14"
    ]
  },
  {
    "name": "interface-refresh",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "refresh"
    ],
    "paths": [
      "M20 11a8 8 0 0 0-14-4.5L4 8.5",
      "M4 4v4.5h4.5",
      "M4 13a8 8 0 0 0 14 4.5l2-2"
    ]
  },
  {
    "name": "interface-sync",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "sync"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 13.5-5.8L20 8.5",
      "M20 4v4.5h-4.5",
      "M20 12a8 8 0 0 1-13.5 5.8L4 15.5"
    ]
  },
  {
    "name": "interface-maximize",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "maximize"
    ],
    "paths": [
      "M4 9V4h5",
      "M20 9V4h-5",
      "M4 15v5h5",
      "M20 15v5h-5"
    ]
  },
  {
    "name": "interface-minimize",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "minimize"
    ],
    "paths": [
      "M9 4v5H4",
      "M15 4v5h5",
      "M9 20v-5H4",
      "M15 20v-5h5"
    ]
  },
  {
    "name": "interface-eye",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "eye"
    ],
    "paths": [
      "M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z",
      "M9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "interface-eye-off",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "eye",
      "off"
    ],
    "paths": [
      "M3 3l18 18",
      "M10.5 6.2A9.5 9.5 0 0 1 21.5 12a10 10 0 0 1-3 3.7",
      "M6.5 8.5A10 10 0 0 0 2.5 12s3.5 6 9.5 6c1.5 0 2.8-.3 4-.8"
    ]
  },
  {
    "name": "interface-grid",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "grid"
    ],
    "paths": [
      "M4 4h6.5v6.5h-6.5z",
      "M13.5 4h6.5v6.5h-6.5z",
      "M4 13.5h6.5v6.5h-6.5z",
      "M13.5 13.5h6.5v6.5h-6.5z"
    ]
  },
  {
    "name": "interface-list",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "list"
    ],
    "paths": [
      "M9 6h11",
      "M9 12h11",
      "M9 18h11",
      "M4 6a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M4 18a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "interface-kanban",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "kanban"
    ],
    "paths": [
      "M4 4h4v14h-4z",
      "M10 4h4v9h-4z",
      "M16 4h4v16h-4z"
    ]
  },
  {
    "name": "interface-sidebar",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "sidebar"
    ],
    "paths": [
      "M9 4v16",
      "M3 4h18v16h-18z"
    ]
  },
  {
    "name": "interface-bell",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "bell"
    ],
    "paths": [
      "M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5z",
      "M10 19a2 2 0 0 0 4 0"
    ]
  },
  {
    "name": "interface-info",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "info"
    ],
    "paths": [
      "M12 11v5",
      "M12 8h.01",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "interface-help",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "help"
    ],
    "paths": [
      "M9.5 9a2.5 2.5 0 0 1 5 .5c0 1.8-2.5 2.2-2.5 3.5",
      "M12 16.5h.01",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "interface-warning",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "warning"
    ],
    "paths": [
      "M12 3.5L2.5 19.5h19L12 3.5z",
      "M12 9.5v4.5",
      "M12 16.5h.01"
    ]
  },
  {
    "name": "interface-error",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "error"
    ],
    "paths": [
      "M9 9l6 6",
      "M15 9l-6 6",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "interface-sparkle",
    "category": "interface",
    "keywords": [
      "interface",
      "interface",
      "sparkle"
    ],
    "paths": [
      "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z",
      "M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"
    ]
  },
  {
    "name": "navigation-arrow-up",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "arrow",
      "up"
    ],
    "paths": [
      "M12 19V5",
      "M6 11l6-6 6 6"
    ]
  },
  {
    "name": "navigation-arrow-down",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "arrow",
      "down"
    ],
    "paths": [
      "M12 5v14",
      "M6 13l6 6 6-6"
    ]
  },
  {
    "name": "navigation-arrow-left",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "arrow",
      "left"
    ],
    "paths": [
      "M19 12H5",
      "M11 6l-6 6 6 6"
    ]
  },
  {
    "name": "navigation-arrow-right",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "arrow",
      "right"
    ],
    "paths": [
      "M5 12h14",
      "M13 6l6 6-6 6"
    ]
  },
  {
    "name": "navigation-arrow-up-right",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "arrow",
      "up",
      "right"
    ],
    "paths": [
      "M7 17L17 7",
      "M9 7h8v8"
    ]
  },
  {
    "name": "navigation-chevron-up",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "chevron",
      "up"
    ],
    "paths": [
      "M6 15l6-6 6 6"
    ]
  },
  {
    "name": "navigation-chevron-down",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "chevron",
      "down"
    ],
    "paths": [
      "M6 9l6 6 6-6"
    ]
  },
  {
    "name": "navigation-chevron-left",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "chevron",
      "left"
    ],
    "paths": [
      "M15 6l-6 6 6 6"
    ]
  },
  {
    "name": "navigation-chevron-right",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "chevron",
      "right"
    ],
    "paths": [
      "M9 6l6 6-6 6"
    ]
  },
  {
    "name": "navigation-chevrons-left",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "chevrons",
      "left"
    ],
    "paths": [
      "M11 7l-5 5 5 5",
      "M17 7l-5 5 5 5"
    ]
  },
  {
    "name": "navigation-chevrons-right",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "chevrons",
      "right"
    ],
    "paths": [
      "M7 7l5 5-5 5",
      "M13 7l5 5-5 5"
    ]
  },
  {
    "name": "navigation-home",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "home"
    ],
    "paths": [
      "M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5z",
      "M9.5 20.5v-6h5v6"
    ]
  },
  {
    "name": "navigation-compass",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "compass"
    ],
    "paths": [
      "M15.5 8.5l-2 5-5 2 2-5 5-2z",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "navigation-map",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "map"
    ],
    "paths": [
      "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z",
      "M9 4v14",
      "M15 6v14"
    ]
  },
  {
    "name": "navigation-map-pin",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "map",
      "pin"
    ],
    "paths": [
      "M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z",
      "M10 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "navigation-route",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "route"
    ],
    "paths": [
      "M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
      "M4 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M16 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "navigation-crosshair",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "crosshair"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "navigation-corner-up-left",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "corner",
      "up",
      "left"
    ],
    "paths": [
      "M9 14L4 9l5-5",
      "M20 20v-7a4 4 0 0 0-4-4H4"
    ]
  },
  {
    "name": "navigation-corner-up-right",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "corner",
      "up",
      "right"
    ],
    "paths": [
      "M15 14l5-5-5-5",
      "M4 20v-7a4 4 0 0 1 4-4h12"
    ]
  },
  {
    "name": "navigation-external-link",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "external",
      "link"
    ],
    "paths": [
      "M14 4.5h5.5V10",
      "M10.5 13.5L19.5 4.5",
      "M18.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5V7a1.5 1.5 0 0 1 1.5-1.5h5"
    ]
  },
  {
    "name": "navigation-link",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "link"
    ],
    "paths": [
      "M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.5 1.5",
      "M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.5-1.5"
    ]
  },
  {
    "name": "navigation-unlink",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "unlink"
    ],
    "paths": [
      "M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.5 1.5",
      "M4 4l16 16"
    ]
  },
  {
    "name": "navigation-move",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "move"
    ],
    "paths": [
      "M12 3v18",
      "M3 12h18",
      "M9 6l3-3 3 3",
      "M9 18l3 3 3-3"
    ]
  },
  {
    "name": "navigation-drag-handle",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "drag",
      "handle"
    ],
    "paths": [
      "M8 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M14 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M8 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M14 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "navigation-layers",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "layers"
    ],
    "paths": [
      "M12 3l9 4.5-9 4.5-9-4.5L12 3z",
      "M3 12l9 4.5 9-4.5",
      "M3 16.5L12 21l9-4.5"
    ]
  },
  {
    "name": "navigation-breadcrumb",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "breadcrumb"
    ],
    "paths": [
      "M4 12h3",
      "M9 10l2 2-2 2",
      "M13 12h3",
      "M18 10l2 2-2 2"
    ]
  },
  {
    "name": "navigation-tabs",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "tabs"
    ],
    "paths": [
      "M3 10h18",
      "M10 5v5",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "navigation-dock",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "dock"
    ],
    "paths": [
      "M3 14h18v6h-18z",
      "M7 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M11 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M15 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "navigation-drawer",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "drawer"
    ],
    "paths": [
      "M3 14h18",
      "M10 17h4",
      "M3 4h18v16h-18z"
    ]
  },
  {
    "name": "navigation-anchor",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "anchor"
    ],
    "paths": [
      "M12 8v13",
      "M5 13a7 7 0 0 0 14 0",
      "M9 11h6",
      "M10 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "navigation-flag",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "flag"
    ],
    "paths": [
      "M5 4v16",
      "M5 4h11l-2 4 2 4H5"
    ]
  },
  {
    "name": "navigation-signpost",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "signpost"
    ],
    "paths": [
      "M12 3v18",
      "M5 6h11l3 2.5L16 11H5V6z",
      "M19 13H8l-3 2.5L8 18h11v-5z"
    ]
  },
  {
    "name": "navigation-turn-left",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "turn",
      "left"
    ],
    "paths": [
      "M9 14L4 9l5-5",
      "M4 9h10a4 4 0 0 1 4 4v7"
    ]
  },
  {
    "name": "navigation-turn-right",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "turn",
      "right"
    ],
    "paths": [
      "M15 14l5-5-5-5",
      "M20 9H10a4 4 0 0 0-4 4v7"
    ]
  },
  {
    "name": "navigation-u-turn",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "u",
      "turn"
    ],
    "paths": [
      "M9 14l-4 4-4-4",
      "M5 18V9a6 6 0 0 1 12 0v9"
    ]
  },
  {
    "name": "navigation-orbit",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "orbit"
    ],
    "paths": [
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "navigation-radar",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "radar"
    ],
    "paths": [
      "M12 12l5-5",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "navigation-step-forward",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "step",
      "forward"
    ],
    "paths": [
      "M6 6l8 6-8 6V6z",
      "M18 6v12"
    ]
  },
  {
    "name": "navigation-step-back",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "step",
      "back"
    ],
    "paths": [
      "M18 6l-8 6 8 6V6z",
      "M6 6v12"
    ]
  },
  {
    "name": "navigation-portal",
    "category": "navigation",
    "keywords": [
      "navigation",
      "navigation",
      "portal"
    ],
    "paths": [
      "M4 12h16"
    ]
  },
  {
    "name": "finance-wallet",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "wallet"
    ],
    "paths": [
      "M4 6h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
      "M16 12h5v3h-5a1.5 1.5 0 0 1 0-3z",
      "M5 6V5a1 1 0 0 1 1-1h11"
    ]
  },
  {
    "name": "finance-bank",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "bank"
    ],
    "paths": [
      "M3 9l9-5 9 5H3z",
      "M5 10v8",
      "M9.5 10v8",
      "M14.5 10v8",
      "M19 10v8",
      "M3 20h18"
    ]
  },
  {
    "name": "finance-credit-card",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "credit",
      "card"
    ],
    "paths": [
      "M2 10h20",
      "M6 15h4",
      "M14 15h4",
      "M2 5h20v14h-20z"
    ]
  },
  {
    "name": "finance-coin",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "coin"
    ],
    "paths": [
      "M12 9v6",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "finance-coins",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "coins"
    ],
    "paths": [
      "M14.8 9.2A6 6 0 1 1 9.2 14.8",
      "M9.5 7v5",
      "M3.5 9.5a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "finance-dollar",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "dollar"
    ],
    "paths": [
      "M12 3v18",
      "M16.5 7.5c0-1.9-2-3-4.5-3s-4.5 1.1-4.5 3 1.8 2.8 4.5 3.5 4.5 1.5 4.5 3.5-2 3-4.5 3-4.5-1.1-4.5-3"
    ]
  },
  {
    "name": "finance-euro",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "euro"
    ],
    "paths": [
      "M17.5 6.5A6.5 6.5 0 0 0 7 12a6.5 6.5 0 0 0 10.5 5.5",
      "M5 10h9",
      "M5 14h9"
    ]
  },
  {
    "name": "finance-pound",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "pound"
    ],
    "paths": [
      "M16.5 7.5A4.5 4.5 0 0 0 8 9v6.5c0 2-1 3.5-2.5 4.5H17",
      "M6 13h8"
    ]
  },
  {
    "name": "finance-yen",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "yen"
    ],
    "paths": [
      "M6 4l6 8 6-8",
      "M12 12v8",
      "M7 13h10",
      "M7 16.5h10"
    ]
  },
  {
    "name": "finance-bitcoin",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "bitcoin"
    ],
    "paths": [
      "M7 5h6.5a3.25 3.25 0 0 1 0 6.5H7V5z",
      "M7 11.5h7.5a3.5 3.5 0 0 1 0 7H7v-7z",
      "M9.5 3v2",
      "M13.5 3v2",
      "M9.5 18.5V21",
      "M13.5 18.5V21"
    ]
  },
  {
    "name": "finance-vault",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "vault"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 20v1.5",
      "M18 20v1.5",
      "M3 4h18v16h-18z",
      "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
    ]
  },
  {
    "name": "finance-safe",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "safe"
    ],
    "paths": [
      "M6 8v7",
      "M7 19v2",
      "M17 19v2",
      "M3 4h18v15h-18z",
      "M10 11.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "finance-receipt",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "receipt"
    ],
    "paths": [
      "M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21V3z",
      "M8.5 8h7",
      "M8.5 12h7",
      "M8.5 16h4"
    ]
  },
  {
    "name": "finance-invoice",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "invoice"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      "M15 3v4h4",
      "M8 11h8",
      "M8 15h5"
    ]
  },
  {
    "name": "finance-calculator",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "calculator"
    ],
    "paths": [
      "M8 13h.01",
      "M12 13h.01",
      "M16 13h.01",
      "M8 17h.01",
      "M12 17h.01",
      "M16 17h.01",
      "M4 3h16v18h-16z",
      "M7 6h10v3h-10z"
    ]
  },
  {
    "name": "finance-ledger",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "ledger"
    ],
    "paths": [
      "M5 4h12a2 2 0 0 1 2 2v14H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
      "M8 4v16",
      "M11.5 9h4.5",
      "M11.5 13h4.5",
      "M11.5 17h3"
    ]
  },
  {
    "name": "finance-piggy-bank",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "piggy",
      "bank"
    ],
    "paths": [
      "M18 11c0-3.3-2.9-6-6.5-6S5 7.7 5 11c0 2.1 1.2 4 3 5v3h2.5v-1.5h3V19H16v-3c1.2-.8 2-2.2 2-3.5h2v-2h-2z",
      "M10 9h3",
      "M15.5 10.5h.01"
    ]
  },
  {
    "name": "finance-briefcase",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "briefcase"
    ],
    "paths": [
      "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
      "M3 13h18",
      "M11 13h2",
      "M3 7h18v13h-18z"
    ]
  },
  {
    "name": "finance-scale",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "scale"
    ],
    "paths": [
      "M12 4v16",
      "M8 20h8",
      "M4 8h16",
      "M4 8l-2 5a3 3 0 0 0 6 0l-2-5",
      "M18 8l-2 5a3 3 0 0 0 6 0l-2-5"
    ]
  },
  {
    "name": "finance-percent",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "percent"
    ],
    "paths": [
      "M18 6L6 18",
      "M5 7.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M14 16.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "finance-trend-up",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "trend",
      "up"
    ],
    "paths": [
      "M3 17l6-6 4 4 8-8",
      "M16 7h5v5"
    ]
  },
  {
    "name": "finance-trend-down",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "trend",
      "down"
    ],
    "paths": [
      "M3 7l6 6 4-4 8 8",
      "M16 17h5v-5"
    ]
  },
  {
    "name": "finance-candlestick",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "candlestick"
    ],
    "paths": [
      "M7 4v3",
      "M7 14v5",
      "M17 5v5",
      "M17 16v4",
      "M12 6v2",
      "M12 13v5",
      "M5 7h4v7h-4z",
      "M15 10h4v6h-4z"
    ]
  },
  {
    "name": "finance-pie-chart",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "pie",
      "chart"
    ],
    "paths": [
      "M21 12A9 9 0 1 1 12 3v9h9z",
      "M15 3.5A9 9 0 0 1 20.5 9H15V3.5z"
    ]
  },
  {
    "name": "finance-bar-chart",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "bar",
      "chart"
    ],
    "paths": [
      "M3 20h18",
      "M5 11h3v6h-3z",
      "M10.5 6h3v11h-3z",
      "M16 9h3v8h-3z"
    ]
  },
  {
    "name": "finance-transfer",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "transfer"
    ],
    "paths": [
      "M4 8h15",
      "M15 4l4 4-4 4",
      "M20 16H5",
      "M9 12l-4 4 4 4"
    ]
  },
  {
    "name": "finance-wire",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "wire"
    ],
    "paths": [
      "M7.5 12h9",
      "M12 7v10",
      "M2.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M16.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "finance-cheque",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "cheque"
    ],
    "paths": [
      "M5 10h8",
      "M5 14h5",
      "M15 14l1.5-2 1.5 2 1.5-1.5",
      "M2 6h20v12h-20z"
    ]
  },
  {
    "name": "finance-atm",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "atm"
    ],
    "paths": [
      "M7 8h10",
      "M7 8v11h10V8",
      "M10 13h4",
      "M3 4h18v7h-18z"
    ]
  },
  {
    "name": "finance-pos-terminal",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "pos",
      "terminal"
    ],
    "paths": [
      "M8 14h2",
      "M12 14h2",
      "M8 17h6",
      "M5 3h14v18h-14z",
      "M8 6h8v4h-8z"
    ]
  },
  {
    "name": "finance-tax",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "tax"
    ],
    "paths": [
      "M5 3h10l4 4v14H5a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 5 3z",
      "M15 3v4h4",
      "M9 11l6 6",
      "M8.5 11.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M13.5 16.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "finance-audit",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "audit"
    ],
    "paths": [
      "M6 3h10l4 4v13a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4.5A1.5 1.5 0 0 1 6 3z",
      "M8.5 14l2.2 2.2L15.5 11"
    ]
  },
  {
    "name": "finance-dividend",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "dividend"
    ],
    "paths": [
      "M10 10.5L8 14",
      "M14 10.5l2 3.5",
      "M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
      "M3 17a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
      "M14 17a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "finance-yield",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "yield"
    ],
    "paths": [
      "M12 20V9",
      "M12 13c-3 0-5-2-5-5 3 0 5 2 5 5z",
      "M12 11c3 0 5-2 5-5-3 0-5 2-5 5z",
      "M7 20h10"
    ]
  },
  {
    "name": "finance-collateral",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "collateral"
    ],
    "paths": [
      "M12 3l8 3v6c0 4.5-3.4 8-8 9.5C7.4 20 4 16.5 4 12V6l8-3z",
      "M9 12h6",
      "M12 9v6"
    ]
  },
  {
    "name": "finance-escrow",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "escrow"
    ],
    "paths": [
      "M8 10V7a4 4 0 0 1 8 0v3",
      "M5 10h14v10h-14z",
      "M10.5 15a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "finance-treasury",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "treasury"
    ],
    "paths": [
      "M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8z",
      "M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3",
      "M12 14v2"
    ]
  },
  {
    "name": "finance-gold-bar",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "gold",
      "bar"
    ],
    "paths": [
      "M5 18l2-6h10l2 6H5z",
      "M8 12l2-5h4l2 5"
    ]
  },
  {
    "name": "finance-diamond-asset",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "diamond",
      "asset"
    ],
    "paths": [
      "M6 4h12l4 5-10 11L2 9l4-5z",
      "M2 9h20",
      "M12 20L8.5 9 10 4",
      "M12 20l3.5-11L14 4"
    ]
  },
  {
    "name": "finance-portfolio",
    "category": "finance",
    "keywords": [
      "finance",
      "finance",
      "portfolio"
    ],
    "paths": [
      "M7 15l3.5-4 3 2.5L17 9",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "commerce-bag",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "bag"
    ],
    "paths": [
      "M5 8h14l-1 12H6L5 8z",
      "M9 8V6a3 3 0 0 1 6 0v2"
    ]
  },
  {
    "name": "commerce-cart",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "cart"
    ],
    "paths": [
      "M3 4h2l2.5 11h11l2-8H6.5",
      "M7.5 19a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0",
      "M15.5 19a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "commerce-basket",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "basket"
    ],
    "paths": [
      "M4 10h16l-1.5 9h-13L4 10z",
      "M8 10l3-5",
      "M16 10l-3-5"
    ]
  },
  {
    "name": "commerce-tag",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "tag"
    ],
    "paths": [
      "M4 11V4h7l9 9-7 7-9-9z",
      "M7 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "commerce-tags",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "tags"
    ],
    "paths": [
      "M3 10V4h6l8 8-6 6-8-8z",
      "M13 4h4l5 5-5 5"
    ]
  },
  {
    "name": "commerce-barcode",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "barcode"
    ],
    "paths": [
      "M4 6v12",
      "M8 6v12",
      "M11 6v12",
      "M15 6v12",
      "M19 6v12"
    ]
  },
  {
    "name": "commerce-qr-code",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "qr",
      "code"
    ],
    "paths": [
      "M14 14h2v2h-2z",
      "M18 14h2v6h-6v-2",
      "M4 4h6v6h-6z",
      "M14 4h6v6h-6z",
      "M4 14h6v6h-6z"
    ]
  },
  {
    "name": "commerce-storefront",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "storefront"
    ],
    "paths": [
      "M4 9l1.5-5h13L20 9",
      "M4 9a2.5 2.5 0 0 0 4 0 2.5 2.5 0 0 0 4 0 2.5 2.5 0 0 0 4 0 2.5 2.5 0 0 0 4 0",
      "M5 11v9h14v-9"
    ]
  },
  {
    "name": "commerce-package",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "package"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M12 12l8-4.5",
      "M12 12v9",
      "M12 12L4 7.5"
    ]
  },
  {
    "name": "commerce-box-open",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "box",
      "open"
    ],
    "paths": [
      "M3 8l9-4 9 4-9 4-9-4z",
      "M4 9v8l8 4 8-4V9",
      "M12 12v9"
    ]
  },
  {
    "name": "commerce-truck",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "truck"
    ],
    "paths": [
      "M15 9h4l3 3v4h-7V9z",
      "M2 6h13v10h-13z",
      "M4.5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M15.5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "commerce-shipping",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "shipping"
    ],
    "paths": [
      "M3 7h12v9H3z",
      "M15 10h4l2 2v4h-6",
      "M2 11h5",
      "M2 14h3"
    ]
  },
  {
    "name": "commerce-return",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "return"
    ],
    "paths": [
      "M9 14l-4-4 4-4",
      "M5 10h9a5 5 0 0 1 0 10H8"
    ]
  },
  {
    "name": "commerce-gift",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "gift"
    ],
    "paths": [
      "M3 7h18v3H3z",
      "M12 7v13",
      "M12 7c-2-3-5-2-5 0h5z",
      "M12 7c2-3 5-2 5 0h-5z",
      "M4 10h16v10h-16z"
    ]
  },
  {
    "name": "commerce-voucher",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "voucher"
    ],
    "paths": [
      "M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4V6z",
      "M10 6v12"
    ]
  },
  {
    "name": "commerce-coupon",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "coupon"
    ],
    "paths": [
      "M9 15l6-6",
      "M3 6h18v12h-18z",
      "M8.5 9.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M13.5 14.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "commerce-discount",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "discount"
    ],
    "paths": [
      "M9 15l6-6",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M8.5 9.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M13.5 14.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "commerce-wishlist",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "wishlist"
    ],
    "paths": [
      "M12 20s-7.5-4.8-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z"
    ]
  },
  {
    "name": "commerce-checkout",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "checkout"
    ],
    "paths": [
      "M9 12l2 2 4-4",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "commerce-order",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "order"
    ],
    "paths": [
      "M9 9h6",
      "M9 13h6",
      "M9 17h4",
      "M5 4h14v16h-14z"
    ]
  },
  {
    "name": "commerce-inventory",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "inventory"
    ],
    "paths": [
      "M3 4h7v7h-7z",
      "M14 4h7v7h-7z",
      "M3 14h7v7h-7z",
      "M14 14h7v7h-7z"
    ]
  },
  {
    "name": "commerce-warehouse",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "warehouse"
    ],
    "paths": [
      "M3 9l9-5 9 5v11H3V9z",
      "M8 13h8v7h-8z"
    ]
  },
  {
    "name": "commerce-hanger",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "hanger"
    ],
    "paths": [
      "M12 6a2 2 0 1 1 2 2l-2 2-9 6a1 1 0 0 0 .5 1.8h17a1 1 0 0 0 .5-1.8l-9-6"
    ]
  },
  {
    "name": "commerce-shoe",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "shoe"
    ],
    "paths": [
      "M4 16h16v3H4z",
      "M5 16l2-7 4 3 4-1 4 5"
    ]
  },
  {
    "name": "commerce-watch",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "watch"
    ],
    "paths": [
      "M12 10v2l1.5 1",
      "M9 2h6v4h-6z",
      "M9 18h6v4h-6z",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "commerce-ring",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "ring"
    ],
    "paths": [
      "M9 7l3-3 3 3-3 2-3-2z",
      "M6 14a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "commerce-perfume",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "perfume"
    ],
    "paths": [
      "M10 9V6h4v3",
      "M6 9h12v11h-12z",
      "M9 3h6v3h-6z"
    ]
  },
  {
    "name": "commerce-trophy",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "trophy"
    ],
    "paths": [
      "M7 4h10v6a5 5 0 0 1-10 0V4z",
      "M7 6H4v2a3 3 0 0 0 3 3",
      "M17 6h3v2a3 3 0 0 1-3 3",
      "M12 15v5",
      "M8 20h8"
    ]
  },
  {
    "name": "commerce-badge-sale",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "badge",
      "sale"
    ],
    "paths": [
      "M12 3l2.2 2 3-.2.8 2.9 2.6 1.5-.8 2.8.8 2.8-2.6 1.5-.8 2.9-3-.2L12 21l-2.2-2-3 .2-.8-2.9-2.6-1.5.8-2.8-.8-2.8 2.6-1.5.8-2.9 3 .2L12 3z",
      "M9.5 14.5l5-5"
    ]
  },
  {
    "name": "commerce-cash-register",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "cash",
      "register"
    ],
    "paths": [
      "M6 12V7h12v5",
      "M3 12h18v8h-18z",
      "M9 4h6v3h-6z"
    ]
  },
  {
    "name": "commerce-scale-weight",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "scale",
      "weight"
    ],
    "paths": [
      "M6 20h12l-2-10H8l-2 10z",
      "M10 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "commerce-handbag",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "handbag"
    ],
    "paths": [
      "M5 9h14l1 11H4L5 9z",
      "M8 9V6a4 4 0 0 1 8 0v3"
    ]
  },
  {
    "name": "commerce-hat",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "hat"
    ],
    "paths": [
      "M4 15h16",
      "M7 15l1-7h8l1 7"
    ]
  },
  {
    "name": "commerce-eyewear",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "eyewear"
    ],
    "paths": [
      "M10.5 13h3",
      "M3.5 13L5 7",
      "M20.5 13L19 7",
      "M3.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
      "M13.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "commerce-jacket",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "jacket"
    ],
    "paths": [
      "M7 4l5 3 5-3 3 5-2 2v9H6v-9L4 9l3-5z",
      "M12 7v13"
    ]
  },
  {
    "name": "commerce-loyalty-card",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "loyalty",
      "card"
    ],
    "paths": [
      "M12 9l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4L12 9z",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "commerce-price-list",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "price",
      "list"
    ],
    "paths": [
      "M5 4h14v16H5V4z",
      "M8 9h4",
      "M15 9h1",
      "M8 13h4",
      "M15 13h1",
      "M8 17h4",
      "M15 17h1"
    ]
  },
  {
    "name": "commerce-auction",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "auction"
    ],
    "paths": [
      "M13 4l5 5-3 3-5-5 3-3z",
      "M11 9l-6 6",
      "M4 20h10"
    ]
  },
  {
    "name": "commerce-handshake",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "handshake"
    ],
    "paths": [
      "M4 11l4-4 4 3 4-3 4 4-4 5-4-2-4 2-4-5z"
    ]
  },
  {
    "name": "commerce-verified-seller",
    "category": "commerce",
    "keywords": [
      "commerce",
      "commerce",
      "verified",
      "seller"
    ],
    "paths": [
      "M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6l7-3z",
      "M9 12l2 2 4-4"
    ]
  },
  {
    "name": "security-lock",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "lock"
    ],
    "paths": [
      "M8 10.5V7.5a4 4 0 0 1 8 0v3",
      "M5 10.5h14v9.5h-14z"
    ]
  },
  {
    "name": "security-unlock",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "unlock"
    ],
    "paths": [
      "M8 10.5V7.5a4 4 0 0 1 7.6-1.7",
      "M5 10.5h14v9.5h-14z"
    ]
  },
  {
    "name": "security-shield",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "shield"
    ],
    "paths": [
      "M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z"
    ]
  },
  {
    "name": "security-shield-check",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "shield",
      "check"
    ],
    "paths": [
      "M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z",
      "M9 12l2 2 4-4"
    ]
  },
  {
    "name": "security-shield-alert",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "shield",
      "alert"
    ],
    "paths": [
      "M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z",
      "M12 8.5v4",
      "M12 15.5h.01"
    ]
  },
  {
    "name": "security-key",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "key"
    ],
    "paths": [
      "M12.5 11.5l-7 7H8v-2.5h2.5V13.5",
      "M11.5 8.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
    ]
  },
  {
    "name": "security-keyhole",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "keyhole"
    ],
    "paths": [
      "M11 12l-1 5h4l-1-5",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M10 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "security-fingerprint",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "fingerprint"
    ],
    "paths": [
      "M6 12a6 6 0 0 1 12 0",
      "M9 12a3 3 0 0 1 6 0c0 3-1 5-2 7",
      "M12 12v4c0 2-.5 3.5-1 5"
    ]
  },
  {
    "name": "security-face-id",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "face",
      "id"
    ],
    "paths": [
      "M4 8V5a1 1 0 0 1 1-1h3",
      "M16 4h3a1 1 0 0 1 1 1v3",
      "M4 16v3a1 1 0 0 0 1 1h3",
      "M16 20h3a1 1 0 0 0 1-1v-3",
      "M9 9v2",
      "M15 9v2",
      "M9 15c1 1 5 1 6 0"
    ]
  },
  {
    "name": "security-iris-scan",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "iris",
      "scan"
    ],
    "paths": [
      "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z",
      "M12 12h.01",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "security-passkey",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "passkey"
    ],
    "paths": [
      "M4 19a5 5 0 0 1 8-4",
      "M17 16.5V20h2",
      "M6 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M14.5 14a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "security-otp",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "otp"
    ],
    "paths": [
      "M7 12h.01",
      "M10.5 12h.01",
      "M14 12h.01",
      "M17.5 12h.01",
      "M3 6h18v12h-18z"
    ]
  },
  {
    "name": "security-firewall",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "firewall"
    ],
    "paths": [
      "M3 10h18",
      "M3 15h18",
      "M9 5v5",
      "M15 10v5",
      "M9 15v4",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "security-vault-door",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "vault",
      "door"
    ],
    "paths": [
      "M12 4v5",
      "M12 15v5",
      "M4 12h5",
      "M15 12h5",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "security-cctv",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "cctv"
    ],
    "paths": [
      "M3 9l12-4 3 6-12 4-3-6z",
      "M15 12l4 2v4",
      "M7 13v5h4"
    ]
  },
  {
    "name": "security-badge-id",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "badge",
      "id"
    ],
    "paths": [
      "M7 16a3 3 0 0 1 6 0",
      "M15 10h2",
      "M15 14h2",
      "M4 4h16v16h-16z",
      "M8 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "security-passport",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "passport"
    ],
    "paths": [
      "M8.5 16h7",
      "M5 3h14v18h-14z",
      "M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "security-certificate",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "certificate"
    ],
    "paths": [
      "M14 17v4l1-1 1 1v-4",
      "M3 4h18v13h-18z",
      "M12 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "security-signature",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "signature"
    ],
    "paths": [
      "M3 17c2-4 4-4 5 0s3-5 5 0c1-2 3-2 4 0h4",
      "M3 20h18"
    ]
  },
  {
    "name": "security-encrypt",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "encrypt"
    ],
    "paths": [
      "M14 7h4v4",
      "M10 17H6v-4",
      "M4 4h7v7h-7z",
      "M13 13h7v7h-7z"
    ]
  },
  {
    "name": "security-decrypt",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "decrypt"
    ],
    "paths": [
      "M8 11V7a4 4 0 0 1 7.5-2",
      "M12 14v3",
      "M4 11h16v9h-16z"
    ]
  },
  {
    "name": "security-incognito",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "incognito"
    ],
    "paths": [
      "M4 11h16",
      "M6 11l2-5h8l2 5",
      "M6 15.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M13 15.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "security-vpn",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "vpn"
    ],
    "paths": [
      "M10 11V9.5a2 2 0 0 1 4 0V11",
      "M9 11h6v5h-6z",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "security-radar-scan",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "radar",
      "scan"
    ],
    "paths": [
      "M12 4v8l5.5 3.5",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "security-bug-shield",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "bug",
      "shield"
    ],
    "paths": [
      "M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z",
      "M9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "security-alarm",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "alarm"
    ],
    "paths": [
      "M6 18h12",
      "M8 18v-5a4 4 0 0 1 8 0v5",
      "M12 3v2",
      "M5 7l1.5 1.5",
      "M19 7l-1.5 1.5"
    ]
  },
  {
    "name": "security-siren",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "siren"
    ],
    "paths": [
      "M7 18h10l-1-8a4 4 0 0 0-8 0l-1 8z",
      "M5 20h14",
      "M12 2v3"
    ]
  },
  {
    "name": "security-access-card",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "access",
      "card"
    ],
    "paths": [
      "M7 11h4",
      "M7 15h8",
      "M3 5h18v14h-18z",
      "M14.5 10a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "security-pin-pad",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "pin",
      "pad"
    ],
    "paths": [
      "M9 8h.01",
      "M12 8h.01",
      "M15 8h.01",
      "M9 12h.01",
      "M12 12h.01",
      "M15 12h.01",
      "M9 16h6",
      "M5 3h14v18h-14z"
    ]
  },
  {
    "name": "security-two-factor",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "two",
      "factor"
    ],
    "paths": [
      "M15 9V7a2 2 0 0 1 4 0v2",
      "M3 5h8v14h-8z",
      "M13 9h8v10h-8z"
    ]
  },
  {
    "name": "security-audit-log",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "audit",
      "log"
    ],
    "paths": [
      "M5 4h14v16H5V4z",
      "M8 9h8",
      "M8 13h5",
      "M14 16l1.5 1.5L18 15"
    ]
  },
  {
    "name": "security-policy",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "policy"
    ],
    "paths": [
      "M6 3h9l4 4v14H6V3z",
      "M9 12h6",
      "M9 16h4"
    ]
  },
  {
    "name": "security-ban",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "ban"
    ],
    "paths": [
      "M5.7 5.7l12.6 12.6",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "security-quarantine",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "quarantine"
    ],
    "paths": [
      "M12 7v5",
      "M8 15h8",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "security-safe-box",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "safe",
      "box"
    ],
    "paths": [
      "M12 8.5v7",
      "M4 4h16v16h-16z",
      "M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "security-token-hardware",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "token",
      "hardware"
    ],
    "paths": [
      "M10 16h4",
      "M7 4h10v16h-10z",
      "M10 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "security-zero-trust",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "zero",
      "trust"
    ],
    "paths": [
      "M9 12h6",
      "M12 9v6",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "security-sentinel",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "sentinel"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M10 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "security-guard",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "guard"
    ],
    "paths": [
      "M6 20v-2a6 6 0 0 1 12 0v2",
      "M12 12v8",
      "M9 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "security-privacy",
    "category": "security",
    "keywords": [
      "security",
      "security",
      "privacy"
    ],
    "paths": [
      "M12 4a8 8 0 0 1 8 8",
      "M12 8a4 4 0 0 1 4 4",
      "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "communication-mail",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "mail"
    ],
    "paths": [
      "M3 7l9 6 9-6",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "communication-mail-open",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "mail",
      "open"
    ],
    "paths": [
      "M3 9l9-5 9 5v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z",
      "M3 9l9 5 9-5"
    ]
  },
  {
    "name": "communication-inbox",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "inbox"
    ],
    "paths": [
      "M4 5h16l2 9v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-5l2-9z",
      "M2 14h6l1.5 2h5L16 14h6"
    ]
  },
  {
    "name": "communication-send",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "send"
    ],
    "paths": [
      "M21 3L10 14",
      "M21 3l-6.5 18-4.5-7-7-4.5L21 3z"
    ]
  },
  {
    "name": "communication-reply",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "reply"
    ],
    "paths": [
      "M9 14l-5-5 5-5",
      "M4 9h10a6 6 0 0 1 6 6v3"
    ]
  },
  {
    "name": "communication-forward",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "forward"
    ],
    "paths": [
      "M15 14l5-5-5-5",
      "M20 9H10a6 6 0 0 0-6 6v3"
    ]
  },
  {
    "name": "communication-chat",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "chat"
    ],
    "paths": [
      "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 3v-3H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
    ]
  },
  {
    "name": "communication-message",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "message"
    ],
    "paths": [
      "M4 5h16v12H8l-4 3V5z",
      "M8 10h8",
      "M8 13h5"
    ]
  },
  {
    "name": "communication-messages",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "messages"
    ],
    "paths": [
      "M4 5h12v9H7l-3 2V5z",
      "M10 14v3h7l3 2v-9h-4"
    ]
  },
  {
    "name": "communication-quote",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "quote"
    ],
    "paths": [
      "M6 10h4v4H6v-4zm0 0c0-3 2-5 4-5",
      "M14 10h4v4h-4v-4zm0 0c0-3 2-5 4-5"
    ]
  },
  {
    "name": "communication-phone",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "phone"
    ],
    "paths": [
      "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
    ]
  },
  {
    "name": "communication-phone-call",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "phone",
      "call"
    ],
    "paths": [
      "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
      "M15 5a4 4 0 0 1 4 4",
      "M15 2a7 7 0 0 1 7 7"
    ]
  },
  {
    "name": "communication-phone-off",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "phone",
      "off"
    ],
    "paths": [
      "M3 3l18 18",
      "M6 4h3l1.5 4",
      "M16 16l4 1v3a2 2 0 0 1-2 2A15 15 0 0 1 4 9"
    ]
  },
  {
    "name": "communication-voicemail",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "voicemail"
    ],
    "paths": [
      "M6.5 15.5h11",
      "M3 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
      "M14 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "communication-video-call",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "video",
      "call"
    ],
    "paths": [
      "M16 10l5-3v10l-5-3v-4z",
      "M3 6h13v12h-13z"
    ]
  },
  {
    "name": "communication-megaphone",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "megaphone"
    ],
    "paths": [
      "M4 11l14-6v14L4 13v-2z",
      "M7 14l1.5 5H11l-1-4"
    ]
  },
  {
    "name": "communication-broadcast",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "broadcast"
    ],
    "paths": [
      "M8.5 8.5a5 5 0 0 0 0 7",
      "M15.5 8.5a5 5 0 0 1 0 7",
      "M5.5 5.5a9 9 0 0 0 0 13",
      "M18.5 5.5a9 9 0 0 1 0 13",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "communication-rss",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "rss"
    ],
    "paths": [
      "M5 11a8 8 0 0 1 8 8",
      "M5 5a14 14 0 0 1 14 14",
      "M4.5 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "communication-at-sign",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "at",
      "sign"
    ],
    "paths": [
      "M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-4 7.5",
      "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
    ]
  },
  {
    "name": "communication-hash",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "hash"
    ],
    "paths": [
      "M4 9h16",
      "M4 15h16",
      "M10 4L8 20",
      "M16 4l-2 16"
    ]
  },
  {
    "name": "communication-mention",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "mention"
    ],
    "paths": [
      "M15 12v2.5",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "communication-thread",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "thread"
    ],
    "paths": [
      "M5 7h14",
      "M8 12h11",
      "M8 17h8",
      "M5 7v10"
    ]
  },
  {
    "name": "communication-paper-plane",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "paper",
      "plane"
    ],
    "paths": [
      "M3 11l18-7-7 18-3-8-8-3z"
    ]
  },
  {
    "name": "communication-newsletter",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "newsletter"
    ],
    "paths": [
      "M8 9h8",
      "M8 13h8",
      "M8 17h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "communication-bulletin",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "bulletin"
    ],
    "paths": [
      "M12 3v2",
      "M8 11h8",
      "M8 15h5",
      "M4 5h16v14h-16z"
    ]
  },
  {
    "name": "communication-translate",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "translate"
    ],
    "paths": [
      "M4 6h8",
      "M8 4v2c0 4-2 7-4 9",
      "M6 10c1.5 2 3 3.5 5 4.5",
      "M13 19l3.5-9 3.5 9",
      "M14.5 16h4"
    ]
  },
  {
    "name": "communication-globe-chat",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "globe",
      "chat"
    ],
    "paths": [
      "M4 12h16",
      "M12 4a12 12 0 0 1 0 16",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "communication-microphone",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "microphone"
    ],
    "paths": [
      "M5 11a7 7 0 0 0 14 0",
      "M12 18v3",
      "M9 21h6",
      "M9 3h6v10h-6z"
    ]
  },
  {
    "name": "communication-mic-off",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "mic",
      "off"
    ],
    "paths": [
      "M3 3l18 18",
      "M5 11a7 7 0 0 0 11 5.7",
      "M9 3h6v9h-6z"
    ]
  },
  {
    "name": "communication-speaker",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "speaker"
    ],
    "paths": [
      "M5 9h4l5-4v14l-5-4H5V9z",
      "M17 9a4 4 0 0 1 0 6"
    ]
  },
  {
    "name": "communication-bell-ring",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "bell",
      "ring"
    ],
    "paths": [
      "M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5z",
      "M10 19a2 2 0 0 0 4 0",
      "M4 5L2 7",
      "M20 5l2 2"
    ]
  },
  {
    "name": "communication-notification-dot",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "notification",
      "dot"
    ],
    "paths": [
      "M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5z",
      "M16 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "communication-support",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "support"
    ],
    "paths": [
      "M5.6 5.6l4.2 4.2",
      "M14.2 14.2l4.2 4.2",
      "M18.4 5.6l-4.2 4.2",
      "M9.8 14.2l-4.2 4.2",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "communication-headset",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "headset"
    ],
    "paths": [
      "M4 13a8 8 0 0 1 16 0",
      "M19 19v1a2 2 0 0 1-2 2h-3",
      "M3 13h4v6h-4z",
      "M17 13h4v6h-4z"
    ]
  },
  {
    "name": "communication-concierge",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "concierge"
    ],
    "paths": [
      "M4 17h16",
      "M6 17a6 6 0 0 1 12 0",
      "M12 8v3",
      "M10 8h4"
    ]
  },
  {
    "name": "communication-letter",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "letter"
    ],
    "paths": [
      "M7 9h10",
      "M7 13h7",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "communication-stamp",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "stamp"
    ],
    "paths": [
      "M4 4h16v16h-16z",
      "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
    ]
  },
  {
    "name": "communication-postcard",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "postcard"
    ],
    "paths": [
      "M12 8v8",
      "M2 5h20v14h-20z",
      "M15 8h4v4h-4z"
    ]
  },
  {
    "name": "communication-fax",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "fax"
    ],
    "paths": [
      "M7 9V4h10v5",
      "M8 14h8",
      "M4 9h16v11h-16z"
    ]
  },
  {
    "name": "communication-satellite",
    "category": "communication",
    "keywords": [
      "communication",
      "communication",
      "satellite"
    ],
    "paths": [
      "M13 7l4 4-6 6-4-4 6-6z",
      "M4 4l5 5",
      "M15 15l5 5"
    ]
  },
  {
    "name": "media-play",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "play"
    ],
    "paths": [
      "M7 5l11 7-11 7V5z"
    ]
  },
  {
    "name": "media-pause",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "pause"
    ],
    "paths": [
      "M6 5h4v14h-4z",
      "M14 5h4v14h-4z"
    ]
  },
  {
    "name": "media-stop",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "stop"
    ],
    "paths": [
      "M6 6h12v12h-12z"
    ]
  },
  {
    "name": "media-next",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "next"
    ],
    "paths": [
      "M5 6l8 6-8 6V6z",
      "M17 6v12"
    ]
  },
  {
    "name": "media-previous",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "previous"
    ],
    "paths": [
      "M19 6l-8 6 8 6V6z",
      "M7 6v12"
    ]
  },
  {
    "name": "media-fast-forward",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "fast",
      "forward"
    ],
    "paths": [
      "M4 6l7 6-7 6V6z",
      "M13 6l7 6-7 6V6z"
    ]
  },
  {
    "name": "media-rewind",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "rewind"
    ],
    "paths": [
      "M11 6l-7 6 7 6V6z",
      "M20 6l-7 6 7 6V6z"
    ]
  },
  {
    "name": "media-shuffle",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "shuffle"
    ],
    "paths": [
      "M4 7h4l8 10h4",
      "M4 17h4l2-2.5",
      "M14 9.5L16 7h4"
    ]
  },
  {
    "name": "media-repeat",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "repeat"
    ],
    "paths": [
      "M17 4l3 3-3 3",
      "M4 11V9a2 2 0 0 1 2-2h14",
      "M7 20l-3-3 3-3",
      "M20 13v2a2 2 0 0 1-2 2H4"
    ]
  },
  {
    "name": "media-volume-high",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "volume",
      "high"
    ],
    "paths": [
      "M4 9h4l5-4v14l-5-4H4V9z",
      "M16 8.5a5 5 0 0 1 0 7",
      "M18.5 6a8.5 8.5 0 0 1 0 12"
    ]
  },
  {
    "name": "media-volume-low",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "volume",
      "low"
    ],
    "paths": [
      "M4 9h4l5-4v14l-5-4H4V9z",
      "M16 9.5a3.5 3.5 0 0 1 0 5"
    ]
  },
  {
    "name": "media-volume-mute",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "volume",
      "mute"
    ],
    "paths": [
      "M4 9h4l5-4v14l-5-4H4V9z",
      "M16 9l5 6",
      "M21 9l-5 6"
    ]
  },
  {
    "name": "media-waveform",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "waveform"
    ],
    "paths": [
      "M4 12v1",
      "M8 8v8",
      "M12 5v14",
      "M16 8v8",
      "M20 11v2"
    ]
  },
  {
    "name": "media-equalizer",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "equalizer"
    ],
    "paths": [
      "M6 18v-5",
      "M10 18V8",
      "M14 18v-8",
      "M18 18V6"
    ]
  },
  {
    "name": "media-music-note",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "music",
      "note"
    ],
    "paths": [
      "M9 17V6l10-2v11",
      "M4.5 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M14.5 15a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "media-vinyl",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "vinyl"
    ],
    "paths": [
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M11.5 12a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0"
    ]
  },
  {
    "name": "media-cassette",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "cassette"
    ],
    "paths": [
      "M8 13h8",
      "M6 19l2-3h8l2 3",
      "M2 5h20v14h-20z",
      "M6 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M14 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "media-headphones",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "headphones"
    ],
    "paths": [
      "M4 13a8 8 0 0 1 16 0",
      "M3 13h4v6h-4z",
      "M17 13h4v6h-4z"
    ]
  },
  {
    "name": "media-camera",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "camera"
    ],
    "paths": [
      "M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z",
      "M8.5 13a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "media-video",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "video"
    ],
    "paths": [
      "M16 10l5-3v10l-5-3v-4z",
      "M3 6h13v12h-13z"
    ]
  },
  {
    "name": "media-film",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "film"
    ],
    "paths": [
      "M7 4v16",
      "M17 4v16",
      "M3 12h18",
      "M3 4h18v16h-18z"
    ]
  },
  {
    "name": "media-clapperboard",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "clapperboard"
    ],
    "paths": [
      "M4 9h16v11H4V9z",
      "M4 9l15-4 1 3-16 1z"
    ]
  },
  {
    "name": "media-aperture",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "aperture"
    ],
    "paths": [
      "M14.3 8l5.7 9.9",
      "M9.7 8h11.4",
      "M7.4 12l5.7-9.9",
      "M9.7 16L4 6.1",
      "M14.3 16H2.9",
      "M16.6 12l-5.7 9.9",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "media-focus",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "focus"
    ],
    "paths": [
      "M4 8V5a1 1 0 0 1 1-1h3",
      "M16 4h3a1 1 0 0 1 1 1v3",
      "M4 16v3a1 1 0 0 0 1 1h3",
      "M16 20h3a1 1 0 0 0 1-1v-3",
      "M9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "media-image",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "image"
    ],
    "paths": [
      "M4 17l5-5 4 4 3-3 4 4",
      "M3 4h18v16h-18z",
      "M7 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "media-gallery",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "gallery"
    ],
    "paths": [
      "M3 16V5a2 2 0 0 1 2-2h12",
      "M6 6h15v14h-15z"
    ]
  },
  {
    "name": "media-crop",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "crop"
    ],
    "paths": [
      "M6 3v13a2 2 0 0 0 2 2h13",
      "M3 6h13a2 2 0 0 1 2 2v13"
    ]
  },
  {
    "name": "media-brightness",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "brightness"
    ],
    "paths": [
      "M12 3v2",
      "M12 19v2",
      "M3 12h2",
      "M19 12h2",
      "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
    ]
  },
  {
    "name": "media-contrast",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "contrast"
    ],
    "paths": [
      "M12 3v18a9 9 0 0 0 0-18z",
      "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"
    ]
  },
  {
    "name": "media-magic-wand",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "magic",
      "wand"
    ],
    "paths": [
      "M4 20L18 6",
      "M15 4v3",
      "M20 9h-3",
      "M19 4l-1.5 1.5"
    ]
  },
  {
    "name": "media-subtitles",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "subtitles"
    ],
    "paths": [
      "M7 13h4",
      "M13 13h4",
      "M7 16h7",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "media-cast",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "cast"
    ],
    "paths": [
      "M3 18h.01",
      "M3 14a4 4 0 0 1 4 4",
      "M3 10a8 8 0 0 1 8 8",
      "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"
    ]
  },
  {
    "name": "media-airplay",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "airplay"
    ],
    "paths": [
      "M5 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-1",
      "M12 15l5 5H7l5-5z"
    ]
  },
  {
    "name": "media-fullscreen",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "fullscreen"
    ],
    "paths": [
      "M4 9V4h5",
      "M20 9V4h-5",
      "M4 15v5h5",
      "M20 15v5h-5"
    ]
  },
  {
    "name": "media-pip",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "pip"
    ],
    "paths": [
      "M3 5h18v14h-18z",
      "M12 11h6v5h-6z"
    ]
  },
  {
    "name": "media-radio",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "radio"
    ],
    "paths": [
      "M6 8l10-4",
      "M14 12h4",
      "M14 16h4",
      "M3 8h18v12h-18z",
      "M6 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "media-podcast",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "podcast"
    ],
    "paths": [
      "M12 13v7",
      "M8 15a5 5 0 0 1 0-8",
      "M16 15a5 5 0 0 0 0-8",
      "M10 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "media-studio-mic",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "studio",
      "mic"
    ],
    "paths": [
      "M6 12v2a6 6 0 0 0 12 0v-2",
      "M12 20v1",
      "M9 3h6v10h-6z"
    ]
  },
  {
    "name": "media-turntable",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "turntable"
    ],
    "paths": [
      "M18 7v7l-2 2",
      "M3 4h18v16h-18z",
      "M5 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "media-projector",
    "category": "media",
    "keywords": [
      "media",
      "media",
      "projector"
    ],
    "paths": [
      "M18 11l3-2v7l-3-2",
      "M3 8h15v9h-15z",
      "M6.5 12.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "developer-code",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "code"
    ],
    "paths": [
      "M8.5 8L4 12l4.5 4",
      "M15.5 8L20 12l-4.5 4",
      "M13.5 5l-3 14"
    ]
  },
  {
    "name": "developer-terminal",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "terminal"
    ],
    "paths": [
      "M7 10l3 2.5L7 15",
      "M12 15h5",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "developer-brackets",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "brackets"
    ],
    "paths": [
      "M8 5H5v14h3",
      "M16 5h3v14h-3"
    ]
  },
  {
    "name": "developer-braces",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "braces"
    ],
    "paths": [
      "M8 4c-1.5 0-2 1-2 2.5v3c0 1-.5 2-1.5 2.5 1 .5 1.5 1.5 1.5 2.5v3c0 1.5.5 2.5 2 2.5",
      "M16 4c1.5 0 2 1 2 2.5v3c0 1 .5 2 1.5 2.5-1 .5-1.5 1.5-1.5 2.5v3c0 1.5-.5 2.5-2 2.5"
    ]
  },
  {
    "name": "developer-git-branch",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "git",
      "branch"
    ],
    "paths": [
      "M7 8v8",
      "M17 11a5 5 0 0 1-5 5H7",
      "M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M15 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "developer-git-commit",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "git",
      "commit"
    ],
    "paths": [
      "M3 12h6",
      "M15 12h6",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "developer-git-merge",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "git",
      "merge"
    ],
    "paths": [
      "M7 8v8",
      "M7 8a7 7 0 0 0 8 7",
      "M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M15 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "developer-git-pull-request",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "git",
      "pull",
      "request"
    ],
    "paths": [
      "M7 8v8",
      "M17 16V9a3 3 0 0 0-3-3h-2",
      "M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "developer-git-fork",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "git",
      "fork"
    ],
    "paths": [
      "M7 8v2a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V8",
      "M12 13v3",
      "M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M15 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M10 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "developer-bug",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "bug"
    ],
    "paths": [
      "M12 8V4",
      "M4 11h4",
      "M16 11h4",
      "M4 16h4",
      "M16 16h4",
      "M8 8h8v10h-8z"
    ]
  },
  {
    "name": "developer-cpu",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "cpu"
    ],
    "paths": [
      "M9.5 4v3",
      "M14.5 4v3",
      "M9.5 17v3",
      "M14.5 17v3",
      "M4 9.5h3",
      "M4 14.5h3",
      "M17 9.5h3",
      "M17 14.5h3",
      "M7 7h10v10h-10z"
    ]
  },
  {
    "name": "developer-chip",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "chip"
    ],
    "paths": [
      "M6 6h12v12h-12z",
      "M10 10h4v4h-4z"
    ]
  },
  {
    "name": "developer-database",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "database"
    ],
    "paths": [
      "M5 6.5v11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-11",
      "M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"
    ]
  },
  {
    "name": "developer-server",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "server"
    ],
    "paths": [
      "M8 7h.01",
      "M8 17h.01",
      "M4 4h16v6h-16z",
      "M4 14h16v6h-16z"
    ]
  },
  {
    "name": "developer-api",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "api"
    ],
    "paths": [
      "M4 15l2.5-6L9 15",
      "M5 13h3",
      "M12 15V9h2.5a1.5 1.5 0 0 1 0 3H12",
      "M19 9v6"
    ]
  },
  {
    "name": "developer-webhook",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "webhook"
    ],
    "paths": [
      "M10.5 9L8 13.8",
      "M13.5 9l2.5 4.8",
      "M9.5 7a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M4.5 16a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
      "M14.5 16a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "developer-sdk",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "sdk"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M12 12l8-4.5",
      "M12 12v9"
    ]
  },
  {
    "name": "developer-package",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "package"
    ],
    "paths": [
      "M9 7V4h6v3",
      "M12 11v5",
      "M4 7h16v13h-16z"
    ]
  },
  {
    "name": "developer-container",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "container"
    ],
    "paths": [
      "M8 6v12",
      "M12 6v12",
      "M16 6v12",
      "M3 6h18v12h-18z"
    ]
  },
  {
    "name": "developer-docker",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "docker"
    ],
    "paths": [
      "M4 13h16c0 4-3 7-8 7s-8-3-8-7z",
      "M7 9h3v3h-3z",
      "M11 9h3v3h-3z",
      "M11 5h3v3h-3z"
    ]
  },
  {
    "name": "developer-regex",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "regex"
    ],
    "paths": [
      "M5 12h6",
      "M8 9v6",
      "M15 9l4 6",
      "M19 9l-4 6"
    ]
  },
  {
    "name": "developer-function",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "function"
    ],
    "paths": [
      "M15 4c-2 0-3 1.5-3 4v8c0 2.5-1 4-3 4",
      "M8 11h7"
    ]
  },
  {
    "name": "developer-variable",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "variable"
    ],
    "paths": [
      "M9 9l6 6",
      "M15 9l-6 6",
      "M4 5h16v14h-16z"
    ]
  },
  {
    "name": "developer-constant",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "constant"
    ],
    "paths": [
      "M15 9.5a3.5 3.5 0 0 0-5 2.5 3.5 3.5 0 0 0 5 2.5",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "developer-array",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "array"
    ],
    "paths": [
      "M7 5H5v14h2",
      "M17 5h2v14h-2",
      "M9 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M13 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "developer-object",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "object"
    ],
    "paths": [
      "M7 6c-1.5 0-2 1-2 2.5v2c0 1-.5 1.5-1.5 1.5 1 0 1.5.5 1.5 1.5v2c0 1.5.5 2.5 2 2.5",
      "M17 6c1.5 0 2 1 2 2.5v2c0 1 .5 1.5 1.5 1.5-1 0-1.5.5-1.5 1.5v2c0 1.5-.5 2.5-2 2.5"
    ]
  },
  {
    "name": "developer-boolean",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "boolean"
    ],
    "paths": [
      "M3 8h18v8h-18z",
      "M13.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0"
    ]
  },
  {
    "name": "developer-command",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "command"
    ],
    "paths": [
      "M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
    ]
  },
  {
    "name": "developer-shortcut",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "shortcut"
    ],
    "paths": [
      "M4 5h7v7h-7z",
      "M13 12h7v7h-7z"
    ]
  },
  {
    "name": "developer-console",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "console"
    ],
    "paths": [
      "M3 9h18",
      "M7 13l2 2-2 2",
      "M3 4h18v16h-18z"
    ]
  },
  {
    "name": "developer-inspect",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "inspect"
    ],
    "paths": [
      "M12 12l5 5",
      "M12 12h4",
      "M12 12v4",
      "M3 4h18v16h-18z"
    ]
  },
  {
    "name": "developer-diff",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "diff"
    ],
    "paths": [
      "M6.5 9h2",
      "M15.5 9h2",
      "M16.5 8v2",
      "M4 4h7v16h-7z",
      "M13 4h7v16h-7z"
    ]
  },
  {
    "name": "developer-schema",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "schema"
    ],
    "paths": [
      "M12 7v5",
      "M6.5 16v-4h11v4",
      "M8 3h8v4h-8z",
      "M3 16h7v4h-7z",
      "M14 16h7v4h-7z"
    ]
  },
  {
    "name": "developer-pipeline",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "pipeline"
    ],
    "paths": [
      "M7 12h3",
      "M14 12h3",
      "M3 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
      "M17 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "developer-deploy",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "deploy"
    ],
    "paths": [
      "M12 3l4 8H8l4-8z",
      "M10 11v6h4v-6",
      "M8 20h8"
    ]
  },
  {
    "name": "developer-rollback",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "rollback"
    ],
    "paths": [
      "M9 14l-5-5 5-5",
      "M4 9h11a5 5 0 0 1 0 10h-4"
    ]
  },
  {
    "name": "developer-feature-flag",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "feature",
      "flag"
    ],
    "paths": [
      "M5 4v16",
      "M5 4h11l-2 4 2 4H5"
    ]
  },
  {
    "name": "developer-benchmark",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "benchmark"
    ],
    "paths": [
      "M12 13l4-4",
      "M9 3h6",
      "M4 13a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "developer-profiler",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "profiler"
    ],
    "paths": [
      "M4 18h16",
      "M5 15l4-7 4 4 6-8"
    ]
  },
  {
    "name": "developer-linter",
    "category": "developer",
    "keywords": [
      "developer",
      "developer",
      "linter"
    ],
    "paths": [
      "M5 12l4 4L19 6",
      "M5 18h14"
    ]
  },
  {
    "name": "files-file",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M15 3v4h4"
    ]
  },
  {
    "name": "files-file-text",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "text"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M8 11h8",
      "M8 15h5"
    ]
  },
  {
    "name": "files-file-code",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "code"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M10 12l-2 2 2 2",
      "M14 12l2 2-2 2"
    ]
  },
  {
    "name": "files-file-pdf",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "pdf"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M8 14h8"
    ]
  },
  {
    "name": "files-file-image",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "image"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M8 17l3-3 3 3",
      "M9 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "files-file-video",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "video"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M10 11l5 3-5 3v-6z"
    ]
  },
  {
    "name": "files-file-audio",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "audio"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M10 16v-5l4-1v5"
    ]
  },
  {
    "name": "files-file-csv",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "csv"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M8 12h8",
      "M12 10v7"
    ]
  },
  {
    "name": "files-file-json",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "json"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M9 12c-1 0-1 2-1 2s0 2 1 2",
      "M15 12c1 0 1 2 1 2s0 2-1 2"
    ]
  },
  {
    "name": "files-file-zip",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "zip"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M11 6v10",
      "M10 8h2",
      "M10 11h2",
      "M10 14h2"
    ]
  },
  {
    "name": "files-file-plus",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "plus"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M12 11v6",
      "M9 14h6"
    ]
  },
  {
    "name": "files-file-minus",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "minus"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M9 14h6"
    ]
  },
  {
    "name": "files-file-check",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "check"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M9 14l2 2 4-4"
    ]
  },
  {
    "name": "files-file-lock",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "file",
      "lock"
    ],
    "paths": [
      "M6 3h9l4 4v14H6a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 6 3z",
      "M10.5 13v-1.5a1.5 1.5 0 0 1 3 0V13",
      "M9 13h6v4h-6z"
    ]
  },
  {
    "name": "files-folder",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "folder"
    ],
    "paths": [
      "M3 6h6l2 2h10v11a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 19V6z"
    ]
  },
  {
    "name": "files-folder-open",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "folder",
      "open"
    ],
    "paths": [
      "M3 6h6l2 2h9v3H5l-2 8V6z",
      "M5 11h16l-2 8H3l2-8z"
    ]
  },
  {
    "name": "files-folder-plus",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "folder",
      "plus"
    ],
    "paths": [
      "M3 6h6l2 2h10v11H3V6z",
      "M12 11v5",
      "M9.5 13.5h5"
    ]
  },
  {
    "name": "files-folder-lock",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "folder",
      "lock"
    ],
    "paths": [
      "M3 6h6l2 2h10v11H3V6z",
      "M9.5 12.5h5v3.5h-5z"
    ]
  },
  {
    "name": "files-folder-archive",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "folder",
      "archive"
    ],
    "paths": [
      "M3 6h6l2 2h10v11H3V6z",
      "M12 10v6",
      "M10 13h4"
    ]
  },
  {
    "name": "files-clipboard",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "clipboard"
    ],
    "paths": [
      "M9 3h6v3H9V3z",
      "M5 4h14v17h-14z"
    ]
  },
  {
    "name": "files-clipboard-check",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "clipboard",
      "check"
    ],
    "paths": [
      "M9 13l2 2 4-4",
      "M5 4h14v17h-14z"
    ]
  },
  {
    "name": "files-notebook",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "notebook"
    ],
    "paths": [
      "M9 3v18",
      "M12 8h4",
      "M12 12h4",
      "M5 3h14v18h-14z"
    ]
  },
  {
    "name": "files-journal",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "journal"
    ],
    "paths": [
      "M3 7h4",
      "M3 12h4",
      "M3 17h4",
      "M5 3h14v18h-14z"
    ]
  },
  {
    "name": "files-book",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "book"
    ],
    "paths": [
      "M5 4h13v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
      "M3 16h15"
    ]
  },
  {
    "name": "files-book-open",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "book",
      "open"
    ],
    "paths": [
      "M3 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H3V5z",
      "M21 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h7V5z"
    ]
  },
  {
    "name": "files-archive",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "archive"
    ],
    "paths": [
      "M5 8v11h14V8",
      "M10 12h4",
      "M3 4h18v4h-18z"
    ]
  },
  {
    "name": "files-box",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "box"
    ],
    "paths": [
      "M4 8l8-4 8 4v8l-8 4-8-4V8z",
      "M4 8l8 4 8-4"
    ]
  },
  {
    "name": "files-drawer",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "drawer"
    ],
    "paths": [
      "M4 12h16",
      "M10 8h4",
      "M10 16h4",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "files-paperclip",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "paperclip"
    ],
    "paths": [
      "M15 7l-6.5 6.5a2.1 2.1 0 0 0 3 3L18 10a4.2 4.2 0 0 0-6-6L5.5 10.5a6.4 6.4 0 0 0 9 9L20 14"
    ]
  },
  {
    "name": "files-staple",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "staple"
    ],
    "paths": [
      "M5 17V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8",
      "M5 17h14"
    ]
  },
  {
    "name": "files-printer",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "printer"
    ],
    "paths": [
      "M6 9V4h12v5",
      "M3 9h18v8h-18z",
      "M7 14h10v6h-10z"
    ]
  },
  {
    "name": "files-scanner",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "scanner"
    ],
    "paths": [
      "M4 10l16-4",
      "M7 16h10",
      "M3 13h18v7h-18z"
    ]
  },
  {
    "name": "files-stamp",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "stamp"
    ],
    "paths": [
      "M10 15V8a2 2 0 0 1 4 0v7",
      "M5 15h14v4h-14z"
    ]
  },
  {
    "name": "files-contract",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "contract"
    ],
    "paths": [
      "M5 3h11l3 3v15H5V3z",
      "M8 9h8",
      "M8 13h8",
      "M8 17c1.5-2 3-2 4 0"
    ]
  },
  {
    "name": "files-certificate",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "certificate"
    ],
    "paths": [
      "M3 4h18v13h-18z",
      "M12 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "files-dossier",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "dossier"
    ],
    "paths": [
      "M4 5h6l2 2h8v12H4V5z",
      "M8 12h8",
      "M8 15h5"
    ]
  },
  {
    "name": "files-index-card",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "index",
      "card"
    ],
    "paths": [
      "M3 10h18",
      "M7 14h6",
      "M3 5h18v14h-18z"
    ]
  },
  {
    "name": "files-blueprint",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "blueprint"
    ],
    "paths": [
      "M8 8h8v8H8z",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "files-manifest",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "manifest"
    ],
    "paths": [
      "M5 4h14v16H5V4z",
      "M8 8h2",
      "M12 8h4",
      "M8 12h2",
      "M12 12h4",
      "M8 16h2",
      "M12 16h4"
    ]
  },
  {
    "name": "files-scroll",
    "category": "files",
    "keywords": [
      "files",
      "files",
      "scroll"
    ],
    "paths": [
      "M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
      "M9 9h6",
      "M9 13h6"
    ]
  },
  {
    "name": "analytics-line-chart",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "line",
      "chart"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "analytics-area-chart",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "area",
      "chart"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "analytics-bar-chart",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "bar",
      "chart"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "analytics-donut-chart",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "donut",
      "chart"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "analytics-radar-chart",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "radar",
      "chart"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "analytics-scatter-plot",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "scatter",
      "plot"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "analytics-heatmap",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "heatmap"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-treemap",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "treemap"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-funnel",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "funnel"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "analytics-waterfall",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "waterfall"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "analytics-gauge",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "gauge"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "analytics-sparkline",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "sparkline"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "analytics-kpi",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "kpi"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "analytics-metric",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "metric"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "analytics-cohort",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "cohort"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-retention",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "retention"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-conversion",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "conversion"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 3 6-5"
    ]
  },
  {
    "name": "analytics-attribution",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "attribution"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "analytics-ab-test",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "ab",
      "test"
    ],
    "paths": [
      "M12 4v8l4 2",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "analytics-segment",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "segment"
    ],
    "paths": [
      "M8 11h8",
      "M8 15h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "analytics-forecast",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "forecast"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "analytics-anomaly",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "anomaly"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l3-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "analytics-benchmark",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "benchmark"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-pulse",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "pulse"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M8 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-activity",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "activity"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "analytics-report",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "report"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "analytics-dashboard",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "dashboard"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "analytics-pivot",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "pivot"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "analytics-query",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "query"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "analytics-export",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "export"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "analytics-snapshot",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "snapshot"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-live-stream",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "live",
      "stream"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-latency",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "latency"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "analytics-throughput",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "throughput"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "analytics-uptime",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "uptime"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "analytics-quota",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "quota"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "analytics-threshold",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "threshold"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "analytics-scorecard",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "scorecard"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "analytics-summary",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "summary"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "analytics-insight",
    "category": "analytics",
    "keywords": [
      "analytics",
      "analytics",
      "insight"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-cloud",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "cloud"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "cloud-upload",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "upload"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "cloud-download",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "download"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "cloud-sync",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "sync"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "cloud-offline",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "offline"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "cloud-server",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "server"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "cloud-cluster",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "cluster"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-node",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "node"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-mesh",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "mesh"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "cloud-gateway",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "gateway"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "cloud-load-balancer",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "load",
      "balancer"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "cloud-cdn",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "cdn"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "cloud-edge",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "edge"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "cloud-storage",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "storage"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "cloud-bucket",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "bucket"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-snapshot",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "snapshot"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-backup",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "backup"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 3 6-5"
    ]
  },
  {
    "name": "cloud-restore",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "restore"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "cloud-region",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "region"
    ],
    "paths": [
      "M12 4v8l4 2",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "cloud-zone",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "zone"
    ],
    "paths": [
      "M8 11h8",
      "M8 15h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "cloud-dns",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "dns"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "cloud-ssl",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "ssl"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l3-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "cloud-proxy",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "proxy"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-tunnel",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "tunnel"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M8 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-serverless",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "serverless"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "cloud-lambda",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "lambda"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "cloud-queue",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "queue"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "cloud-stream",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "stream"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "cloud-registry",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "registry"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "cloud-telemetry",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "telemetry"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "cloud-alert",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "alert"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-autoscale",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "autoscale"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-failover",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "failover"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "cloud-vpc",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "vpc"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "cloud-subnet",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "subnet"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "cloud-router",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "router"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "cloud-switch",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "switch"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "cloud-rack",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "rack"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "cloud-datacenter",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "datacenter"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "cloud-satellite",
    "category": "cloud",
    "keywords": [
      "cloud",
      "cloud",
      "satellite"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-desktop",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "desktop"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "devices-laptop",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "laptop"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "devices-tablet",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "tablet"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "devices-smartphone",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "smartphone"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "devices-watch",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "watch"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "devices-tv",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "tv"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "devices-monitor",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "monitor"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-keyboard",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "keyboard"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-mouse",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "mouse"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "devices-trackpad",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "trackpad"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "devices-stylus",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "stylus"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "devices-webcam",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "webcam"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "devices-printer",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "printer"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "devices-router",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "router"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "devices-speaker",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "speaker"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-earbuds",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "earbuds"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-vr-headset",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "vr",
      "headset"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 3 6-5"
    ]
  },
  {
    "name": "devices-controller",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "controller"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "devices-usb",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "usb"
    ],
    "paths": [
      "M12 4v8l4 2",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "devices-sd-card",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "sd",
      "card"
    ],
    "paths": [
      "M8 11h8",
      "M8 15h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "devices-sim-card",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "sim",
      "card"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "devices-battery-full",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "battery",
      "full"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l3-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "devices-battery-charging",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "battery",
      "charging"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-cpu-tower",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "cpu",
      "tower"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M8 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-gpu",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "gpu"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "devices-hard-drive",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "hard",
      "drive"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "devices-ssd",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "ssd"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "devices-projector",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "projector"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "devices-scanner",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "scanner"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "devices-drone",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "drone"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "devices-smart-home",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "smart",
      "home"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-thermostat",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "thermostat"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-doorbell",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "doorbell"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "devices-lock-smart",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "lock",
      "smart"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "devices-plug",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "plug"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "devices-power-button",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "power",
      "button"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "devices-bluetooth",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "bluetooth"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "devices-wifi",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "wifi"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "devices-nfc",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "nfc"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "devices-usb-c",
    "category": "devices",
    "keywords": [
      "devices",
      "devices",
      "usb",
      "c"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-pen-tool",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "pen",
      "tool"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "design-brush",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "brush"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "design-pencil",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "pencil"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "design-marker",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "marker"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "design-eraser",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "eraser"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "design-eyedropper",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "eyedropper"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "design-palette",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "palette"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-swatch",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "swatch"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-ruler",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "ruler"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "design-compass-tool",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "compass",
      "tool"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "design-protractor",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "protractor"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "design-grid-snap",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "grid",
      "snap"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "design-artboard",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "artboard"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "design-frame",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "frame"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "design-vector-node",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "vector",
      "node"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-bezier",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "bezier"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-boolean-union",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "boolean",
      "union"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 3 6-5"
    ]
  },
  {
    "name": "design-boolean-subtract",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "boolean",
      "subtract"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "design-align-left",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "align",
      "left"
    ],
    "paths": [
      "M12 4v8l4 2",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "design-align-center",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "align",
      "center"
    ],
    "paths": [
      "M8 11h8",
      "M8 15h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "design-align-right",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "align",
      "right"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "design-distribute",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "distribute"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l3-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "design-group",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "group"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-ungroup",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "ungroup"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M8 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-mask",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "mask"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "design-blend",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "blend"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "design-opacity",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "opacity"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "design-blur",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "blur"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "design-drop-shadow",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "drop",
      "shadow"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "design-typography",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "typography"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "design-font-size",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "font",
      "size"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-kerning",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "kerning"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-leading",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "leading"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "design-serif",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "serif"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "design-monogram",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "monogram"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "design-stamp-seal",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "stamp",
      "seal"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "design-texture",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "texture"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "design-gradient",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "gradient"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "design-wireframe",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "wireframe"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "design-prototype",
    "category": "design",
    "keywords": [
      "design",
      "design",
      "prototype"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-briefcase",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "briefcase"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "business-building",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "building"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "business-headquarters",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "headquarters"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "business-boardroom",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "boardroom"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "business-presentation",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "presentation"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "business-pitch-deck",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "pitch",
      "deck"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "business-contract",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "contract"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-signature",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "signature"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-handshake",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "handshake"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "business-partnership",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "partnership"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "business-org-chart",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "org",
      "chart"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "business-team",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "team"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "business-executive",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "executive"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "business-badge",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "badge"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "business-calendar",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "calendar"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-milestone",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "milestone"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-roadmap",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "roadmap"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 3 6-5"
    ]
  },
  {
    "name": "business-strategy",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "strategy"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "business-target",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "target"
    ],
    "paths": [
      "M12 4v8l4 2",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "business-goal",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "goal"
    ],
    "paths": [
      "M8 11h8",
      "M8 15h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "business-kpi-star",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "kpi",
      "star"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "business-award",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "award"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l3-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "business-trophy",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "trophy"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-medal",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "medal"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M8 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-crown",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "crown"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 2 6-5"
    ]
  },
  {
    "name": "business-keynote",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "keynote"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "business-conference",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "conference"
    ],
    "paths": [
      "M12 4v8l6 4",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "business-id-card",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "id",
      "card"
    ],
    "paths": [
      "M8 10h8",
      "M8 14h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "business-reception",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "reception"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "business-concierge",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "concierge"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l5-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "business-merger",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "merger"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-equity",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "equity"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M7 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-ipo",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "ipo"
    ],
    "paths": [
      "M3 19h18",
      "M5 15l4-3 4 4 6-5"
    ]
  },
  {
    "name": "business-franchise",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "franchise"
    ],
    "paths": [
      "M4 19h16",
      "M6 11h3v8h-3z",
      "M11 7h3v12h-3z",
      "M16 9h3v10h-3z"
    ]
  },
  {
    "name": "business-licensing",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "licensing"
    ],
    "paths": [
      "M12 4v8l5 3",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "business-compliance",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "compliance"
    ],
    "paths": [
      "M8 12h8",
      "M8 16h5",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "business-governance",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "governance"
    ],
    "paths": [
      "M12 3v3",
      "M12 18v3",
      "M3 12h3",
      "M18 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "business-advisory",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "advisory"
    ],
    "paths": [
      "M4 12a8 8 0 0 1 16 0",
      "M12 12l4-5",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "business-consulting",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "consulting"
    ],
    "paths": [
      "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "business-atelier",
    "category": "business",
    "keywords": [
      "business",
      "business",
      "atelier"
    ],
    "paths": [
      "M13 10h5",
      "M13 14h4",
      "M3 5h18v14h-18z",
      "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-heart-pulse",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "heart",
      "pulse"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "healthcare-stethoscope",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "stethoscope"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-syringe",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "syringe"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "healthcare-pill",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "pill"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-capsule",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "capsule"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "healthcare-first-aid",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "first",
      "aid"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-hospital",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "hospital"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "healthcare-clinic",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "clinic"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-ambulance",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "ambulance"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "healthcare-dna",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "dna"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-microscope",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "microscope"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "healthcare-test-tube",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "test",
      "tube"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-petri-dish",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "petri",
      "dish"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "healthcare-thermometer",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "thermometer"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-bandage",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "bandage"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "healthcare-crutch",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "crutch"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-wheelchair",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "wheelchair"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "healthcare-tooth",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "tooth"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-eye-exam",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "eye",
      "exam"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "healthcare-ear",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "ear"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-brain",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "brain"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "healthcare-lungs",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "lungs"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-bone",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "bone"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "healthcare-blood-drop",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "blood",
      "drop"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-iv-bag",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "iv",
      "bag"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "healthcare-monitor-ecg",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "monitor",
      "ecg"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-x-ray",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "x",
      "ray"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "healthcare-clipboard-rx",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "clipboard",
      "rx"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-pharmacy",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "pharmacy"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "healthcare-mask",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "mask"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-gloves",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "gloves"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "healthcare-sanitizer",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "sanitizer"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-scale-bmi",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "scale",
      "bmi"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "healthcare-sleep",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "sleep"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "healthcare-meditation",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "meditation"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "healthcare-nutrition",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "nutrition"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-apple-health",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "apple",
      "health"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "healthcare-telehealth",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "telehealth"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "healthcare-roster",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "roster"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "healthcare-triage",
    "category": "healthcare",
    "keywords": [
      "healthcare",
      "healthcare",
      "triage"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-graduation-cap",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "graduation",
      "cap"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "education-diploma",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "diploma"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-book-stack",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "book",
      "stack"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "education-library",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "library"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-classroom",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "classroom"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "education-chalkboard",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "chalkboard"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-lectern",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "lectern"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "education-microscope",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "microscope"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-telescope",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "telescope"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "education-atom",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "atom"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-flask",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "flask"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "education-globe",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "globe"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-atlas",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "atlas"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "education-compass",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "compass"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-abacus",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "abacus"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "education-calculator",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "calculator"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-backpack",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "backpack"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "education-locker",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "locker"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-pencil-case",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "pencil",
      "case"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "education-highlighter",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "highlighter"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-bookmark",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "bookmark"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "education-flashcard",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "flashcard"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-quiz",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "quiz"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "education-exam",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "exam"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-grade-a",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "grade",
      "a"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "education-certificate",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "certificate"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-scholarship",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "scholarship"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "education-tutor",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "tutor"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-study-lamp",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "study",
      "lamp"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "education-notebook",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "notebook"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-thesis",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "thesis"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "education-research",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "research"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-seminar",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "seminar"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "education-workshop",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "workshop"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "education-course",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "course"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "education-lesson",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "lesson"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-audio-book",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "audio",
      "book"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "education-e-learning",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "e",
      "learning"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "education-campus",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "campus"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "education-bell",
    "category": "education",
    "keywords": [
      "education",
      "education",
      "bell"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-airplane",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "airplane"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "travel-boarding-pass",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "boarding",
      "pass"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-passport",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "passport"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "travel-suitcase",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "suitcase"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-carry-on",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "carry",
      "on"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "travel-hotel",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "hotel"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-keycard",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "keycard"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "travel-concierge-bell",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "concierge",
      "bell"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-bed",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "bed"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "travel-villa",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "villa"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-yacht",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "yacht"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "travel-cruise-ship",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "cruise",
      "ship"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-train",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "train"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "travel-metro",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "metro"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-car",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "car"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "travel-taxi",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "taxi"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-chauffeur",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "chauffeur"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "travel-bicycle",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "bicycle"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-scooter",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "scooter"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "travel-helicopter",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "helicopter"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-private-jet",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "private",
      "jet"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "travel-airport-lounge",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "airport",
      "lounge"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-customs",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "customs"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "travel-luggage-tag",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "luggage",
      "tag"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-map-folded",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "map",
      "folded"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "travel-compass",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "compass"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-binoculars",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "binoculars"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "travel-camera-travel",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "camera",
      "travel"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-sunglasses",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "sunglasses"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "travel-umbrella-beach",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "umbrella",
      "beach"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-palm-tree",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "palm",
      "tree"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "travel-mountain",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "mountain"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-tent",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "tent"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "travel-campfire",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "campfire"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "travel-hiking-boot",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "hiking",
      "boot"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "travel-cable-car",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "cable",
      "car"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-ferry",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "ferry"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "travel-bridge",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "bridge"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "travel-monument",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "monument"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "travel-postmark",
    "category": "travel",
    "keywords": [
      "travel",
      "travel",
      "postmark"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-sun",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "sun"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "weather-sunrise",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "sunrise"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-sunset",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "sunset"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "weather-moon",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "moon"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-crescent",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "crescent"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "weather-cloud",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "cloud"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-partly-cloudy",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "partly",
      "cloudy"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "weather-overcast",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "overcast"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-rain",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "rain"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "weather-heavy-rain",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "heavy",
      "rain"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-drizzle",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "drizzle"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "weather-thunderstorm",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "thunderstorm"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-lightning",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "lightning"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "weather-snow",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "snow"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-snowflake",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "snowflake"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "weather-sleet",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "sleet"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-hail",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "hail"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "weather-wind",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "wind"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-breeze",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "breeze"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "weather-tornado",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "tornado"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-hurricane",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "hurricane"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "weather-fog",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "fog"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-mist",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "mist"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "weather-haze",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "haze"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-rainbow",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "rainbow"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "weather-thermometer-hot",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "thermometer",
      "hot"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-thermometer-cold",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "thermometer",
      "cold"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "weather-humidity",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "humidity"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-dew-point",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "dew",
      "point"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "weather-barometer",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "barometer"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-uv-index",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "uv",
      "index"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "weather-air-quality",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "air",
      "quality"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-pollen",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "pollen"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "weather-solar-flare",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "solar",
      "flare"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "weather-aurora",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "aurora"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "weather-eclipse",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "eclipse"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-starry-night",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "starry",
      "night"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "weather-frost",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "frost"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "weather-heatwave",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "heatwave"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "weather-umbrella",
    "category": "weather",
    "keywords": [
      "weather",
      "weather",
      "umbrella"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-leaf",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "leaf"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "nature-oak-leaf",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "oak",
      "leaf"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-maple-leaf",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "maple",
      "leaf"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "nature-tree",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "tree"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-pine",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "pine"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "nature-forest",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "forest"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-seedling",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "seedling"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "nature-sprout",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "sprout"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-flower",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "flower"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "nature-rose",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "rose"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-lotus",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "lotus"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "nature-cactus",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "cactus"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-fern",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "fern"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "nature-bamboo",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "bamboo"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-feather",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "feather"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "nature-bird",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "bird"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-butterfly",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "butterfly"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "nature-bee",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "bee"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-fish",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "fish"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "nature-whale",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "whale"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-paw",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "paw"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "nature-deer",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "deer"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-owl",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "owl"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "nature-fox",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "fox"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-river",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "river"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "nature-waterfall",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "waterfall"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-wave",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "wave"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "nature-mountain-peak",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "mountain",
      "peak"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-volcano",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "volcano"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "nature-island",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "island"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-crystal",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "crystal"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "nature-stone",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "stone"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-shell",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "shell"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "nature-coral",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "coral"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "nature-acorn",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "acorn"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "nature-pinecone",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "pinecone"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-mushroom",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "mushroom"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "nature-clover",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "clover"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "nature-vine",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "vine"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "nature-horizon",
    "category": "nature",
    "keywords": [
      "nature",
      "nature",
      "horizon"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-coffee",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "coffee"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "food-espresso",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "espresso"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-tea",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "tea"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "food-wine-glass",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "wine",
      "glass"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-champagne",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "champagne"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "food-cocktail",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cocktail"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-beer",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "beer"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "food-bottle",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "bottle"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-water-glass",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "water",
      "glass"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "food-croissant",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "croissant"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-bread",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "bread"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "food-baguette",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "baguette"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-cake",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cake"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "food-pie",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "pie"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-cookie",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cookie"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "food-chocolate",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "chocolate"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-ice-cream",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "ice",
      "cream"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "food-apple",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "apple"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-lemon",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "lemon"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "food-cherry",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cherry"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-grape",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "grape"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "food-avocado",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "avocado"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-olive",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "olive"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "food-mushroom",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "mushroom"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-carrot",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "carrot"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "food-chili",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "chili"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-cheese",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cheese"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "food-egg",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "egg"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-steak",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "steak"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "food-fish-dish",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "fish",
      "dish"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-sushi",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "sushi"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "food-ramen",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "ramen"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-pasta",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "pasta"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "food-pizza",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "pizza"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "food-burger",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "burger"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "food-salad",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "salad"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-plate",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "plate"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "food-cutlery",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cutlery"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "food-chef-hat",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "chef",
      "hat"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "food-cloche",
    "category": "food",
    "keywords": [
      "food",
      "food",
      "cloche"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-trophy",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "trophy"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "sports-medal",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "medal"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-podium",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "podium"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "sports-stopwatch",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "stopwatch"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-whistle",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "whistle"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "sports-soccer",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "soccer"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-basketball",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "basketball"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "sports-tennis",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "tennis"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-golf",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "golf"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "sports-baseball",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "baseball"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-football",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "football"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "sports-volleyball",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "volleyball"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-rugby",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "rugby"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "sports-cricket",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "cricket"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-hockey",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "hockey"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "sports-boxing-glove",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "boxing",
      "glove"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-dumbbell",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "dumbbell"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "sports-kettlebell",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "kettlebell"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-barbell",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "barbell"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "sports-running",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "running"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-cycling",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "cycling"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "sports-swimming",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "swimming"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-rowing",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "rowing"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "sports-skiing",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "skiing"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-snowboard",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "snowboard"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "sports-surfing",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "surfing"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-climbing",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "climbing"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "sports-archery",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "archery"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-fencing",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "fencing"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "sports-equestrian",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "equestrian"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-formula-car",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "formula",
      "car"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "sports-helmet",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "helmet"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-stadium",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "stadium"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "sports-scoreboard",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "scoreboard"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "sports-target",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "target"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "sports-yoga",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "yoga"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-pilates",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "pilates"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "sports-jump-rope",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "jump",
      "rope"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "sports-heart-rate",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "heart",
      "rate"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "sports-finish-line",
    "category": "sports",
    "keywords": [
      "sports",
      "sports",
      "finish",
      "line"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-gamepad",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "gamepad"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "gaming-joystick",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "joystick"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-d-pad",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "d",
      "pad"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "gaming-arcade",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "arcade"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-vr-goggles",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "vr",
      "goggles"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "gaming-dice-d6",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "dice",
      "d6"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-dice-d20",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "dice",
      "d20"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "gaming-chess-king",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "chess",
      "king"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-chess-queen",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "chess",
      "queen"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "gaming-chess-knight",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "chess",
      "knight"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-playing-card",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "playing",
      "card"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "gaming-spade",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "spade"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-club",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "club"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "gaming-diamond",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "diamond"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-sword",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "sword"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "gaming-shield-crest",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "shield",
      "crest"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-bow-arrow",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "bow",
      "arrow"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "gaming-wand",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "wand"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-potion",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "potion"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "gaming-scroll",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "scroll"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-treasure-chest",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "treasure",
      "chest"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "gaming-key-dungeon",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "key",
      "dungeon"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-crown-pixel",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "crown",
      "pixel"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "gaming-gem",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "gem"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-coin-token",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "coin",
      "token"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "gaming-heart-life",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "heart",
      "life"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-mana",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "mana"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "gaming-skull",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "skull"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-ghost",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "ghost"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "gaming-alien",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "alien"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-rocket",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "rocket"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "gaming-portal-gate",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "portal",
      "gate"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-trophy-achievement",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "trophy",
      "achievement"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "gaming-leaderboard",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "leaderboard"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "gaming-headset-mic",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "headset",
      "mic"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "gaming-keyboard-rgb",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "keyboard",
      "rgb"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-mouse-pro",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "mouse",
      "pro"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "gaming-save-disk",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "save",
      "disk"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "gaming-checkpoint",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "checkpoint"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "gaming-boss-door",
    "category": "gaming",
    "keywords": [
      "gaming",
      "gaming",
      "boss",
      "door"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-column",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "column"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "architecture-arch",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "arch"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-dome",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "dome"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "architecture-facade",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "facade"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-staircase",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "staircase"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "architecture-spiral-stair",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "spiral",
      "stair"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-balcony",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "balcony"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "architecture-terrace",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "terrace"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-courtyard",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "courtyard"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "architecture-atrium",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "atrium"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-pavilion",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "pavilion"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "architecture-villa",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "villa"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-penthouse",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "penthouse"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "architecture-skyscraper",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "skyscraper"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-museum",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "museum"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "architecture-gallery",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "gallery"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-monolith",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "monolith"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "architecture-bridge",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "bridge"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-tower",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "tower"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "architecture-lighthouse",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "lighthouse"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-floorplan",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "floorplan"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "architecture-elevation",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "elevation"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-section",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "section"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "architecture-blueprint",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "blueprint"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-plinth",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "plinth"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "architecture-pedestal",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "pedestal"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-window-arched",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "window",
      "arched"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "architecture-skylight",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "skylight"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-doorway",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "doorway"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "architecture-gate",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "gate"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-pillar",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "pillar"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "architecture-vault-ceiling",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "vault",
      "ceiling"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-cantilever",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "cantilever"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "architecture-grid-modular",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "grid",
      "modular"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "architecture-courtyard-pool",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "courtyard",
      "pool"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "architecture-hearth",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "hearth"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-pergola",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "pergola"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "architecture-colonnade",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "colonnade"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "architecture-rotunda",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "rotunda"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "architecture-obelisk",
    "category": "architecture",
    "keywords": [
      "architecture",
      "architecture",
      "obelisk"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "luxury-diamond",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "diamond"
    ],
    "paths": [
      "M6 4h12l4 5-10 11L2 9l4-5z",
      "M2 9h20",
      "M12 20L8.5 9 10 4",
      "M12 20l3.5-11L14 4"
    ]
  },
  {
    "name": "luxury-crown",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "crown"
    ],
    "paths": [
      "M3 18h18l-1.5-9-4.5 4-3-6-3 6-4.5-4L3 18z",
      "M5 20h14"
    ]
  },
  {
    "name": "luxury-tiara",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "tiara"
    ],
    "paths": [
      "M4 17c4-2 12-2 16 0",
      "M6 16l2-5 4 3 4-3 2 5",
      "M11 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "luxury-signet-ring",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "signet",
      "ring"
    ],
    "paths": [
      "M9 8h6l1 3H8l1-3z",
      "M6 14a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "luxury-watch-mechanical",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "watch",
      "mechanical"
    ],
    "paths": [
      "M12 9v3l2 1.5",
      "M8 2h8v4h-8z",
      "M8 18h8v4h-8z",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "luxury-tourbillon",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "tourbillon"
    ],
    "paths": [
      "M12 4v5",
      "M12 15v5",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "luxury-cufflinks",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "cufflinks"
    ],
    "paths": [
      "M10 10l4 4",
      "M4 6h6v6h-6z",
      "M14 12h6v6h-6z"
    ]
  },
  {
    "name": "luxury-fountain-pen",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "fountain",
      "pen"
    ],
    "paths": [
      "M14 4l6 6-9 9-7 1 1-7 9-9z",
      "M11 7l6 6",
      "M9 14a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "luxury-wax-seal",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "wax",
      "seal"
    ],
    "paths": [
      "M9 15.5V21l3-1.5 3 1.5v-5.5",
      "M6 10a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "luxury-monogram-crest",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "monogram",
      "crest"
    ],
    "paths": [
      "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z",
      "M9.5 14V9h5",
      "M9.5 11.5h3.5"
    ]
  },
  {
    "name": "luxury-perfume-flacon",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "perfume",
      "flacon"
    ],
    "paths": [
      "M10 9V6h4v3",
      "M6 9h12v11h-12z",
      "M9 3h6v3h-6z"
    ]
  },
  {
    "name": "luxury-champagne-flute",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "champagne",
      "flute"
    ],
    "paths": [
      "M9 3h6l-1 8a2 2 0 0 1-4 0L9 3z",
      "M12 13v7",
      "M8 20h8"
    ]
  },
  {
    "name": "luxury-caviar-tin",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "caviar",
      "tin"
    ],
    "paths": [
      "M4 9v6c0 1.7 3.6 3 8 3s8-1.3 8-3V9"
    ]
  },
  {
    "name": "luxury-pearl-necklace",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "pearl",
      "necklace"
    ],
    "paths": [
      "M5 7c0 6 3 11 7 11s7-5 7-11",
      "M10.5 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0",
      "M7 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      "M15 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "luxury-brooch",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "brooch"
    ],
    "paths": [
      "M12 4v3",
      "M12 17v3",
      "M4 12h3",
      "M17 12h3",
      "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
    ]
  },
  {
    "name": "luxury-silk-scarf",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "silk",
      "scarf"
    ],
    "paths": [
      "M6 4h12l-2 8 2 8-6-2-6 2 2-8-2-8z"
    ]
  },
  {
    "name": "luxury-leather-trunk",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "leather",
      "trunk"
    ],
    "paths": [
      "M7 6v12",
      "M17 6v12",
      "M10 6V4h4v2",
      "M3 6h18v12h-18z"
    ]
  },
  {
    "name": "luxury-hatbox",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "hatbox"
    ],
    "paths": [
      "M5 8v8c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V8"
    ]
  },
  {
    "name": "luxury-vip-card",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "vip",
      "card"
    ],
    "paths": [
      "M6 10h4",
      "M6 15h8",
      "M2 5h20v14h-20z",
      "M15 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "luxury-velvet-rope",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "velvet",
      "rope"
    ],
    "paths": [
      "M5 6v14",
      "M19 6v14",
      "M5 9c3.5 4 10.5 4 14 0"
    ]
  },
  {
    "name": "luxury-valet-key",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "valet",
      "key"
    ],
    "paths": [
      "M11 10.5l8 8",
      "M16 15.5l2-2",
      "M4.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "luxury-concierge-bell",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "concierge",
      "bell"
    ],
    "paths": [
      "M4 16h16",
      "M6 16a6 6 0 0 1 12 0",
      "M12 7v3",
      "M10 7h4"
    ]
  },
  {
    "name": "luxury-chandelier",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "chandelier"
    ],
    "paths": [
      "M12 3v5",
      "M5 13a7 7 0 0 0 14 0",
      "M5 10v3",
      "M12 8v5",
      "M19 10v3"
    ]
  },
  {
    "name": "luxury-marble-bust",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "marble",
      "bust"
    ],
    "paths": [
      "M8 15c0-2 1.8-3 4-3s4 1 4 3l1 5H7l1-5z",
      "M9 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "luxury-velvet-cushion",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "velvet",
      "cushion"
    ],
    "paths": [
      "M4 6h16v12h-16z",
      "M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "luxury-gold-ingot",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "gold",
      "ingot"
    ],
    "paths": [
      "M5 17l2-6h10l2 6H5z",
      "M8 11l2-5h4l2 5"
    ]
  },
  {
    "name": "luxury-compass-rose",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "compass",
      "rose"
    ],
    "paths": [
      "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z"
    ]
  },
  {
    "name": "luxury-hour-glass",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "hour",
      "glass"
    ],
    "paths": [
      "M6 4h12",
      "M6 20h12",
      "M7 4c0 5 5 5 5 8s-5 3-5 8",
      "M17 4c0 5-5 5-5 8s5 3 5 8"
    ]
  },
  {
    "name": "luxury-opera-glasses",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "opera",
      "glasses"
    ],
    "paths": [
      "M5 12l2-6h2",
      "M19 12l-2-6h-2",
      "M3.5 15a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",
      "M13.5 15a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"
    ]
  },
  {
    "name": "luxury-pocket-watch",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "pocket",
      "watch"
    ],
    "paths": [
      "M12 3v3",
      "M10 3h4",
      "M12 10v3l2 1.5",
      "M5 13a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "luxury-crystal-decanter",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "crystal",
      "decanter"
    ],
    "paths": [
      "M10 3h4l-1 5 4 5v7H7v-7l4-5-1-5z"
    ]
  },
  {
    "name": "luxury-cigar-cutter",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "cigar",
      "cutter"
    ],
    "paths": [
      "M9.5 10h5",
      "M9.5 14h5",
      "M4 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M14 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "luxury-key-ornate",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "key",
      "ornate"
    ],
    "paths": [
      "M13 11l-8 8",
      "M7 17l2 2",
      "M9 15l2 2",
      "M12 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
    ]
  },
  {
    "name": "luxury-mirror-frame",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "mirror",
      "frame"
    ],
    "paths": [
      "M4 12h16"
    ]
  },
  {
    "name": "luxury-pedestal-display",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "pedestal",
      "display"
    ],
    "paths": [
      "M7 20h10",
      "M9 20v-7h6v7",
      "M12 4l3 4-3 3-3-3 3-4z"
    ]
  },
  {
    "name": "luxury-atelier-tag",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "atelier",
      "tag"
    ],
    "paths": [
      "M4 11V4h7l9 9-7 7-9-9z",
      "M7 8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"
    ]
  },
  {
    "name": "luxury-edition-stamp",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "edition",
      "stamp"
    ],
    "paths": [
      "M10 14V8a2 2 0 0 1 4 0v6",
      "M6 14h12v5h-12z"
    ]
  },
  {
    "name": "luxury-archive-box",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "archive",
      "box"
    ],
    "paths": [
      "M5 8v11h14V8",
      "M10 12h4",
      "M3 4h18v4h-18z"
    ]
  },
  {
    "name": "luxury-velvet-case",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "velvet",
      "case"
    ],
    "paths": [
      "M3 13h18",
      "M10 13h4",
      "M3 8h18v11h-18z"
    ]
  },
  {
    "name": "luxury-laurel-wreath",
    "category": "luxury",
    "keywords": [
      "luxury",
      "luxury",
      "laurel",
      "wreath"
    ],
    "paths": [
      "M6 17c-2-3-2-8 1-11",
      "M18 17c2-3 2-8-1-11",
      "M8 20h8"
    ]
  },
  {
    "name": "accessibility-universal",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "universal"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "accessibility-wheelchair",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "wheelchair"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-braille",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "braille"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "accessibility-captions",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "captions"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-audio-description",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "audio",
      "description"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "accessibility-sign-language",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "sign",
      "language"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-hearing-aid",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "hearing",
      "aid"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "accessibility-eye-contrast",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "eye",
      "contrast"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-font-scale",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "font",
      "scale"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "accessibility-line-height",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "line",
      "height"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-focus-ring",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "focus",
      "ring"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "accessibility-keyboard-nav",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "keyboard",
      "nav"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-tab-order",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "tab",
      "order"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "accessibility-screen-reader",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "screen",
      "reader"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-voice-control",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "voice",
      "control"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "accessibility-reduced-motion",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "reduced",
      "motion"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-high-contrast",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "high",
      "contrast"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"
    ]
  },
  {
    "name": "accessibility-color-blind",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "color",
      "blind"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-dyslexia-font",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "dyslexia",
      "font"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "accessibility-reading-guide",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "reading",
      "guide"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-magnifier",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "magnifier"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "accessibility-zoom-in",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "zoom",
      "in"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-zoom-out",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "zoom",
      "out"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "accessibility-touch-target",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "touch",
      "target"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-one-handed",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "one",
      "handed"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"
    ]
  },
  {
    "name": "accessibility-switch-control",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "switch",
      "control"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-eye-tracking",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "eye",
      "tracking"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "accessibility-head-tracking",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "head",
      "tracking"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-dwell-click",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "dwell",
      "click"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "accessibility-haptic-feedback",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "haptic",
      "feedback"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-sound-cue",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "sound",
      "cue"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "accessibility-visual-alert",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "visual",
      "alert"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-pause-animation",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "pause",
      "animation"
    ],
    "paths": [
      "M12 8v8",
      "M8 12h8",
      "M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"
    ]
  },
  {
    "name": "accessibility-skip-link",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "skip",
      "link"
    ],
    "paths": [
      "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z",
      "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  },
  {
    "name": "accessibility-landmark",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "landmark"
    ],
    "paths": [
      "M8 12h8",
      "M12 8v8",
      "M4 4h16v16h-16z"
    ]
  },
  {
    "name": "accessibility-heading-tree",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "heading",
      "tree"
    ],
    "paths": [
      "M12 4l8 8-8 8-8-8 8-8z",
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-alt-text",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "alt",
      "text"
    ],
    "paths": [
      "M4 17l5-5 4 4 7-7",
      "M17.5 7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"
    ]
  },
  {
    "name": "accessibility-aria-label",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "aria",
      "label"
    ],
    "paths": [
      "M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    ]
  },
  {
    "name": "accessibility-wcag-badge",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "wcag",
      "badge"
    ],
    "paths": [
      "M5 19h14",
      "M7 19V9l5-4 5 4v10"
    ]
  },
  {
    "name": "accessibility-audit-pass",
    "category": "accessibility",
    "keywords": [
      "accessibility",
      "accessibility",
      "audit",
      "pass"
    ],
    "paths": [
      "M11.5 11.5l2 1",
      "M6 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
      "M13 14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
    ]
  }
];
