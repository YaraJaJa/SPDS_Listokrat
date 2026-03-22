import {
  PAGE,
  FRAME,
  CONTENT_AREA,
  LEFT_COLUMN,
  STAMP_FIRST,
  STAMP_SUBSEQUENT,
  STROKE_WIDTH_THICK,
} from "./constants";
import BottomStamp from "./BottomStamp";
import LeftColumn from "./LeftColumn";

interface PageRendererProps {
  isFirstPage?: boolean;
  pageNumber?: number;
  scale?: number;
}

export default function PageRenderer({
  isFirstPage = true,
  scale = 1,
}: PageRendererProps) {
  const stampHeight = isFirstPage ? STAMP_FIRST.height : STAMP_SUBSEQUENT.height;
  const leftColHeight = CONTENT_AREA.height - stampHeight;

  return (
    <div
      style={{
        width: `${PAGE.width}mm`,
        height: `${PAGE.height}mm`,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        position: "relative",
        backgroundColor: "white",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        flexShrink: 0,
      }}
    >
      <svg
        viewBox={`0 0 ${PAGE.width} ${PAGE.height}`}
        width={`${PAGE.width}mm`}
        height={`${PAGE.height}mm`}
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <rect
          x={FRAME.left}
          y={FRAME.top}
          width={CONTENT_AREA.width}
          height={CONTENT_AREA.height}
          fill="none"
          stroke="black"
          strokeWidth={STROKE_WIDTH_THICK}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: `${FRAME.left}mm`,
          top: `${FRAME.top}mm`,
          width: `${LEFT_COLUMN.width}mm`,
          height: `${leftColHeight}mm`,
        }}
      >
        <LeftColumn height={leftColHeight} />
      </div>

      <div
        style={{
          position: "absolute",
          left: `${FRAME.left}mm`,
          bottom: `${FRAME.bottom}mm`,
          width: `${CONTENT_AREA.width}mm`,
          height: `${stampHeight}mm`,
        }}
      >
        <BottomStamp isFirstPage={isFirstPage} />
      </div>
    </div>
  );
}
