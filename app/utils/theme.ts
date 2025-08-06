export interface ThemeClasses {
  bg: string;
  cardBg: string;
  accent: string;
  border: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  hoverBg: string;
  hover: string;
  link: string;
  button: string;
  gradient: string;
}

export const getThemeClasses = (jokerTheme: boolean): ThemeClasses => {
  if (jokerTheme) {
    return {
      bg: "bg-[#050a05]",
      text: "text-[#00ff41]",
      textSecondary: "text-[#66cc66]",
      textMuted: "text-[#336633]",
      border: "border-[#1a3d1a]",
      hoverBg: "hover:bg-[#0d1a0d]",
      hover: "hover:bg-[#0d1a0d]",
      cardBg: "bg-[#111111]",
      accent: "#00ff41",
      gradient: "bg-gradient-to-r from-[#0a0a0a] via-[#0d1a0d] to-[#1a3d1a]",
      link: "text-[#00ff41] hover:text-[#66ff66]",
      button: "bg-[#1a3d1a] text-[#00ff41] border-[#1a3d1a] hover:bg-[#00ff41] hover:text-[#0a0a0a] hover:border-[#00ff41]",
    };
  }

  // return {
  //   bg: "bg-[#181818]",
  //   text: "text-[#D4D4D4]",
  //   textSecondary: "text-[#A0A0A0]",
  //   textMuted: "text-[#A0A0A0]",
  //   border: "border-[#575757]",
  //   hoverBg: "hover:bg-[#575757]",
  //   hover: "hover:bg-[#575757]",
  //   cardBg: "bg-[#232323]",
  //   accent: "#575757",
  //   gradient: "",
  //   link: "text-[#c27c4d] hover:text-white",
  //   button:
  //     "bg-[#575757] text-white border-[#575757] hover:bg-[#c27c4d] hover:text-white hover:border-[#c27c4d]",
  // };
  return {
    bg: "bg-[#111111]",
    text: "text-[#d0d0d0]",
    textSecondary: "text-[#b0b0b0]",
    textMuted: "text-[#808080]",
    border: "border-[#2a2a2a]",
    hoverBg: "hover:bg-[#1a1a1a]",
    hover: "hover:bg-[#1a1a1a]",
    cardBg: "bg-[#1c1c1c]",
    accent: "#2a2a2a",
    gradient: "",
    link: "text-[#c27c4d] hover:text-[#d0d0d0]",
    button: "bg-[#2a2a2a] text-[#d0d0d0] border-[#2a2a2a] hover:bg-[#c27c4d] hover:text-[#d0d0d0] hover:border-[#c27c4d]",
  };
};
