"use client";

import Image from "next/image";

interface HeroSectionProps {
  jokerTheme: boolean;
  onToggleJokerTheme: () => void;
  themeClasses: {
    border: string;
    link: string;
  };
}

export default function HeroSection({
  jokerTheme,
  onToggleJokerTheme,
  // themeClasses,
}: HeroSectionProps) {
  // const [showEasterEgg, setShowEasterEgg] = useState(false);
  // const [card, setCard] = useState<{
  //   rank: string;
  //   suit: string;
  //   color: string;
  // } | null>(null);

  // const suits = [
  //   { symbol: "♥", color: "#ff4d4f", name: "hearts" },
  //   { symbol: "♦", color: "#ff4d4f", name: "diamonds" },
  //   { symbol: "♣", color: "#A0A0A0", name: "clubs" },
  //   { symbol: "♠", color: "#A0A0A0", name: "spades" },
  // ];
  // const ranks = [
  //   "A",
  //   "2",
  //   "3",
  //   "4",
  //   "5",
  //   "6",
  //   "7",
  //   "8",
  //   "9",
  //   "10",
  //   "J",
  //   "Q",
  //   "K",
  // ];

  // function getRandomCard() {
  //   const suit = suits[Math.floor(Math.random() * suits.length)];
  //   const rank = ranks[Math.floor(Math.random() * ranks.length)];
  //   return { rank, suit: suit.symbol, color: suit.color };
  // }

  return (
    <section className="flex items-center justify-center min-h-[calc(100vh-8rem)] px-4">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/3 flex justify-center relative">
            <div
              className="relative h-48 w-48 overflow-hidden rounded-md border-2 border-[#575757] bg-[#232323] transition-transform duration-300 ease-in-out hover:scale-105 shadow-2xl shadow-black/60"
              onMouseEnter={() => {
                // setShowEasterEgg(true);
                // setCard(getRandomCard());
                onToggleJokerTheme();
              }}
              // onMouseLeave={() => setShowEasterEgg(false)}
              onMouseLeave={() => onToggleJokerTheme()}
            >
              <Image
                src={
                  jokerTheme
                    ? "/joker-profile.jpg"
                    : "https://pics.craiyon.com/2023-10-14/34475270768a40c59fe833f76da9518a.webp"
                }
                alt="Profile"
                width={192}
                height={192}
                priority
                className={`object-cover shadow-xl shadow-black/50 drop-shadow-xl transition-all duration-500 ${jokerTheme ? "" : "grayscale"}`}
              />
              <div className="absolute inset-0 bg-[#181818] opacity-20 mix-blend-multiply"></div>
            </div>
            {/*   {showEasterEgg && card && ( */}
            {/*     <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-[#D4D4D4] text-black p-2 rounded-lg shadow-lg min-w-[80px] flex justify-center"> */}
            {/*       <p className="font-bold text-lg flex items-center gap-2"> */}
            {/*         <span>{card.rank}</span> */}
            {/*         <span style={{ color: card.color }}>{card.suit}</span> */}
            {/*       </p> */}
            {/*     </div> */}
            {/*   )} */}
          </div>
          <div className="md:w-2/3 space-y-6">
            <div className="space-y-2">
              <div className="inline-block px-2 py-1 text-xs border border-[#575757] mb-2">
                SOFTWARE ENGINEER
              </div>
              <h1 className="text-4xl font-bold tracking-tighter md:text-5xl animate-fade-in-down">
                <span className="block">HAMZAH KHAN</span>
              </h1>
              <div className="h-[2px] w-32 bg-[#575757] my-4"></div>
            </div>
            <p className="text-lg leading-relaxed">
              I build exceptional and accessible digital experiences for the
              web. With a focus on clean code and intuitive interfaces, I create
              applications that solve real problems.
            </p>
            <p className="leading-relaxed">
              Currently working on innovative solutions that push the boundaries
              of whats possible in web development. Always learning, always
              building.
            </p>
            <div className="pt-4">
              <a
                href="#projects"
                className={`inline-block px-4 py-2 border ${" hover:bg-[#575757] hover:text-white"} transition-all duration-300 ease-in-out transform hover:-translate-y-1`}
              >
                FEATURED WORK
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
