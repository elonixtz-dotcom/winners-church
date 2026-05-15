"use client";
import { useState } from "react";

const navItems = [
  { icon: "fa-home", label: "Home", active: true },
  { icon: "fa-users", label: "Community", active: false },
  { icon: "fa-book", label: "Library", active: false },
  { icon: "fa-graduation-cap", label: "Discipleship", active: false },
  { icon: "fa-hand-holding-usd", label: "Giving", active: false },
];

export default function BottomNav() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-md border-t border-blue-500/30 z-50 py-3">
      <div className="flex justify-around">
        {navItems.map((item, index) => (
          <button 
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`flex flex-col items-center transition-colors ${activeIndex === index ? "text-blue-400" : "text-gray-400"}`}
          >
            <i className={`fas ${item.icon} text-xl`}></i>
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
