"use client";

import { useEffect, useState } from "react";

export const useTheme = () => {
  const [jokerTheme, setJokerTheme] = useState(false);

  useEffect(() => {
    if (jokerTheme) {
      document.body.classList.add("joker-theme");
    } else {
      document.body.classList.remove("joker-theme");
    }
  }, [jokerTheme]);

  const toggleJokerTheme = () => {
    setJokerTheme((prev) => !prev);
  };

  return {
    jokerTheme,
    toggleJokerTheme,
  };
};
