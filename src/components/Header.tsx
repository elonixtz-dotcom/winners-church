import { Bell, MessageCircle, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-sm z-40 border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Profile */}
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
          <span className="text-white font-bold">W</span>
        </div>

        {/* Title */}
        <h1 className="text-xl font-bold">Winners Chapel</h1>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="relative p-2">
            <Bell size={22} className="text-gray-400" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">99+</span>
          </button>
          <button className="p-2">
            <MessageCircle size={22} className="text-gray-400" />
          </button>
          <button className="p-2 md:hidden">
            <Menu size={22} className="text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
}