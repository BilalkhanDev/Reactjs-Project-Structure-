import { NavLink } from "react-router-dom";
import { Button } from "../../components/button";
import {
  ArrowRightIcon,
  PlusCircleIcon,
  UsersIcon,
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";

const Dashboard = () => {
  return (
    <div className="px-6 py-10 space-y-10 bg-white">
      {/* ───────────── Welcome Banner ───────────── */}
      <div className="bg-gradient-to-br from-zinc-100 to-zinc-200 text-zinc-800 p-6 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">
            Welcome back 👋
          </h2>
          <p className="mt-1 text-zinc-600">
            Here’s a quick snapshot of your NEMT Fleets Mangement.
          </p>
        </div>
        <Button>
         <NavLink to={"/fleets"} >
              Go to Fleets
         </NavLink>
     
          <ArrowRightIcon className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* ───────────── Stat Cards ───────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Fleets"
          value="124"
          icon={<TruckIcon className="h-8 w-8 text-indigo-600" />}
        />
        <StatCard
          title="Active Fleets"
          value="98"
          icon={<CheckCircleIcon className="h-8 w-8 text-green-600" />}
        />
        <StatCard
          title="Total Drivers"
          value="46"
          icon={<UsersIcon className="h-8 w-8 text-blue-600" />}
        />
        <StatCard
          title="Inactive Drivers"
          value="4"
          icon={<XCircleIcon className="h-8 w-8 text-red-600" />}
        />
      </div>

      {/* ───────────── Quick Actions ───────────── */}
      <div className="bg-zinc-50 p-6 rounded-xl shadow-xl">
        <h3 className="text-lg font-semibold text-zinc-800 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ActionCard
            icon={<PlusCircleIcon className="h-6 w-6 text-indigo-600" />}
            label="Add Fleet"
          />
          <ActionCard
            icon={<UsersIcon className="h-6 w-6 text-indigo-600" />}
            label="View Drivers"
          />
        
        </div>
      </div>

      {/* ───────────── Trends Section ───────────── */}
      <div className="bg-zinc-50 p-6 rounded-xl shadow-xl">
        <h3 className="text-lg font-semibold text-zinc-800 mb-4">
          This Week’s Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TrendCard title="Trips Completed" count="212" percent="+8.6%" />
          <TrendCard title="New Passengers" count="54" percent="+4.2%" />
          <TrendCard
            title="Cancelled Trips"
            count="7"
            percent="-2.1%"
            negative
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// ───────────── Card Components ─────────────

function StatCard({ title, value, icon }) {
  return (
    <div className="p-5 flex flex-col items-start bg-white rounded-xl shadow-md border border-zinc-100 hover:shadow-lg transition-all duration-300">
      <div className="mb-2">{icon}</div>
      <h3 className="text-sm text-zinc-500">{title}</h3>
      <p className="text-2xl font-bold text-zinc-800">{value}</p>
    </div>
  );
}

function ActionCard({ icon, label }) {
  return (
    <button className="bg-white w-full text-left p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-zinc-100">
      <div className="flex items-center space-x-3">
        {icon}
        <span className="text-zinc-700 font-medium">{label}</span>
      </div>
    </button>
  );
}

function TrendCard({ title, count, percent, negative = false }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center border border-zinc-100">
      <div>
        <p className="text-sm text-zinc-500">{title}</p>
        <p className="text-xl font-semibold text-zinc-800">{count}</p>
      </div>
      <span
        className={`text-sm font-medium ${
          negative ? "text-red-600" : "text-green-600"
        }`}
      >
        {percent}
      </span>
    </div>
  );
}
