import { useRef, useEffect, useState, useCallback } from "react";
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
}

export default function PageRenderer({
  isFirstPage = true,
}: PageRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);

  const calculateScale = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const parent = container.parentElement;
    if (!parent) return;

    const parentW = parent.clientWidth;
    const parentH = parent.clientHeight;
    const pageWidthPx = (PAGE.width / 25.4) * 96;
    const pageHeightPx = (PAGE.height / 25.4) * 96;
    const padding = 40;
    const scaleX = (parentW - padding * 2) / pageWidthPx;
    const scaleY = (parentH - padding * 2) / pageHeightPx;
    setScale(Math.max(Math.min(scaleX, scaleY, 1.2), 0.1));
  }, []);

  useEffect(() => {
    calculateScale();
    const observer = new ResizeObserver(calculateScale);
    const parent = containerRef.current?.parentElement;
    if (parent) observer.observe(parent);
    return () => observer.disconnect();
  }, [calculateScale]);

  const stampHeight = isFirstPage ? STAMP_FIRST.height : STAMP_SUBSEQUENT.height;
  const leftColHeight = CONTENT_AREA.height - stampHeight;

  return (
    <div
      ref={containerRef}
      style={{
        width: `${PAGE.width}mm`,
        height: `${PAGE.height}mm`,
        transform: `scale(${scale})`,
        transformOrigin: "top center",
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
