export interface ThemeClasses {
  bg: string;
  cardBg: string;
  accent: string;
  border: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  hoverBg: string;
  link: string;
  button: string;
  gradient: string;
}

export const getThemeClasses = (jokerTheme: boolean): ThemeClasses => {
  if (jokerTheme) {
    return {
      bg: "bg-[#120b11]",
      text: "text-[#8ba950]",
      textSecondary: "text-[#a6a59f]",
      textMuted: "text-[#6a5f66]",
      border: "border-[#4a2d42]",
      hoverBg: "hover:bg-[#4a2d42]",
      cardBg: "bg-[#211018]",
      accent: "#8c1f2b",
      gradient: "bg-gradient-to-r from-[#120b11] via-[#2a1320] to-[#8ba950]",
      link: "text-[#8ba950] hover:text-[#8c1f2b]",
      button:
        "bg-[#4a2d42] text-[#8ba950] border-[#4a2d42] hover:bg-[#8ba950] hover:text-[#120b11] hover:border-[#8c1f2b]",
    };
  }

  return {
    bg: "bg-[#181818]",
    text: "text-[#D4D4D4]",
    textSecondary: "text-[#A0A0A0]",
    textMuted: "text-[#A0A0A0]",
    border: "border-[#575757]",
    hoverBg: "hover:bg-[#575757]",
    cardBg: "bg-[#232323]",
    accent: "#575757",
    gradient: "",
    link: "text-[#c27c4d] hover:text-white",
    button:
      "bg-[#575757] text-white border-[#575757] hover:bg-[#c27c4d] hover:text-white hover:border-[#c27c4d]",
  };
};
