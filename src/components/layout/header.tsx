"use client";

import { useRouterStore } from "@/store/router";
import { Moon, Sun, LogOut, User } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

export function Header() {
  const { isDarkMode, toggleDarkMode, connectionStatus } = useRouterStore();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header
      className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-4 md:px-8"
      role="banner"
    >
      {/* Left Side - Connection Status */}
      <div className="flex items-center gap-3">
        <div
          className={clsx(
            "w-3 h-3 rounded-full",
            connectionStatus.connected ? "bg-green-500" : "bg-red-500",
          )}
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">
            {connectionStatus.deviceName}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {connectionStatus.networkType}
            {connectionStatus.signal && ` • ${connectionStatus.signal}%`}
          </p>
        </div>
      </div>

      {/* Right Side - Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button
          onClick={() => {
            toggleDarkMode();
            if (!isDarkMode) {
              document.documentElement.classList.add("dark");
            } else {
              document.documentElement.classList.remove("dark");
            }
          }}
          className={clsx(
            "p-2 rounded-lg transition-colors",
            "hover:bg-slate-100 dark:hover:bg-slate-800",
            "focus:outline-2 focus:outline-offset-2 focus:outline-blue-500",
          )}
          aria-label={
            isDarkMode ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-yellow-500" aria-hidden="true" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600" aria-hidden="true" />
          )}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className={clsx(
              "p-2 rounded-lg transition-colors",
              "hover:bg-slate-100 dark:hover:bg-slate-800",
              "focus:outline-2 focus:outline-offset-2 focus:outline-blue-500",
            )}
            aria-label="User menu"
            aria-expanded={showUserMenu}
            aria-haspopup="menu"
          >
            <User
              className="w-5 h-5 text-slate-600 dark:text-slate-400"
              aria-hidden="true"
            />
          </button>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <div
              role="menu"
              className="absolute right-0 top-12 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <button
                role="menuitem"
                className="w-full px-4 py-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors"
                onClick={() => setShowUserMenu(false)}
              >
                <User className="w-4 h-4" aria-hidden="true" />
                Admin Profile
              </button>
              <button
                role="menuitem"
                className="w-full px-4 py-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors border-t border-slate-200 dark:border-slate-700 text-red-600 dark:text-red-400"
                onClick={() => setShowUserMenu(false)}
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
