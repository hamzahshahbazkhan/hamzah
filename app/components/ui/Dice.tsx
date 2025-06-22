"use client";
import { useEffect, useState } from "react";

interface DiceRollerProps {
  themeClasses: {
    textMuted: string;
  };
}

export default function DiceRoller({ themeClasses }: DiceRollerProps) {
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDice1(Math.floor(Math.random() * 6) + 1);
      setDice2(Math.floor(Math.random() * 6) + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getDotPattern = (number: number) => {
    const patterns = {
      1: [4], // center
      2: [0, 8], // top-left, bottom-right
      3: [0, 4, 8], // top-left, center, bottom-right
      4: [0, 2, 6, 8], // corners
      5: [0, 2, 4, 6, 8], // corners + center
      6: [0, 2, 3, 5, 6, 8], // left/right columns
    };
    return patterns[number as keyof typeof patterns] || [];
  };

  const renderDie = (value: number) => {
    const activeDots = getDotPattern(value);

    return (
      <div className="w-5 h-5 bg-[#A0A0A0] grid grid-cols-3 grid-rows-3 gap-0 p-0.5">
        {[...Array(9)].map((_, index) => (
          <div
            key={index}
            className={`rounded-full ${
              activeDots.includes(index) ? "bg-[#232323]" : "bg-transparent"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="absolute left-8 top-20">
      <div
        className={`bg-transparent ${themeClasses.textMuted} p-1 rounded flex justify-center`}
      >
        <div className="flex items-center gap-2">
          {renderDie(dice1)}
          {renderDie(dice2)}
        </div>
      </div>
    </div>
  );
}
