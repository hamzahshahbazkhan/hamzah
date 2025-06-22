"use client";
import { useEffect, useState } from "react";

function PixelBackground() {
  const [pixels, setPixels] = useState(() =>
    Array.from({ length: 1600 }).map(() => ({
      opacity: Math.random() > 0.5 ? 0.5 : 0.2,
      backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
    }))
  );
  useEffect(() => {
    const interval = setInterval(() => {
      setPixels(
        Array.from({ length: 1600 }).map(() => ({
          opacity: Math.random() > 0.5 ? 0.5 : 0.2,
          backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
        }))
      );
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-0 opacity-5">
      <div className="grid grid-cols-[repeat(40,1fr)] grid-rows-[repeat(40,1fr)] h-full w-full">
        {pixels.map((pixel, i) => (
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