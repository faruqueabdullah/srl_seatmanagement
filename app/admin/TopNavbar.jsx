"use client";

import React, { useState } from "react";
import {
  FiX,
  FiMenu,
  FiBell,
  FiUser,
  FiChevronDown,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

function TopNavbar({ sidebarOpen, setSidebarOpen }) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm px-4 lg:px-6 py-3 flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden transition-colors"
            aria-label="Toggle Navigation"
          >
            {sidebarOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20">
              S
            </div>
            <span className="font-bold text-lg text-slate-900 tracking-tight">
              SRL Library{" "}
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 ml-1">
                Admin
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors">
            <FiBell className="text-xl" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
          </button>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700">
                <FiUser className="text-base" />
              </div>
              <span className="text-sm font-semibold text-slate-700 hidden sm:inline-block">
                Faruque
              </span>
              <FiChevronDown
                className={`text-xs text-slate-500 transition-transform ${
                  profileDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Profile Dropdown */}
            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50 text-sm">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="font-medium text-slate-900">Faruque Abdullah</p>
                  <p className="text-xs text-slate-500">Super Admin</p>
                </div>
                <button
                  onClick={() => setProfileDropdownOpen(false)}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-50"
                >
                  <FiUser className="text-slate-400" /> My Profile
                </button>
                <button
                  onClick={() => setProfileDropdownOpen(false)}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-50"
                >
                  <FiSettings className="text-slate-400" /> Account Settings
                </button>
                <div className="border-t border-slate-100 my-1"></div>
                <button
                  onClick={() => setProfileDropdownOpen(false)}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50"
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 lg:hidden"
        />
      )}
    </>
  );
}

export default TopNavbar;