import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import PageRenderer from "@/components/document/PageRenderer";
import ZoomControls from "@/components/document/ZoomControls";
import { useState, useCallback, useRef, useEffect } from "react";
import { PAGE } from "@/components/document/constants";

const queryClient = new QueryClient();

const MIN_ZOOM = 0.2;
const MAX_ZOOM = 4.0;
const WHEEL_ZOOM_FACTOR = 0.001;
const PADDING = 40;

const PAGE_WIDTH_PX = (PAGE.width / 25.4) * 96;
const PAGE_HEIGHT_PX = (PAGE.height / 25.4) * 96;

function computeFitZoom(containerW: number, containerH: number): number {
  const scaleX = (containerW - PADDING * 2) / PAGE_WIDTH_PX;
  const scaleY = (containerH - PADDING * 2) / PAGE_HEIGHT_PX;
  return Math.max(Math.min(scaleX, scaleY), MIN_ZOOM);
}

function EditorPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const [fitZoom, setFitZoom] = useState(0.7);
  const userHasZoomed = useRef(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const updateFit = () => {
      const fit = computeFitZoom(container.clientWidth, container.clientHeight);
      setFitZoom(fit);
      if (!userHasZoomed.current) {
        setZoom(fit);
      }
    };

    updateFit();

    const observer = new ResizeObserver(updateFit);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handleZoomChange = useCallback((newZoom: number) => {
    userHasZoomed.current = true;
    setZoom(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(newZoom * 100) / 100)));
  }, []);

  const handleFitReset = useCallback(() => {
    userHasZoomed.current = false;
    setZoom(fitZoom);
  }, [fitZoom]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();

      userHasZoomed.current = true;
      setZoom((prev) => {
        const current = prev ?? fitZoom;
        const delta = -e.deltaY * WHEEL_ZOOM_FACTOR;
        const newZoom = current * (1 + delta);
        return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(newZoom * 100) / 100));
      });
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [fitZoom]);

  const currentZoom = zoom ?? fitZoom;

  const scaledW = PAGE_WIDTH_PX * currentZoom;
  const scaledH = PAGE_HEIGHT_PX * currentZoom;
  const wrapperW = scaledW + PADDING * 2;
  const wrapperH = scaledH + PADDING * 2;

  return (
    <div
      ref={scrollRef}
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#e5e7eb",
        overflow: "auto",
        position: "relative",
      }}
    >
      <div
        style={{
          width: Math.max(wrapperW, 0),
          minWidth: "100%",
          minHeight: "100%",
          height: Math.max(wrapperH, 0),
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: `${PADDING}px`,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: scaledW,
            height: scaledH,
            flexShrink: 0,
          }}
        >
          <PageRenderer isFirstPage={true} pageNumber={1} scale={currentZoom} />
        </div>
      </div>
      <ZoomControls
        zoom={currentZoom}
        onZoomChange={handleZoomChange}
        onFitReset={handleFitReset}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
      />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={EditorPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
