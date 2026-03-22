interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onFitReset: () => void;
  minZoom: number;
  maxZoom: number;
}

const ZOOM_STEP = 0.1;

export default function ZoomControls({
  zoom,
  onZoomChange,
  onFitReset,
  minZoom,
  maxZoom,
}: ZoomControlsProps) {
  const percent = Math.round(zoom * 100);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 16,
        right: 16,
        display: "flex",
        alignItems: "center",
        gap: 4,
        backgroundColor: "white",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        padding: "4px 8px",
        zIndex: 100,
        userSelect: "none",
        fontSize: 13,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <button
        onClick={() => onZoomChange(Math.max(zoom - ZOOM_STEP, minZoom))}
        disabled={zoom <= minZoom}
        style={btnStyle}
        title="Уменьшить"
      >
        −
      </button>

      <button
        onClick={onFitReset}
        style={{
          ...btnStyle,
          width: "auto",
          padding: "0 6px",
          fontSize: 12,
          minWidth: 52,
        }}
        title="Вписать в окно"
      >
        {percent}%
      </button>

      <button
        onClick={() => onZoomChange(Math.min(zoom + ZOOM_STEP, maxZoom))}
        disabled={zoom >= maxZoom}
        style={btnStyle}
        title="Увеличить"
      >
        +
      </button>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  width: 28,
  height: 28,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  backgroundColor: "white",
  cursor: "pointer",
  fontSize: 16,
  lineHeight: 1,
  color: "#374151",
};
