import React from "react";
import { FiTrendingUp } from "react-icons/fi";

function Card({ title, value, change, color, Icon, border }) {
  return (
    <div
      key={title}
      className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2 rounded-xl border ${color} ${border}`}>
          <Icon className="text-lg" />
        </div>
      </div>
      <div>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <div className="flex items-center gap-1 mt-1 text-xs text-emerald-600 font-medium">
          <FiTrendingUp className="text-xs" />
          <span>{change}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
