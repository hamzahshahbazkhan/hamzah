"use client";
import { useEffect, useState } from "react";

interface Pixel {
  opacity: number;
  backgroundColor: string;
}

function PixelBackground() {
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [isClient, setIsClient] = useState<boolean>(false);
  const [gridDimensions, setGridDimensions] = useState({ cols: 40, rows: 40 });

  // Fixed pixel size in pixels (from your actual screen measurements)
  const PIXEL_WIDTH = 48; // Width in pixels
  const PIXEL_HEIGHT = 24; // Height in pixels (rounded from 24.175)

  // Calculate grid dimensions based on window size and fixed pixel size
  useEffect(() => {
    if (!isClient) return;

    const updateGridDimensions = () => {
      const cols = Math.ceil(window.innerWidth / PIXEL_WIDTH);
      const rows = Math.ceil(window.innerHeight / PIXEL_HEIGHT);
      setGridDimensions({ cols, rows });
    };

    updateGridDimensions();
    window.addEventListener("resize", updateGridDimensions);
    return () => window.removeEventListener("resize", updateGridDimensions);
  }, [isClient]);

  // Generate initial pixels on client mount
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Update pixels when grid dimensions change
  useEffect(() => {
    if (!isClient) return;

    const totalPixels = gridDimensions.cols * gridDimensions.rows;
    setPixels(
      Array.from({ length: totalPixels }).map(
        (): Pixel => ({
          opacity: Math.random() > 0.5 ? 0.5 : 0.2,
          backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
        }),
      ),
    );
  }, [isClient, gridDimensions]);

  // Update pixels periodically
  useEffect(() => {
    if (!isClient || pixels.length === 0) return;

    const interval: NodeJS.Timeout = setInterval(() => {
      setPixels((prevPixels) =>
        prevPixels.map(
          (): Pixel => ({
            opacity: Math.random() > 0.5 ? 0.5 : 0.2,
            backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
          }),
        ),
      );
    }, 500);

    return () => clearInterval(interval);
  }, [isClient, pixels.length]);

  // Return empty div during SSR to match client initial render
  if (!isClient) {
    return <div className="fixed inset-0 z-0 opacity-5" />;
  }

  return (
    <div className="fixed inset-0 z-0 opacity-5 overflow-hidden">
      <div
        className="flex flex-wrap"
        style={{
          width: "100vw",
          height: "100vh",
        }}
      >
        {pixels.map((pixel: Pixel, i: number) => (
          <div
            key={i}
            className="border-[0.5px] border-[#575757] flex-shrink-0"
            style={{
              width: `${PIXEL_WIDTH}px`,
              height: `${PIXEL_HEIGHT}px`,
              opacity: pixel.opacity,
              backgroundColor: pixel.backgroundColor,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default PixelBackground;
