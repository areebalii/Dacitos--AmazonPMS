import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowUpRight, DollarSign, Building, TrendingUp } from "lucide-react";
import { NavLink } from "react-router-dom";

export function RoiCalculator() {
  const [rooms, setRooms] = useState(35);
  const [avgRate, setAvgRate] = useState(120);
  const [occupancy, setOccupancy] = useState(70);

  // Business Logic Computations
  const monthlyRoomsBooked = rooms * (occupancy / 100) * 30;
  const currentMonthlyRevenue = monthlyRoomsBooked * avgRate;

  // Assuming AmazePMS dynamic pricing + direct bookings increase revenue by 12%
  const estimatedBoost = currentMonthlyRevenue * 0.12;
  const newMonthlyRevenue = currentMonthlyRevenue + estimatedBoost;
  const annualBoost = estimatedBoost * 12;

  return (
    <section className="py-24 relative bg-zinc-950 border-y border-zinc-900">
      <div className="container max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 mb-3">
            <Calculator className="w-3.5 h-3.5" /> Dynamic ROI Simulator
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Calculate your revenue expansion
          </h2>
          <p className="mt-3 text-zinc-400 text-sm md:text-base">
            See how much additional revenue automated dynamic pricing and direct bookings can unlock for your property.
          </p>
        </div>

        {/* Widget Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-zinc-900/60 border border-zinc-800 p-6 md:p-8 rounded-3xl backdrop-blur-xl shadow-2xl shadow-indigo-500/5">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            {/* Slider 1: Total Rooms */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <Building className="w-4 h-4 text-indigo-400" /> Total Rooms / Units
                </label>
                <span className="text-base font-bold text-white font-mono">{rooms} rooms</span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Slider 2: Average Daily Rate (ADR) */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-400" /> Average Daily Rate (ADR)
                </label>
                <span className="text-base font-bold text-white font-mono">${avgRate} / night</span>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={avgRate}
                onChange={(e) => setAvgRate(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Slider 3: Current Occupancy Rate */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-purple-400" /> Current Occupancy Rate
                </label>
                <span className="text-base font-bold text-white font-mono">{occupancy}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="95"
                step="5"
                value={occupancy}
                onChange={(e) => setOccupancy(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>

          {/* Output Display Column (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950/80 via-zinc-900 to-zinc-950 border border-indigo-500/30 p-6 rounded-2xl flex flex-col justify-between text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold">
                Projected Annual Uplift
              </span>
              <motion.div
                key={annualBoost}
                initial={{ scale: 0.95, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl md:text-5xl font-extrabold text-white mt-2 font-mono"
              >
                +${Math.round(annualBoost).toLocaleString()}
              </motion.div>
              <p className="text-xs text-zinc-400 mt-2">
                Based on an estimated 12% revenue increase through dynamic pricing and OTA commission savings.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Current Monthly Revenue:</span>
                <span className="text-zinc-200 font-mono font-medium">${Math.round(currentMonthlyRevenue).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Projected Monthly Revenue:</span>
                <span className="text-emerald-400 font-mono font-bold">${Math.round(newMonthlyRevenue).toLocaleString()}</span>
              </div>
            </div>

            <NavLink
              to="/demo"
              className="mt-6 w-full py-3 rounded-xl font-semibold text-xs text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20"
            >
              Claim Your Yield Boost <ArrowUpRight className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}