"use client";
import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import PixelBackground from "../PixelBackground";
import AaronsonStack from "../ui/AaronsonStack";
import { useTheme } from "../../hooks/useTheme";
import { getThemeClasses } from "../../utils/theme";

interface LayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}

export default function Layout({ children, showFooter = true }: LayoutProps) {
  const { jokerTheme, toggleJokerTheme } = useTheme();
  const themeClasses = getThemeClasses(jokerTheme);

  return (
    <div
      className={`min-h-screen flex flex-col ${themeClasses.bg} ${themeClasses.text} font-mono`}
    >
      <PixelBackground />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <AaronsonStack themeClasses={themeClasses} />
        
        <Header
          jokerTheme={jokerTheme}
          onToggleJokerTheme={toggleJokerTheme}
          themeClasses={themeClasses}
        />
        
        <main className="flex-grow animate-fade-in">
          {children}
        </main>
        
        {showFooter && <Footer themeClasses={themeClasses} />}
      </div>
    </div>
  );
} 