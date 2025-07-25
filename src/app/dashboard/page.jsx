import React from "react";
import { NavLink } from "react-router-dom";
import { Button } from "../../components/button";
import {
  ArrowRightIcon,
  ChevronUpIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";

const Dashboard = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Fleet Managemant Dashboard</h2>
        <Button>
          <NavLink to="/fleets">Go to Fleets</NavLink>
          <ArrowRightIcon className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Repair Priority Class Trends" />
        <ChartCard title="Time to Resolve" />
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard label="Open Issues" value="24" sub="17 Overdue" color="orange" />
        <StatCard label="Service Reminders" value="0" sub="0 Due Soon" color="blue" />
        <StatCard label="Contact Renewal Reminders" value="0" sub="0 Due Soon" color="blue" />
        <StatCard label="Time to Resolve" value="4.8d" sub="Avg. this month" color="yellow" />
      </div>

      {/* Additional Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ChartCard title="Asset Locations" />
        <ChartCard title="Incomplete Work Orders" subtitle="Open: 18, Pending: 0" />
        <StatCard label="Asset Assignments" value="0" sub="150 Unassigned" color="orange" />
        <StatCard label="Asset Renewal Reminders" value="0" sub="0 Due Soon" color="blue" />
        <StatCard label="Asset Status" value="149" sub="Active, 0 In Shop, 0 Inactive, 0 Out of Service" color="green" />
        <ChartCard title="Fuel Costs" />
        <ChartCard title="Critical Faults" subtitle="No Results" />
        <ChartCard title="Other Costs" />
        <ChartCard title="Service Costs" subtitle="June/July dummy bar chart" />
      </div>

      {/* Comments */}
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="font-medium text-zinc-700 mb-4">Recent Comments</h3>
        <div className="space-y-4">
          <Comment user="OCS Support" issueId="38" daysAgo={5} />
          <Comment user="OCS Support" issueId="37" daysAgo={5} />
          <Comment user="OCS Support" issueId="36" daysAgo={5} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

function StatCard({ label, value, sub, color = "gray" }) {
  const colorMap = {
    orange: "text-orange-600",
    blue: "text-blue-600",
    green: "text-green-600",
    red: "text-red-600",
    yellow: "text-yellow-600",
    gray: "text-gray-600",
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between h-full">
      <div className="text-sm text-zinc-500 mb-1">{label}</div>
      <div className="text-2xl font-bold text-zinc-800">{value}</div>
      <div className={`text-sm mt-1 ${colorMap[color]}`}>{sub}</div>
    </div>
  );
}

function ChartCard({ title, subtitle }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h3 className="font-medium text-zinc-700 mb-2">{title}</h3>
      <div className="h-40 bg-gray-100 rounded flex items-center justify-center text-sm text-gray-400">
        {subtitle || "Chart Placeholder"}
      </div>
    </div>
  );
}

function Comment({ user, issueId, daysAgo }) {
  return (
    <div className="text-sm text-zinc-700 border-b pb-2">
      <span className="font-semibold text-blue-600">{user}</span> commented on <span className="text-green-600">Issue: {issueId}</span>
      <div className="text-zinc-500 text-xs">Then DVI Inspection | FVJ</div>
      <div className="text-zinc-400 text-xs mt-1">{daysAgo} days ago</div>
    </div>
  );
}
