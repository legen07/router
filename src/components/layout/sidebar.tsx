"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wifi,
  Settings,
  Shield,
  Smartphone,
  BarChart3,
  Zap,
  Menu,
  X,
  Router,
} from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "WiFi Settings", href: "/wifi", icon: Wifi },
  { name: "Connected Devices", href: "/devices", icon: Smartphone },
  { name: "Network Stats", href: "/stats", icon: BarChart3 },
  { name: "Firewall", href: "/firewall", icon: Shield },
  { name: "Airtime", href: "/airtime", icon: Zap },
  { name: "System", href: "/system", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="sidebar"
      >
        {isOpen ? (
          <X className="w-6 h-6" aria-hidden="true" />
        ) : (
          <Menu className="w-6 h-6" aria-hidden="true" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={clsx(
          "fixed lg:relative w-64 h-screen bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-all duration-300 z-40",
          isOpen ? "left-0" : "-left-64 lg:left-0",
        )}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-slate-200 dark:border-slate-800 gap-3">
          <Router className="w-8 h-8 text-blue-500" aria-hidden="true" />
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            Router
          </span>
        </div>

        {/* Navigation */}
        <nav
          className="flex-1 px-4 py-6 space-y-2 overflow-y-auto"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  "focus:outline-2 focus:outline-offset-2 focus:outline-blue-500",
                  isActive
                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-4 text-xs text-slate-500 dark:text-slate-400">
          <p>Router Manager v1.0</p>
          <p className="mt-1">Firmware 3.0.1</p>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
