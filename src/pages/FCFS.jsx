import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPlay, FiReset } from "react-icons/fi";

const FCFS = () => {
  const [processes, setProcesses] = useState([
    { id: 1, arrivalTime: 0, burstTime: 8, completed: false, startTime: null, endTime: null },
    { id: 2, arrivalTime: 1, burstTime: 4, completed: false, startTime: null, endTime: null },
    { id: 3, arrivalTime: 2, burstTime: 2, completed: false, startTime: null, endTime: null },
  ]);

  const [executing, setExecuting] = useState(false);
  const [results, setResults] = useState(null);

  const calculateFCFS = () => {
    setExecuting(true);
    const sorted = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    const results = [];
    let currentTime = 0;

    sorted.forEach((process) => {
      const startTime = Math.max(currentTime, process.arrivalTime);
      const endTime = startTime + process.burstTime;
      const waitTime = startTime - process.arrivalTime;
      const turnAroundTime = endTime - process.arrivalTime;

      results.push({
        ...process,
        startTime,
        endTime,
        waitTime,
        turnAroundTime,
      });

      currentTime = endTime;
    });

    const avgWaitTime =
      results.reduce((sum, p) => sum + p.waitTime, 0) / results.length;
    const avgTurnAroundTime =
      results.reduce((sum, p) => sum + p.turnAroundTime, 0) / results.length;

    setResults({
      processes: results,
      avgWaitTime: avgWaitTime.toFixed(2),
      avgTurnAroundTime: avgTurnAroundTime.toFixed(2),
      totalTime: Math.max(...results.map((p) => p.endTime)),
    });

    setTimeout(() => setExecuting(false), 1500);
  };

  const reset = () => {
    setProcesses([
      { id: 1, arrivalTime: 0, burstTime: 8, completed: false, startTime: null, endTime: null },
      { id: 2, arrivalTime: 1, burstTime: 4, completed: false, startTime: null, endTime: null },
      { id: 3, arrivalTime: 2, burstTime: 2, completed: false, startTime: null, endTime: null },
    ]);
    setResults(null);
  };

  const handleInputChange = (id, field, value) => {
    setProcesses(
      processes.map((p) =>
        p.id === id ? { ...p, [field]: parseInt(value) || 0 } : p
      )
    );
  };

  return (
    <section className="relative px-6 py-24 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-[#DC143C]/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-[#E63946]/15 rounded-full blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl space-y-16">
        {/* Header */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#DC143C]/40 bg-[#DC143C]/10 px-5 py-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#DC143C] opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#DC143C]" />
            </span>
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC143C]">CPU Algorithm</p>
          </div>

          <h1 className="text-6xl sm:text-7xl font-black text-[#fef5f5] tracking-tight">
            FCFS <span className="bg-gradient-to-r from-[#DC143C] via-[#E63946] to-[#B01030] text-transparent bg-clip-text">Scheduler</span>
          </h1>

          <p className="text-lg text-[#c9a9a9] max-w-3xl mx-auto leading-relaxed">
            First Come First Served scheduling algorithm simulator. Configure processes and visualize how they're scheduled in real-time.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          {/* Input Section - Modern Dark Red Design */}
          <motion.div
            className="rounded-3xl border-2 border-[#DC143C]/70 bg-gradient-to-br from-[#6a3a3a]/40 via-[#3c1414]/60 to-[#1a0f0f] backdrop-blur-2xl p-10 space-y-8 shadow-2xl shadow-[#DC143C]/20 relative overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#DC143C]/10 rounded-full blur-3xl" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-12 bg-gradient-to-b from-[#DC143C] via-[#E63946] to-[#B01030] rounded-full shadow-lg shadow-[#DC143C]/50" />
                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#DC143C] to-[#E63946]">
                  Process Config
                </h2>
              </div>
              <p className="text-sm text-[#c9a9a9] ml-6">Configure arrival and burst times</p>
            </div>

            <div className="relative space-y-3 max-h-96 overflow-y-auto pr-3">
              {processes.map((process, index) => (
                <motion.div
                  key={process.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.12 }}
                  className="group rounded-2xl border-2 border-[#DC143C]/50 bg-gradient-to-br from-[#DC143C]/20 via-[#E63946]/10 to-transparent hover:border-[#DC143C]/90 backdrop-blur-sm p-6 space-y-4 transition-all duration-300 hover:shadow-2xl hover:shadow-[#DC143C]/40 hover:scale-102"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DC143C] to-[#E63946] flex items-center justify-center text-white font-black text-lg shadow-lg shadow-[#DC143C]/50">
                        {process.id}
                      </div>
                      <div>
                        <h3 className="font-black text-[#fef5f5] text-lg">Process {process.id}</h3>
                        <p className="text-xs text-[#c9a9a9]">Configuration</p>
                      </div>
                    </div>
                    <div className="text-xs px-4 py-1.5 rounded-full bg-[#DC143C]/30 border-2 border-[#DC143C]/70 text-[#fef5f5] font-bold tracking-wider">
                      P{process.id}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2.5">
                      <label className="block text-xs font-black text-[#E63946] uppercase tracking-widest">
                        Arrival Time
                      </label>
                      <input
                        type="number"
                        value={process.arrivalTime}
                        onChange={(e) =>
                          handleInputChange(
                            process.id,
                            "arrivalTime",
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border-2 border-[#DC143C]/50 bg-[#1a0f0f]/80 px-4 py-3 text-[#fef5f5] font-bold text-lg focus:border-[#DC143C] focus:outline-none focus:ring-2 focus:ring-[#DC143C]/60 focus:bg-[#2a1515] transition-all"
                        min="0"
                      />
                    </div>

                    <div className="space-y-2.5">
                      <label className="block text-xs font-black text-[#E63946] uppercase tracking-widest">
                        Burst Time
                      </label>
                      <input
                        type="number"
                        value={process.burstTime}
                        onChange={(e) =>
                          handleInputChange(process.id, "burstTime", e.target.value)
                        }
                        className="w-full rounded-xl border-2 border-[#DC143C]/50 bg-[#1a0f0f]/80 px-4 py-3 text-[#fef5f5] font-bold text-lg focus:border-[#DC143C] focus:outline-none focus:ring-2 focus:ring-[#DC143C]/60 focus:bg-[#2a1515] transition-all"
                        min="1"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="relative flex gap-4 pt-8 border-t-2 border-[#DC143C]/30">
              <motion.button
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.92 }}
                onClick={calculateFCFS}
                disabled={executing}
                className="flex-1 inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-[#DC143C] bg-gradient-to-br from-[#DC143C] via-[#E63946] to-[#B01030] px-8 py-5 text-lg font-black text-[#1a0f0f] shadow-2xl shadow-[#DC143C]/70 transition-all hover:shadow-[0_0_30px_#DC143C] disabled:opacity-50 disabled:scale-100 hover:-translate-y-1 uppercase tracking-wider"
              >
                <FiPlay className="w-7 h-7" />
                {executing ? "Executing..." : "Run FCFS"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.92 }}
                onClick={reset}
                className="flex-1 inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-[#DC143C]/60 bg-[#1a0f0f]/80 hover:bg-[#DC143C]/30 px-8 py-5 text-lg font-black text-[#DC143C] transition-all hover:border-[#DC143C] hover:shadow-2xl hover:shadow-[#DC143C]/40 hover:-translate-y-1 uppercase tracking-wider"
              >
                <FiReset className="w-7 h-7" />
                Reset All
              </motion.button>
            </div>
          </motion.div>

          {/* Results Section - Modern Dark Red Design */}
          <motion.div
            className="rounded-3xl border-2 border-[#E63946]/70 bg-gradient-to-br from-[#6a3a3a]/40 via-[#3c1414]/60 to-[#1a0f0f] backdrop-blur-2xl p-10 space-y-8 shadow-2xl shadow-[#E63946]/20 relative overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#E63946]/10 rounded-full blur-3xl" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-12 bg-gradient-to-b from-[#E63946] via-[#DC143C] to-[#B01030] rounded-full shadow-lg shadow-[#E63946]/50" />
                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#E63946] to-[#DC143C]">
                  Results
                </h2>
              </div>
              <p className="text-sm text-[#c9a9a9] ml-6">Scheduling metrics and analysis</p>
            </div>

            {results ? (
              <div className="space-y-6">
                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-xl border-2 border-[#DC143C]/50 bg-gradient-to-br from-[#DC143C]/25 to-[#E63946]/15 p-5 text-center hover:border-[#DC143C] hover:shadow-xl hover:shadow-[#DC143C]/40 transition-all cursor-pointer group"
                  >
                    <p className="text-xs font-bold text-[#E63946] mb-2 uppercase tracking-widest">Wait</p>
                    <p className="text-4xl font-black text-[#DC143C] group-hover:scale-110 transition-transform">
                      {results.avgWaitTime}
                    </p>
                    <p className="text-xs text-[#c9a9a9] mt-1">milliseconds</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-xl border-2 border-[#E63946]/50 bg-gradient-to-br from-[#E63946]/25 to-[#DC143C]/15 p-5 text-center hover:border-[#E63946] hover:shadow-xl hover:shadow-[#E63946]/40 transition-all cursor-pointer group"
                  >
                    <p className="text-xs font-bold text-[#DC143C] mb-2 uppercase tracking-widest">TAT</p>
                    <p className="text-4xl font-black text-[#E63946] group-hover:scale-110 transition-transform">
                      {results.avgTurnAroundTime}
                    </p>
                    <p className="text-xs text-[#c9a9a9] mt-1">milliseconds</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-xl border-2 border-[#fef5f5]/30 bg-gradient-to-br from-[#fef5f5]/10 to-[#c9a9a9]/5 p-5 text-center hover:border-[#fef5f5]/60 hover:shadow-xl hover:shadow-[#fef5f5]/20 transition-all cursor-pointer group"
                  >
                    <p className="text-xs font-bold text-[#fef5f5] mb-2 uppercase tracking-widest">Total</p>
                    <p className="text-4xl font-black text-[#fef5f5] group-hover:scale-110 transition-transform">
                      {results.totalTime}
                    </p>
                    <p className="text-xs text-[#c9a9a9] mt-1">milliseconds</p>
                  </motion.div>
                </div>

                {/* Process Details Table */}
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                  {results.processes.map((process, index) => (
                    <motion.div
                      key={process.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="rounded-lg border-2 border-[#DC143C]/30 bg-gradient-to-r from-[#DC143C]/10 to-[#E63946]/5 p-4 hover:border-[#DC143C]/70 hover:bg-[#DC143C]/15 transition-all group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-2xl text-[#DC143C]">P{process.id}</span>
                          <div className="h-1 w-12 bg-gradient-to-r from-[#DC143C] to-[#E63946] rounded-full" />
                        </div>
                        <span className="text-sm text-[#fef5f5] bg-[#DC143C]/30 px-4 py-1 rounded-lg font-bold border border-[#DC143C]/50">
                          {process.startTime} → {process.endTime}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between items-center bg-[#DC143C]/10 rounded-lg px-3 py-2">
                          <span className="text-[#c9a9a9] font-semibold">Wait:</span>
                          <span className="font-black text-[#DC143C]">{process.waitTime}</span>
                        </div>
                        <div className="flex justify-between items-center bg-[#E63946]/10 rounded-lg px-3 py-2">
                          <span className="text-[#c9a9a9] font-semibold">TAT:</span>
                          <span className="font-black text-[#E63946]">{process.turnAroundTime}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-center py-16">
                <div className="space-y-4">
                  <div className="text-6xl">⏱️</div>
                  <p className="text-[#fef5f5] font-bold text-lg">No Results Yet</p>
                  <p className="text-[#c9a9a9]">Configure processes and click Execute</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Gantt Chart - Modern Dark Red Design */}
        {results && (
          <motion.div
            className="rounded-3xl border-2 border-[#DC143C]/70 bg-gradient-to-br from-[#6a3a3a]/40 via-[#3c1414]/60 to-[#1a0f0f] backdrop-blur-2xl p-10 space-y-8 shadow-2xl shadow-[#DC143C]/20 relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#DC143C]/10 rounded-full blur-3xl" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-12 bg-gradient-to-b from-[#DC143C] via-[#E63946] to-[#B01030] rounded-full shadow-lg shadow-[#DC143C]/50" />
                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#DC143C] to-[#E63946]">
                  Gantt Chart
                </h2>
              </div>
              <p className="text-sm text-[#c9a9a9] ml-6">Visual timeline of process execution</p>
            </div>

            <div className="relative space-y-8">
              {/* Process Timeline */}
              <div className="overflow-x-auto rounded-2xl border-2 border-[#DC143C]/40 bg-[#1a0f0f]/80 p-8">
                <div className="flex h-28 gap-3 min-w-min">
                  {results.processes.map((process, index) => (
                    <motion.div
                      key={process.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: index * 0.2 }}
                      style={{
                        width: `${process.burstTime * 70}px`,
                      }}
                      className="relative rounded-2xl border-3 border-[#DC143C] bg-gradient-to-br from-[#DC143C] via-[#E63946] to-[#B01030] flex flex-col items-center justify-center font-black text-[#1a0f0f] hover:shadow-2xl hover:shadow-[#DC143C]/70 transition-all group transform hover:scale-110 hover:-translate-y-3"
                    >
                      <span className="text-3xl drop-shadow-lg">P{process.id}</span>
                      <span className="text-xs font-bold mt-2 opacity-90">{process.burstTime}ms</span>
                      <div className="absolute -bottom-10 text-xs font-bold text-[#DC143C] whitespace-nowrap">
                        [{process.startTime}, {process.endTime})
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Timeline Ruler */}
              <div className="overflow-x-auto">
                <div className="flex gap-0 min-w-min px-8">
                  {Array.from(
                    { length: results.totalTime + 1 },
                    (_, i) => i
                  ).map((time) => (
                    <div
                      key={time}
                      className="relative"
                      style={{ width: "70px" }}
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-4 bg-[#DC143C] shadow-lg shadow-[#DC143C]/50" />
                      <span className="text-sm font-black text-[#DC143C] absolute -top-8">
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 h-1.5 bg-gradient-to-r from-[#DC143C] via-[#E63946] to-[#B01030] rounded-full shadow-lg shadow-[#DC143C]/40" />
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border-2 border-[#DC143C]/50 bg-gradient-to-br from-[#DC143C]/20 to-[#E63946]/10 p-5 text-center hover:border-[#DC143C] hover:shadow-xl hover:shadow-[#DC143C]/40 transition-all group cursor-pointer"
                >
                  <p className="text-xs font-black text-[#E63946] mb-2 uppercase tracking-widest">Processes</p>
                  <p className="text-4xl font-black text-[#DC143C] group-hover:scale-110 transition-transform">
                    {results.processes.length}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="rounded-xl border-2 border-[#DC143C]/50 bg-gradient-to-br from-[#DC143C]/20 to-[#E63946]/10 p-5 text-center hover:border-[#DC143C] hover:shadow-xl hover:shadow-[#DC143C]/40 transition-all group cursor-pointer"
                >
                  <p className="text-xs font-black text-[#E63946] mb-2 uppercase tracking-widest">Duration</p>
                  <p className="text-4xl font-black text-[#DC143C] group-hover:scale-110 transition-transform">
                    {results.totalTime}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="rounded-xl border-2 border-[#E63946]/50 bg-gradient-to-br from-[#E63946]/20 to-[#DC143C]/10 p-5 text-center hover:border-[#E63946] hover:shadow-xl hover:shadow-[#E63946]/40 transition-all group cursor-pointer"
                >
                  <p className="text-xs font-black text-[#DC143C] mb-2 uppercase tracking-widest">Avg Wait</p>
                  <p className="text-4xl font-black text-[#E63946] group-hover:scale-110 transition-transform">
                    {results.avgWaitTime}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="rounded-xl border-2 border-[#E63946]/50 bg-gradient-to-br from-[#E63946]/20 to-[#DC143C]/10 p-5 text-center hover:border-[#E63946] hover:shadow-xl hover:shadow-[#E63946]/40 transition-all group cursor-pointer"
                >
                  <p className="text-xs font-black text-[#DC143C] mb-2 uppercase tracking-widest">Avg TAT</p>
                  <p className="text-4xl font-black text-[#E63946] group-hover:scale-110 transition-transform">
                    {results.avgTurnAroundTime}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FCFS;
