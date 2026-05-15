"use client";
import { useEffect, useState } from "react";

export default function ProjectTracker() {
  const [count, setCount] = useState(0);
  const target = 1250;

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= target) {
          clearInterval(interval);
          return target;
        }
        return prev + 10;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">PROJECT OUTREACH</h2>
        <div className="flex items-end mb-2">
          <span className="text-4xl font-bold text-green-400 mr-2">{count.toLocaleString()}</span>
          <span className="text-xl">souls reached</span>
        </div>
        <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-green-500 w-[75%] transition-all duration-[2s] ease-in-out"></div>
        </div>
      </div>
    </section>
  );
}
