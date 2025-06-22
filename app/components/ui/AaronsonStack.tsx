"use client";

import { useEffect, useState } from "react";

interface AaronsonStackProps {
  themeClasses: {
    textMuted: string;
  };
}

const aaronsonStack = [
  { rank: "JS", suit: "♠" },
  { rank: "KC", suit: "♣" },
  { rank: "5C", suit: "♣" },
  { rank: "2H", suit: "♥" },
  { rank: "9S", suit: "♠" },
  { rank: "AS", suit: "♠" },
  { rank: "3H", suit: "♥" },
  { rank: "6C", suit: "♣" },
  { rank: "8D", suit: "♦" },
  { rank: "AC", suit: "♣" },
  { rank: "10S", suit: "♠" },
  { rank: "5H", suit: "♥" },
  { rank: "2D", suit: "♦" },
  { rank: "KD", suit: "♦" },
  { rank: "7D", suit: "♦" },
  { rank: "8C", suit: "♣" },
  { rank: "3S", suit: "♠" },
  { rank: "AD", suit: "♦" },
  { rank: "7S", suit: "♠" },
  { rank: "5S", suit: "♠" },
  { rank: "QD", suit: "♦" },
  { rank: "AH", suit: "♥" },
  { rank: "8S", suit: "♠" },
  { rank: "3D", suit: "♦" },
  { rank: "7H", suit: "♥" },
  { rank: "QH", suit: "♥" },
  { rank: "5D", suit: "♦" },
  { rank: "7C", suit: "♣" },
  { rank: "4H", suit: "♥" },
  { rank: "KH", suit: "♥" },
  { rank: "4D", suit: "♦" },
  { rank: "10D", suit: "♦" },
  { rank: "JC", suit: "♣" },
  { rank: "JH", suit: "♥" },
  { rank: "10C", suit: "♣" },
  { rank: "JD", suit: "♦" },
  { rank: "4S", suit: "♠" },
  { rank: "10H", suit: "♥" },
  { rank: "6H", suit: "♥" },
  { rank: "3C", suit: "♣" },
  { rank: "2S", suit: "♠" },
  { rank: "9H", suit: "♥" },
  { rank: "KS", suit: "♠" },
  { rank: "6S", suit: "♠" },
  { rank: "4C", suit: "♣" },
  { rank: "8H", suit: "♥" },
  { rank: "9C", suit: "♣" },
  { rank: "QS", suit: "♠" },
  { rank: "6D", suit: "♦" },
  { rank: "QC", suit: "♣" },
  { rank: "2C", suit: "♣" },
  { rank: "9D", suit: "♦" },
];

export default function AaronsonStack({ themeClasses }: AaronsonStackProps) {
  const [aaronsonIndex, setAaronsonIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAaronsonIndex((i) => (i + 1) % aaronsonStack.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute right-8 top-20">
      <div
        className={`bg-transparent ${themeClasses.textMuted} p-2 rounded-lg shadow min-w-[80px] flex justify-center`}
      >
        <p className="font-mono font-semibold text-lg flex items-center gap-2 tracking-widest">
          <span>{aaronsonStack[aaronsonIndex].rank}</span>
          <span>{aaronsonStack[aaronsonIndex].suit}</span>
        </p>
      </div>
    </div>
  );
}
