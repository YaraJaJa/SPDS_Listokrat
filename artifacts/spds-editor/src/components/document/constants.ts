export const PAGE = {
  width: 210,
  height: 297,
} as const;

export const FRAME = {
  left: 20,
  right: 5,
  top: 5,
  bottom: 5,
} as const;

export const CONTENT_AREA = {
  x: FRAME.left,
  y: FRAME.top,
  width: PAGE.width - FRAME.left - FRAME.right,
  height: PAGE.height - FRAME.top - FRAME.bottom,
} as const;

export const LEFT_COLUMN = {
  width: 8,
  cellCount: 5,
  cellHeight: 25,
} as const;

export const STAMP_FIRST = {
  width: CONTENT_AREA.width,
  height: 55,
} as const;

export const STAMP_SUBSEQUENT = {
  width: CONTENT_AREA.width,
  height: 15,
} as const;

export const STAMP_COLS = {
  izm: 7,
  kolUch: 10,
  list: 23,
  nDok: 15,
  podp: 10,
  data: 10,
} as const;

export const STAMP_LEFT_TOTAL =
  STAMP_COLS.izm +
  STAMP_COLS.kolUch +
  STAMP_COLS.list +
  STAMP_COLS.nDok +
  STAMP_COLS.podp +
  STAMP_COLS.data;

export const TEXT_AREA = {
  x: FRAME.left + LEFT_COLUMN.width,
  y: FRAME.top,
  get firstPageWidth() {
    return CONTENT_AREA.width - LEFT_COLUMN.width;
  },
  get firstPageHeight() {
    return CONTENT_AREA.height - STAMP_FIRST.height;
  },
  get subsequentPageWidth() {
    return CONTENT_AREA.width - LEFT_COLUMN.width;
  },
  get subsequentPageHeight() {
    return CONTENT_AREA.height - STAMP_SUBSEQUENT.height;
  },
} as const;

export const STROKE_WIDTH = 0.3;
export const STROKE_WIDTH_THICK = 0.6;
