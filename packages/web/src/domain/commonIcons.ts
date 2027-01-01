import type { IconShape } from "./IconShape.js";

/** Icons of commands that editors of any kind have. */
export const COMMON_ICONS = {
  undo: [{ path: "M4 8h9a4 4 0 0 1 0 8H8M7 5 4 8l3 3" }],
  redo: [{ path: "M16 8H7a4 4 0 0 0 0 8h5M13 5l3 3-3 3" }],
  open: [{ path: "M3 16V5h5l2 2h7v9z" }],
  cut: [{ path: "M5 14a2 2 0 1 0 .1 0M15 14a2 2 0 1 0 .1 0M6.500 14.500 14 3M13.500 14.500 6 3" }],
  copy: [{ path: "M7 7h10v10H7zM13 7V3H3v10h4" }],
  clear: [
    { path: "M5.800 8.200l6 6L10 16H7.800l-4.400-4.400a1.300 1.300 0 0 1 0-1.900z", tone: "tint" },
    {
      path: "M10 16l6.600-6.600a1.300 1.300 0 0 0 0-1.900l-4-4a1.300 1.300 0 0 0-1.900 0L3.400 9.700a1.300 1.300 0 0 0 0 1.900L7.800 16zM5.800 8.200l6 6",
    },
  ],
  background: [
    {
      path: "M9 3l6.500 6.500-5 5a1 1 0 0 1-1.400 0L4 9.400a1 1 0 0 1 0-1.400zM4 9h11M17 12.500c1.300 1.800 1.300 3 0 3s-1.300-1.200 0-3z",
    },
  ],
  alignLeft: [{ path: "M3 5h14M3 10h8M3 15h11" }],
  alignCenter: [{ path: "M3 5h14M6 10h8M4.500 15h11" }],
  alignRight: [{ path: "M3 5h14M9 10h8M6 15h11" }],
  alignTop: [{ path: "M3 4h14M5.500 8h9" }],
  alignMiddle: [{ path: "M3 8h14M5.500 12h9" }],
  alignBottom: [{ path: "M5.500 12h9M3 16h14" }],
  save: [{ path: "M10 3v9M6.500 8.500 10 12l3.500-3.500M3.500 13v4h13v-4" }],
  search: [{ path: "M8.500 3a5.500 5.500 0 1 0 .01 0M12.500 12.500 17 17" }],
  close: [{ path: "M5 5l10 10M15 5 5 15" }],
  chevronUp: [{ path: "M6 12l4-4 4 4" }],
  chevronDown: [{ path: "M6 8l4 4 4-4" }],
  plus: [{ path: "M10 4v12M4 10h12" }],
  more: [{ path: "M4.500 10h.01M10 10h.01M15.500 10h.01", tone: "accent" }],
  list: [{ path: "M4 6h12M4 10h12M4 14h12" }],
  rename: [{ path: "M4 16l1-4 8.500-8.500 3 3L8 15z" }],
  left: [{ path: "M12 4l-6 6 6 6" }],
  right: [{ path: "M8 4l6 6-6 6" }],
  trash: [{ path: "M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11" }],
} as const satisfies Readonly<Record<string, readonly IconShape[]>>;
