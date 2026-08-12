"use client";

import { navItems } from "@/constants/adminNavigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiLogOut } from "react-icons/fi";

function Sidebar({sidebarOpen, setSidebarOpen}) {
  const pathName = usePathname();
 

  function SidebarItem({ title, Icon, href, isactive }) {
    return (
      <>
        <Link
          key={title}
          href={href}
          className={`flex items-center px-2.5 py-1.5 rounded-xl font-medium text-sm transition-all ${
            isactive
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <div className="flex gap-3 items-center justify-start p-2 rounded-sm">
            {
              <Icon
                className={`text-lg ${isactive ? "text-white" : "text-slate-400"}`}
              />
            }
            {title}
          </div>
        </Link>
      </>
    );
  }

  return (
    <aside
      className={`fixed lg:static top-[69px] bottom-0 left-0 w-64 bg-white z-20 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      <div className="p-2 space-y-1.5 overflow-y-auto max-h-[calc(100vh-69px)]">
        {navItems.map((item, index) => {
          const { title, href, icon: Icon } = item;
          return (
            <SidebarItem
              key={index}
              title={title}
              href={href}
              Icon={Icon}
              isactive={pathName === href}
            />
          );
        })}
        <div className="p-3 border-t border-slate-200">
          <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm text-rose-600 hover:bg-rose-50 transition-colors">
            <FiLogOut className="text-lg" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
