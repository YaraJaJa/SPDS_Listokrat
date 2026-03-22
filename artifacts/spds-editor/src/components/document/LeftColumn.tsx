import {
  LEFT_COLUMN,
  STROKE_WIDTH,
  STROKE_WIDTH_THICK,
} from "./constants";

interface LeftColumnProps {
  height: number;
}

export default function LeftColumn({ height }: LeftColumnProps) {
  const w = LEFT_COLUMN.width;
  const h = height;
  const cellH = LEFT_COLUMN.cellHeight;
  const cellCount = LEFT_COLUMN.cellCount;

  const labelFontSize = 2.2;

  const labels = [
    "Инв. № подл.",
    "Подп. и дата",
    "Взам. инв. №",
    "Подп. и дата",
    "Изм. инв. №",
  ];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={`${w}mm`}
      height={`${h}mm`}
      style={{ display: "block" }}
    >
      <line
        x1={w}
        y1={0}
        x2={w}
        y2={h}
        stroke="black"
        strokeWidth={STROKE_WIDTH_THICK}
      />

      {Array.from({ length: cellCount }).map((_, i) => {
        const y = h - i * cellH;
        return (
          <line
            key={`cell-${i}`}
            x1={0}
            y1={y}
            x2={w}
            y2={y}
            stroke="black"
            strokeWidth={STROKE_WIDTH}
          />
        );
      })}

      <line
        x1={0}
        y1={h - cellCount * cellH}
        x2={w}
        y2={h - cellCount * cellH}
        stroke="black"
        strokeWidth={STROKE_WIDTH}
      />

      {labels.map((label, i) => {
        const cellBottom = h - i * cellH;
        const cellCenter = cellBottom - cellH / 2;
        return (
          <text
            key={`label-${i}`}
            x={w / 2}
            y={cellCenter}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={labelFontSize}
            fontFamily="'PT Serif', serif"
            transform={`rotate(-90, ${w / 2}, ${cellCenter})`}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}
