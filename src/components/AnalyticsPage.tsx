import React from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { ANALYTICS_DATA } from "../mockData";
import { BarChart3, TrendingUp, Clock, ShieldCheck, Zap } from "lucide-react";

export const AnalyticsPage: React.FC = () => {
  const warmBarColors = ["#ea580c", "#d97706", "#f59e0b", "#b45309", "#d97706"];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600/15 text-amber-300 border border-amber-600/30">
            Performance Intelligence
          </span>
          <span className="text-xs text-stone-400 font-mono">Real-Time Metrics</span>
        </div>
        <h1 className="text-2xl font-extrabold text-amber-50 mt-1">
          Automation Analytics & ROI
        </h1>
        <p className="text-xs text-stone-400 mt-1">
          Track time savings, agent accuracy, and human intervention rates across all departments
        </p>
      </div>

      {/* Insight Highlight Banner */}
      <div className="p-5 rounded-2xl glass-card bg-gradient-to-r from-amber-950/50 via-orange-950/40 to-[#17110d]/80 border border-amber-600/30 backdrop-blur-xl flex items-center gap-4">
        <div className="p-3 rounded-xl bg-amber-600/20 text-amber-300">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-amber-50">
            Automation increased by 34% this month 🎉
          </h3>
          <p className="text-xs text-stone-400 mt-0.5">
            Your human intervention rate dropped from 14.2% to 3.2% as Helping Partner confidence scores improved.
          </p>
        </div>
      </div>

      {/* Charts Grid Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Tasks Automated & Hours Saved Over Time */}
        <div className="p-6 rounded-2xl glass-card bg-[#1a120c]/80 border border-[#38261b] backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-amber-50 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Tasks Automated Over Time
            </h3>
            <span className="text-xs text-emerald-400 font-semibold">+34% growth</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA.monthlyGrowth}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ea580c" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d1e16" />
                <XAxis dataKey="month" stroke="#a8a29e" fontSize={11} />
                <YAxis stroke="#a8a29e" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c130d",
                    borderColor: "#38261b",
                    borderRadius: "12px",
                    color: "#fef3c7",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="tasks"
                  stroke="#ea580c"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorTasks)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Agent Performance Comparison */}
        <div className="p-6 rounded-2xl glass-card bg-[#1a120c]/80 border border-[#38261b] backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-amber-50 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-400" />
              Tasks Completed by Helping Partner
            </h3>
            <span className="text-xs text-stone-400">Total 1,785 Tasks</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_DATA.agentPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d1e16" />
                <XAxis dataKey="name" stroke="#a8a29e" fontSize={10} />
                <YAxis stroke="#a8a29e" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c130d",
                    borderColor: "#38261b",
                    borderRadius: "12px",
                    color: "#fef3c7",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="tasks" radius={[6, 6, 0, 0]}>
                  {ANALYTICS_DATA.agentPerformance.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={warmBarColors[index % warmBarColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Category Distribution & Intervention Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Chart: Time Saved Distribution */}
        <div className="p-6 rounded-2xl glass-card bg-[#1a120c]/80 border border-[#38261b] backdrop-blur-xl space-y-4">
          <h3 className="font-bold text-sm text-amber-50 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            Time Saved by Department
          </h3>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ANALYTICS_DATA.timeSavedByCategory}
                  dataKey="hours"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                >
                  {ANALYTICS_DATA.timeSavedByCategory.map((_, index) => (
                    <Cell key={index} fill={warmBarColors[index % warmBarColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c130d",
                    borderColor: "#38261b",
                    borderRadius: "12px",
                    color: "#fef3c7",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {ANALYTICS_DATA.timeSavedByCategory.map((cat, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: warmBarColors[idx % warmBarColors.length] }}
                />
                <span className="text-stone-300">{cat.name}:</span>
                <span className="font-bold text-amber-100">{cat.hours}h</span>
              </div>
            ))}
          </div>
        </div>

        {/* Human Intervention Rate Drop */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-card bg-[#1a120c]/80 border border-[#38261b] backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-amber-50 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              Human Intervention Rate (%)
            </h3>
            <span className="text-xs text-amber-400 font-semibold">
              Currently 3.2%
            </span>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA.monthlyGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d1e16" />
                <XAxis dataKey="month" stroke="#a8a29e" fontSize={11} />
                <YAxis stroke="#a8a29e" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c130d",
                    borderColor: "#38261b",
                    borderRadius: "12px",
                    color: "#fef3c7",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="interventionRate"
                  stroke="#d97706"
                  fill="#d97706"
                  fillOpacity={0.15}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
