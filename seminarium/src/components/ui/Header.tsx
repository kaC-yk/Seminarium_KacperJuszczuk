import * as React from "react";
import { Icon } from "@iconify/react";

export default function Header() {
  const [dotStyle, setDotStyle] = React.useState({ left: 0, opacity: 0 });
  const navContainerRef = React.useRef(null);

  const handleMouseEnter = (e) => {
    if (!navContainerRef.current) return;

    const containerRect = navContainerRef.current.getBoundingClientRect();
    const itemRect = e.currentTarget.getBoundingClientRect();

    // Wyliczenie środka konkretnego przycisku
    const centerX = itemRect.left - containerRect.left + itemRect.width / 2;

    setDotStyle({
      left: centerX,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setDotStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const navItemClass =
    "cursor-pointer flex flex-row justify-between items-center bg-black-300 space-x-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 rounded-lg px-2 py-1";

  return (
    <div className="flex flex-row min-h-[64px] items-center justify-center px-4 py-4 dark:bg-black-800 bg-blue-900  shadow-md text-xs w-full relative">
      <div
        ref={navContainerRef}
        onMouseLeave={handleMouseLeave}
        className="relative flex flex-row justify-between items-center space-x-2 rounded-lg px-2 py-1"
      >
        {/* Strona główna */}
        <div onMouseEnter={handleMouseEnter} className={navItemClass}>
          <Icon icon="lucide:globe" height="24" style={{ color: "#d7c4c4" }} />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Strona główna
          </span>
        </div>

        {/* Bliskie kontakty */}
        <div onMouseEnter={handleMouseEnter} className={navItemClass}>
          <Icon icon="lucide:users" height="24" style={{ color: "#d7c4c4" }} />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Bliskie kontakty
          </span>
        </div>

        {/* Mapa */}
        <div onMouseEnter={handleMouseEnter} className={navItemClass}>
          <Icon icon="lucide:map" height="24" style={{ color: "#d7c4c4" }} />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Mapa
          </span>
        </div>

        {/* Dyskusje */}
        <div onMouseEnter={handleMouseEnter} className={navItemClass}>
          <Icon
            icon="lucide:message-circle"
            height="24"
            style={{ color: "#d7c4c4" }}
          />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Dyskusje
          </span>
        </div>

        {/* Zagrożenie ogólnoeuropejskie */}
        <div onMouseEnter={handleMouseEnter} className={navItemClass}>
          <Icon
            icon="lucide:alert-triangle"
            height="24"
            style={{ color: "#d7c4c4" }}
          />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Zagrożenie ogólnoeuropejskie
          </span>
        </div>

        {/* JEDNA WSPÓLNA GOTUJĄCA KROPKA */}
        <span
          style={{
            left: `${dotStyle.left}px`,
            opacity: dotStyle.opacity,
          }}
          className="pointer-events-none absolute -bottom-2.5 -translate-x-1/2 flex h-2.5 w-2.5 transition-all duration-300 ease-out"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
        </span>
      </div>

      <div className="group cursor-pointer flex flex-col items-center space-x-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 rounded-lg px-2 py-1 absolute right-5">
        <Icon icon="lucide:settings" height="24" style={{ color: "#d7c4c4" }} />
        <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Profil
        </span>
        <span className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 flex h-2.5 w-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
        </span>
      </div>
    </div>
  );
}
