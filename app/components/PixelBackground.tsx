"use client";
import { useEffect, useState } from "react";

interface Pixel {
  opacity: number;
  backgroundColor: string;
}

function PixelBackground() {
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [isClient, setIsClient] = useState<boolean>(false);

  // Generate initial pixels on client mount
  useEffect(() => {
    setIsClient(true);
    setPixels(
      Array.from({ length: 1600 }).map(
        (): Pixel => ({
          opacity: Math.random() > 0.5 ? 0.5 : 0.2,
          backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
        }),
      ),
    );
  }, []);

  // Update pixels periodically
  useEffect(() => {
    if (!isClient) return;

    const interval: NodeJS.Timeout = setInterval(() => {
      setPixels(
        Array.from({ length: 1600 }).map(
          (): Pixel => ({
            opacity: Math.random() > 0.5 ? 0.5 : 0.2,
            backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
          }),
        ),
      );
    }, 500);

    return () => clearInterval(interval);
  }, [isClient]);

  // Return empty div during SSR to match client initial render
  if (!isClient) {
    return <div className="fixed inset-0 z-0 opacity-5" />;
  }

  return (
    <div className="fixed inset-0 z-0 opacity-5">
      <div className="grid grid-cols-[repeat(40,1fr)] grid-rows-[repeat(40,1fr)] h-full w-full">
        {pixels.map((pixel: Pixel, i: number) => (
          <div
            key={i}
            className="border-[0.5px] border-[#575757]"
            style={{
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

