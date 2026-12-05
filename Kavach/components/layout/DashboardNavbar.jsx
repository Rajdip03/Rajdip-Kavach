'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Bell,
  Search,
  Menu,
  ShieldAlert,
  ShieldCheck,
  Info,
  CheckCheck,
  X,
  Clock,
} from 'lucide-react';

const initialNotifications = [
  {
    id: 1,
    title: 'Suspicious URL Detected',
    message: 'A potentially malicious URL was detected during your recent scan.',
    time: '2 minutes ago',
    type: 'danger',
    read: false,
  },
  {
    id: 2,
    title: 'Scan Completed',
    message: 'Your website security analysis has been completed successfully.',
    time: '15 minutes ago',
    type: 'success',
    read: false,
  },
  {
    id: 3,
    title: 'Security Alert',
    message: 'A suspicious message requires your attention.',
    time: '1 hour ago',
    type: 'warning',
    read: false,
  },
  {
    id: 4,
    title: 'Welcome to Kavach',
    message: 'Your personal security dashboard is ready to use.',
    time: 'Yesterday',
    type: 'info',
    read: true,
  },
];

const notificationStyles = {
  danger: {
    icon: ShieldAlert,
    color: 'text-red-500',
    background: 'bg-red-50',
  },
  warning: {
    icon: ShieldAlert,
    color: 'text-amber-500',
    background: 'bg-amber-50',
  },
  success: {
    icon: ShieldCheck,
    color: 'text-emerald-500',
    background: 'bg-emerald-50',
  },
  info: {
    icon: Info,
    color: 'text-blue-500',
    background: 'bg-blue-50',
  },
};

export default function DashboardNavbar({ onMenuClick }) {
  const [query, setQuery] = useState('');
  const [notifications, setNotifications] = useState(initialNotifications);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const notificationRef = useRef(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Toggle notification dropdown
  const toggleNotifications = () => {
    setIsNotificationOpen((previous) => !previous);
  };

  // Mark individual notification as read
  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-20 bg-[#F7F9FB]/85 backdrop-blur-xl z-40 border-b border-slate-200 flex items-center px-6 gap-4">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search threats, scans, reports..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0051D5]/30 focus:border-[#0051D5]"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        {/* Notification Bell */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={toggleNotifications}
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={isNotificationOpen}
            aria-haspopup="true"
            className={`relative p-2 rounded-xl transition-colors ${
              isNotificationOpen
                ? 'bg-blue-50 text-[#0051D5]'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-[#F7F9FB]">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              </>
            )}
          </button>

          {/* Notification Dropdown - fluid across 320px mobile, tablet, desktop & short viewports */}
          {isNotificationOpen && (
            <div
              role="dialog"
              aria-label="Notifications"
              className="fixed inset-x-3 top-[76px] w-auto sm:absolute sm:inset-x-auto sm:right-0 sm:top-14 sm:w-[380px] md:w-[400px] sm:max-w-[calc(100vw-32px)] max-h-[calc(100dvh-92px)] sm:max-h-[calc(100dvh-104px)] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200"
            >
              {/* Header */}
              <div className="shrink-0 flex items-center justify-between gap-2 px-3.5 py-3.5 sm:px-4 sm:py-4 border-b border-slate-100">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#101B35]">
                    Notifications
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {unreadCount > 0
                      ? `${unreadCount} unread notifications`
                      : 'You are all caught up'}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-xs font-semibold text-[#0051D5] hover:text-blue-700 flex items-center gap-1 whitespace-nowrap px-1.5 py-1 rounded-lg hover:bg-blue-50/70 transition-colors"
                    >
                      <CheckCheck size={14} />
                      <span>Mark all read</span>
                    </button>
                  )}

                  <button
                    onClick={() => setIsNotificationOpen(false)}
                    aria-label="Close notifications"
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Notification List */}
              <div className="flex-1 min-h-0 max-h-[62dvh] sm:max-h-[400px] overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notification) => {
                    const style =
                      notificationStyles[notification.type] ||
                      notificationStyles.info;

                    const Icon = style.icon;

                    return (
                      <button
                        key={notification.id}
                        onClick={() => markAsRead(notification.id)}
                        className={`w-full text-left flex gap-3 px-3.5 py-3.5 sm:px-4 sm:py-4 border-b border-slate-50 hover:bg-slate-50 transition-colors ${
                          !notification.read ? 'bg-blue-50/40' : ''
                        }`}
                      >
                        {/* Icon */}
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${style.background}`}
                        >
                          <Icon size={18} className={style.color} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-[#101B35] break-words">
                              {notification.title}
                            </p>

                            {!notification.read && (
                              <span className="w-2 h-2 bg-[#0051D5] rounded-full shrink-0" />
                            )}
                          </div>

                          <p className="text-xs text-slate-500 leading-relaxed mt-1 break-words">
                            {notification.message}
                          </p>

                          <div className="flex items-center gap-1 mt-2 text-[11px] text-slate-400">
                            <Clock size={12} className="shrink-0" />
                            <span>{notification.time}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="py-10 sm:py-12 px-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                      <Bell size={22} className="text-slate-400" />
                    </div>

                    <p className="text-sm font-semibold text-[#101B35]">
                      No notifications yet
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      We will notify you when something important happens.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              {notifications.length > 0 && (
                <div className="shrink-0 px-4 py-3 bg-slate-50 border-t border-slate-100">
                  <p className="text-center text-xs text-slate-400">
                    Showing all notifications
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#101B35] rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">R</span>
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#101B35] leading-tight">
              Rajdip
            </p>
            <p className="text-xs text-slate-500 leading-tight">
              Personal Guard
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
