"use client";
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVideo } from '@fortawesome/free-solid-svg-icons';

export default function LiveStream() {
  const [activeTab, setActiveTab] = useState("WCITV");

  return (
    <section className="relative py-8 px-4">
      <div className="bg-gray-800 rounded-2xl overflow-hidden relative max-w-6xl mx-auto">
        <div className="bg-gray-900/70 absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold mb-4">Livestream loading</span>
          <p className="text-lg">Please wait...</p>
        </div>
        <div className="h-96 bg-gradient-to-r from-gray-900 to-gray-800 flex items-center justify-center">
          <div className="bg-gray-700/50 rounded-lg w-full h-full flex items-center justify-center">
            <FontAwesomeIcon icon={faVideo} className="text-5xl text-blue-400" />
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => setActiveTab("WCITV")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "WCITV" ? "bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50" : "bg-gray-800 hover:bg-gray-700"}`}
            >
              WCITV
            </button>
            <button 
              onClick={() => setActiveTab("WCKTV")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "WCKTV" ? "bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50" : "bg-gray-800 hover:bg-gray-700"}`}
            >
              WCKTV
            </button>
            <button 
              onClick={() => setActiveTab("Live Chat")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "Live Chat" ? "bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50" : "bg-gray-800 hover:bg-gray-700"}`}
            >
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
