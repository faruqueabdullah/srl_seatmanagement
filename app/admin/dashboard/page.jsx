
import Card from "@/components/dashboard/card";
import { contactQueries, recentBookings, recentPayments, stats } from "@/constants/adminNavigation";
import {
  FiTrendingUp,
  FiClock,
} from "react-icons/fi";

export default function Dashboard() {

  return (
    <div className="overflow-y-auto h-full max-h-[calc(100vh-69px)] bg-slate-50 text-slate-800 flex flex-col font-sans w-full">

      {/* 3. Main Dashboard Body */}
      <main className=" p-4 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome Back, Faruque 👋</h1>
            <p className="text-sm text-slate-500">Here is what is happening in SRL Library today.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg w-fit shadow-xs">
            <FiClock className="text-slate-400" />
            <span>Last updated: Just now</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {stats.map((stat, idx) => {
            const { title, value, change, color, icon: Icon, border } = stat;
            return (
              <Card
                key={title}
                title={title}
                value={value}
                change={change}
                color={color}
                Icon={Icon}
                border={border} />
            );
          })}
        </div>

        {/* Revenue Chart Placeholder */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Revenue & Occupancy Analytics</h2>
              <p className="text-xs text-slate-500">Track monthly earnings and seat utilization patterns.</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-md border border-slate-200">
              Chart Module (Coming Soon)
            </span>
          </div>
          <div className="h-48 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center bg-slate-50/50 p-4 text-center">
            <FiTrendingUp className="text-3xl text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-600">Revenue Chart Visualization</p>
            <p className="text-xs text-slate-400 max-w-sm mt-0.5">
              Integrate Recharts, Chart.js, or ApexCharts here to display interactive earnings analytics.
            </p>
          </div>
        </div>

        {/* Split Sections: Recent Bookings & Payments (using CSS Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Recent Bookings (CSS Grid Layout) */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-900">Recent Bookings</h2>
              <a href="#bookings" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </a>
            </div>

            <div className="w-full text-xs">
              {/* Grid Header */}
              <div className="grid grid-cols-12 bg-slate-50 text-slate-500 font-semibold py-2.5 px-3 rounded-lg border border-slate-100 mb-1">
                <div className="col-span-4">Member</div>
                <div className="col-span-3">Seat</div>
                <div className="col-span-3">Duration</div>
                <div className="col-span-2 text-right">Status</div>
              </div>

              {/* Grid Body Rows */}
              <div className="divide-y divide-slate-100">
                {recentBookings.map((item, i) => (
                  <div key={i} className="grid grid-cols-12 items-center py-3 px-3 hover:bg-slate-50/60 transition-colors rounded-lg">
                    <div className="col-span-4">
                      <div className="font-medium text-slate-800 truncate">{item.name}</div>
                      <div className="text-[10px] text-slate-400">{item.id}</div>
                    </div>
                    <div className="col-span-3 text-slate-600 font-medium truncate">{item.seat}</div>
                    <div className="col-span-3 text-slate-500 truncate">{item.duration}</div>
                    <div className="col-span-2 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${item.status === "Active" ? "bg-emerald-500" : "bg-slate-400"
                            }`}
                        ></span>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Payments (CSS Grid Layout) */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-900">Recent Payments</h2>
              <a href="#payments" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </a>
            </div>

            <div className="w-full text-xs">
              {/* Grid Header */}
              <div className="grid grid-cols-12 bg-slate-50 text-slate-500 font-semibold py-2.5 px-3 rounded-lg border border-slate-100 mb-1">
                <div className="col-span-4">Transaction</div>
                <div className="col-span-3">Amount</div>
                <div className="col-span-3">Method</div>
                <div className="col-span-2 text-right">Time</div>
              </div>

              {/* Grid Body Rows */}
              <div className="divide-y divide-slate-100">
                {recentPayments.map((pay, i) => (
                  <div key={i} className="grid grid-cols-12 items-center py-3 px-3 hover:bg-slate-50/60 transition-colors rounded-lg">
                    <div className="col-span-4">
                      <div className="font-medium text-slate-800 truncate">{pay.name}</div>
                      <div className="text-[10px] text-slate-400">{pay.id}</div>
                    </div>
                    <div className="col-span-3 font-semibold text-slate-900">{pay.amount}</div>
                    <div className="col-span-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium border border-slate-200">
                        {pay.method}
                      </span>
                    </div>
                    <div className="col-span-2 text-right text-slate-400 text-[11px] truncate">{pay.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Recent Contact Queries (CSS Grid Layout) */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900">Recent Contact Queries</h2>
              <span className="bg-rose-100 text-rose-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                1 Unread
              </span>
            </div>
            <a href="#contact-queries" className="text-xs font-semibold text-blue-600 hover:underline">
              View All
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {contactQueries.map((query, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 transition-colors ${query.unread
                  ? "bg-blue-50/30 border-blue-200/80"
                  : "bg-slate-50/40 border-slate-200/80"
                  }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-slate-900">{query.name}</span>
                    <span className="text-[10px] text-slate-400">• {query.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">{query.topic}</p>
                </div>
                <button className="text-xs text-blue-600 font-semibold hover:underline shrink-0">
                  Reply
                </button>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>

  );
}