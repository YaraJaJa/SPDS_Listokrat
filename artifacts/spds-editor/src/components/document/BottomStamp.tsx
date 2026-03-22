import {
  STAMP_FIRST,
  STAMP_SUBSEQUENT,
  STAMP_COLS,
  STAMP_LEFT_TOTAL,
  STROKE_WIDTH,
  STROKE_WIDTH_THICK,
} from "./constants";

interface BottomStampProps {
  isFirstPage: boolean;
}

function StampLine({ x1, y1, x2, y2, thick = false }: {
  x1: number; y1: number; x2: number; y2: number; thick?: boolean;
}) {
  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="black"
      strokeWidth={thick ? STROKE_WIDTH_THICK : STROKE_WIDTH}
    />
  );
}

function StampText({ x, y, children, size = 2.5 }: {
  x: number; y: number; children: string; size?: number;
}) {
  return (
    <text
      x={x} y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={size}
      fontFamily="'PT Serif', serif"
    >
      {children}
    </text>
  );
}

function FirstPageStamp() {
  const w = STAMP_FIRST.width;
  const h = STAMP_FIRST.height;
  const c = STAMP_COLS;
  const leftTotal = STAMP_LEFT_TOTAL;

  const colWidths = [c.izm, c.kolUch, c.list, c.nDok, c.podp, c.data];
  const colX: number[] = [0];
  for (const cw of colWidths) {
    colX.push(colX[colX.length - 1] + cw);
  }

  const rowH = 5;
  const authorRows = 5;
  const authorSectionH = authorRows * rowH;
  const topSectionH = h - authorSectionH;

  const rightColWidths = [70, 15, 10, 15];
  const rightX: number[] = [leftTotal];
  for (const rw of rightColWidths) {
    rightX.push(rightX[rightX.length - 1] + rw);
  }

  const midY = topSectionH + (h - topSectionH) / 2;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={`${w}mm`}
      height={`${h}mm`}
      style={{ display: "block" }}
    >
      <rect x={0} y={0} width={w} height={h} fill="none" stroke="black" strokeWidth={STROKE_WIDTH_THICK} />

      {colX.slice(1, -1).map((x, i) => (
        <StampLine key={`lc-${i}`} x1={x} y1={topSectionH} x2={x} y2={h} />
      ))}

      {Array.from({ length: authorRows }).map((_, i) => {
        const y = topSectionH + (i + 1) * rowH;
        return <StampLine key={`ar-${i}`} x1={0} y1={y} x2={y < h ? leftTotal : w} y2={y} />;
      })}

      <StampLine x1={leftTotal} y1={0} x2={leftTotal} y2={h} />
      <StampLine x1={0} y1={topSectionH} x2={w} y2={topSectionH} thick />

      {rightX.slice(1, -1).map((x, i) => (
        <StampLine key={`rc-${i}`} x1={x} y1={0} x2={x} y2={topSectionH} />
      ))}

      <StampLine x1={leftTotal} y1={topSectionH / 2} x2={rightX[1]} y2={topSectionH / 2} />
      <StampLine x1={rightX[1]} y1={topSectionH / 3} x2={w} y2={topSectionH / 3} />
      <StampLine x1={rightX[1]} y1={(topSectionH / 3) * 2} x2={w} y2={(topSectionH / 3) * 2} />

      <StampText x={(rightX[1] + rightX[2]) / 2} y={topSectionH / 6} size={2.2}>Стадия</StampText>
      <StampText x={(rightX[2] + rightX[3]) / 2} y={topSectionH / 6} size={2.2}>Лист</StampText>
      <StampText x={(rightX[3] + w) / 2} y={topSectionH / 6} size={2.2}>Листов</StampText>

      <StampText x={(colX[0] + colX[1]) / 2} y={h - 1.5} size={2}>Изм.</StampText>
      <StampText x={(colX[1] + colX[2]) / 2} y={h - 1.5} size={2}>Кол.уч</StampText>
      <StampText x={(colX[2] + colX[3]) / 2} y={h - 1.5} size={2}>Лист</StampText>
      <StampText x={(colX[3] + colX[4]) / 2} y={h - 1.5} size={2}>№докум.</StampText>
      <StampText x={(colX[4] + colX[5]) / 2} y={h - 1.5} size={2}>Подп.</StampText>
      <StampText x={(colX[5] + colX[6]) / 2} y={h - 1.5} size={2}>Дата</StampText>

      {["Разраб.", "Пров.", "", "Н. контр.", "Утв."].map((label, i) => {
        if (!label) return null;
        const y = topSectionH + i * rowH + rowH / 2;
        return <StampText key={`role-${i}`} x={colX[0] + c.izm / 2} y={y} size={2}>{label}</StampText>;
      })}

      <StampText x={(leftTotal + rightX[1]) / 2} y={topSectionH / 4} size={2.2}>Обозначение</StampText>
      <StampText x={(leftTotal + rightX[1]) / 2} y={topSectionH * 3 / 4} size={2.2}>Наименование</StampText>

      <StampText x={(rightX[1] + w) / 2} y={topSectionH / 2 + topSectionH / 6} size={2}>Организация</StampText>
    </svg>
  );
}

function SubsequentPageStamp() {
  const w = STAMP_SUBSEQUENT.width;
  const h = STAMP_SUBSEQUENT.height;
  const c = STAMP_COLS;
  const leftTotal = STAMP_LEFT_TOTAL;

  const colWidths = [c.izm, c.kolUch, c.list, c.nDok, c.podp, c.data];
  const colX: number[] = [0];
  for (const cw of colWidths) {
    colX.push(colX[colX.length - 1] + cw);
  }

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={`${w}mm`}
      height={`${h}mm`}
      style={{ display: "block" }}
    >
      <rect x={0} y={0} width={w} height={h} fill="none" stroke="black" strokeWidth={STROKE_WIDTH_THICK} />

      {colX.slice(1, -1).map((x, i) => (
        <StampLine key={`vc-${i}`} x1={x} y1={0} x2={x} y2={h} />
      ))}

      <StampLine x1={leftTotal} y1={0} x2={leftTotal} y2={h} />
      <StampLine x1={0} y1={h / 2} x2={leftTotal} y2={h / 2} />
      <StampLine x1={w - 10} y1={0} x2={w - 10} y2={h} />

      <StampText x={(colX[0] + colX[1]) / 2} y={h * 3 / 4} size={2}>Изм.</StampText>
      <StampText x={(colX[1] + colX[2]) / 2} y={h * 3 / 4} size={2}>Кол.уч</StampText>
      <StampText x={(colX[2] + colX[3]) / 2} y={h * 3 / 4} size={2}>Лист</StampText>
      <StampText x={(colX[3] + colX[4]) / 2} y={h * 3 / 4} size={2}>№докум.</StampText>
      <StampText x={(colX[4] + colX[5]) / 2} y={h * 3 / 4} size={2}>Подп.</StampText>
      <StampText x={(colX[5] + colX[6]) / 2} y={h * 3 / 4} size={2}>Дата</StampText>

      <StampText x={w - 5} y={h * 3 / 4} size={2}>Лист</StampText>
    </svg>
  );
}

export default function BottomStamp({ isFirstPage }: BottomStampProps) {
  return isFirstPage ? <FirstPageStamp /> : <SubsequentPageStamp />;
}
