import { useState } from 'react';
import { Bell, MessageCircle, Menu, X, User, Settings, LogOut, HelpCircle, Info, ChevronRight, ExternalLink } from 'lucide-react';

const notifications = [
  { id: 1, title: 'Week of Spiritual Emphasis', message: 'Day 3 starts today at 5:30 PM', time: '1h ago', unread: true },
  { id: 2, title: 'Covenant Hour of Prayer', message: 'Join us tomorrow at 6:00 AM', time: '3h ago', unread: true },
  { id: 3, title: 'New Testimony Posted', message: 'Sarah shared a testimony of healing', time: '5h ago', unread: false },
  { id: 4, title: 'SSF Registration', message: 'Cohort 1 registration closes in 3 days', time: '1d ago', unread: false },
];

const menuItems = [
  { icon: User, label: 'My Profile', action: 'profile' },
  { icon: Settings, label: 'Settings', action: 'settings' },
  { icon: HelpCircle, label: 'Help & Support', action: 'help' },
  { icon: Info, label: 'About Winners Chapel', action: 'about' },
];

const quickLinks = [
  { label: 'Official Website', url: 'https://faithtabernacle.org.ng' },
  { label: 'DOMI Stream', url: 'https://www.youtube.com/@lfcww' },
  { label: 'Shiloh 2026', url: 'https://shiloh.faithtabernacle.org.ng' },
];

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-sm z-40 border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Profile */}
          <button
            onClick={() => setShowMenu(true)}
            className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors"
          >
            <span className="text-white font-bold">W</span>
          </button>

          {/* Title */}
          <div className="text-center">
            <h1 className="text-lg font-bold">Winners Chapel</h1>
            <p className="text-xs text-gray-500">Living Faith Church Worldwide</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowNotifications(true)}
              className="relative p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <Bell size={22} className="text-gray-400" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 min-w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center px-1 font-bold">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setShowMenu(true)}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors md:hidden"
            >
              <Menu size={22} className="text-gray-400" />
            </button>
          </div>
        </div>
      </header>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="fixed inset-0 bg-black/95 z-50">
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h2 className="text-lg font-bold">Notifications</h2>
            <button
              onClick={() => setShowNotifications(false)}
              className="p-2 text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-4">
            {notifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell size={48} className="mx-auto text-gray-600 mb-4" />
                <p className="text-gray-400">No notifications yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <button
                    key={notification.id}
                    className={`w-full text-left p-4 rounded-xl transition-colors ${
                      notification.unread ? 'bg-blue-600/10 border border-blue-600/30' : 'bg-gray-900'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {notification.unread && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold">{notification.title}</p>
                        <p className="text-sm text-gray-400 mt-1">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Menu Panel */}
      {showMenu && (
        <div className="fixed inset-0 bg-black/95 z-50">
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h2 className="text-lg font-bold">Menu</h2>
            <button
              onClick={() => setShowMenu(false)}
              className="p-2 text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-4">
            {/* User Profile Card */}
            <div className="bg-gray-900 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-2xl font-bold">W</span>
                </div>
                <div>
                  <p className="font-bold text-lg">Welcome, Believer!</p>
                  <p className="text-sm text-gray-400">Winners Chapel Member</p>
                  <p className="text-xs text-blue-400 mt-1">Joined the Family of Faith</p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="space-y-2 mb-6">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    className="w-full flex items-center justify-between p-4 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="text-gray-400" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <ChevronRight size={18} className="text-gray-600" />
                  </button>
                );
              })}
            </div>

            {/* Quick Links */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-400 mb-3">QUICK LINKS</h3>
              <div className="space-y-2">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors"
                  >
                    <span className="font-medium">{link.label}</span>
                    <ExternalLink size={18} className="text-gray-600" />
                  </a>
                ))}
              </div>
            </div>

            {/* App Info */}
            <div className="text-center py-4 border-t border-gray-800">
              <p className="text-xs text-gray-500">Winners Chapel App v1.0.0</p>
              <p className="text-xs text-gray-600 mt-1">Living Faith Church Worldwide</p>
              <p className="text-xs text-gray-600">David Oyedepo Ministries International</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
