import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import { MdRefresh } from "react-icons/md";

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
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d9ff]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/2 left-1/4 w-96 h-96 bg-[#ff6b35]/15 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl space-y-12">
        {/* Header */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#ff6b35]/30 bg-[#ff6b35]/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#ff6b35] opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6b35]" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#ff6b35]">Algorithm</p>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-[#f0f2f5]">
            FCFS <span className="bg-gradient-to-r from-[#00d9ff] to-[#ff6b35] text-transparent bg-clip-text">Scheduler</span>
          </h1>

          <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto">
            First Come First Served (FCFS) CPU scheduling algorithm simulator. Input process details and see how they're scheduled.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <motion.div
            className="rounded-2xl border border-[#1e3a5f] bg-[#0f172a]/50 backdrop-blur p-8 space-y-6"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-[#f0f2f5]">Process Input</h2>

            <div className="space-y-4">
              {processes.map((process, index) => (
                <motion.div
                  key={process.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-lg border border-[#1e3a5f] bg-[#0f172a] p-4 space-y-3"
                >
                  <h3 className="text-sm font-bold text-[#00d9ff]">
                    Process {process.id}
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#94a3b8] mb-2">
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
                        className="w-full rounded-lg border border-[#1e3a5f] bg-[#0a0e27] px-3 py-2 text-[#f0f2f5] focus:border-[#00d9ff] focus:outline-none"
                        min="0"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#94a3b8] mb-2">
                        Burst Time
                      </label>
                      <input
                        type="number"
                        value={process.burstTime}
                        onChange={(e) =>
                          handleInputChange(process.id, "burstTime", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#1e3a5f] bg-[#0a0e27] px-3 py-2 text-[#f0f2f5] focus:border-[#00d9ff] focus:outline-none"
                        min="1"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={calculateFCFS}
                disabled={executing}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#00d9ff] bg-gradient-to-r from-[#00d9ff] to-[#00d9ff]/80 px-6 py-3 text-sm font-bold text-[#0a0e27] shadow-lg shadow-[#00d9ff]/40 transition-all hover:shadow-xl hover:shadow-[#00d9ff]/60 disabled:opacity-50"
              >
                <FiPlay className="w-5 h-5" />
                {executing ? "Calculating..." : "Run FCFS"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={reset}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#ff6b35] bg-[#ff6b35]/10 px-6 py-3 text-sm font-bold text-[#ff6b35] transition-all hover:bg-[#ff6b35]/20"
              >
                <MdRefresh className="w-5 h-5" />
                Reset
              </motion.button>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            className="rounded-2xl border border-[#1e3a5f] bg-[#0f172a]/50 backdrop-blur p-8 space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-[#f0f2f5]">Results</h2>

            {results ? (
              <div className="space-y-6">
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-lg border border-[#00d9ff]/30 bg-[#00d9ff]/5 p-4 text-center"
                  >
                    <p className="text-xs font-semibold text-[#94a3b8] mb-1">
                      Avg Wait
                    </p>
                    <p className="text-2xl font-bold text-[#00d9ff]">
                      {results.avgWaitTime}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-lg border border-[#ff6b35]/30 bg-[#ff6b35]/5 p-4 text-center"
                  >
                    <p className="text-xs font-semibold text-[#94a3b8] mb-1">
                      Avg Turnaround
                    </p>
                    <p className="text-2xl font-bold text-[#ff6b35]">
                      {results.avgTurnAroundTime}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-lg border border-[#cbd5e1]/30 bg-[#cbd5e1]/5 p-4 text-center"
                  >
                    <p className="text-xs font-semibold text-[#94a3b8] mb-1">
                      Total Time
                    </p>
                    <p className="text-2xl font-bold text-[#cbd5e1]">
                      {results.totalTime}
                    </p>
                  </motion.div>
                </div>

                {/* Process Details */}
                <div className="space-y-2">
                  {results.processes.map((process, index) => (
                    <motion.div
                      key={process.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="rounded-lg border border-[#1e3a5f] bg-[#0f172a] p-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-[#00d9ff]">P{process.id}</span>
                        <span className="text-xs text-[#94a3b8]">
                          [{process.startTime} - {process.endTime}]
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-[#cbd5e1]">
                        <div>Wait: <span className="text-[#ff6b35]">{process.waitTime}</span></div>
                        <div>TAT: <span className="text-[#00d9ff]">{process.turnAroundTime}</span></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-center py-12">
                <p className="text-[#94a3b8]">
                  Configure processes and click "Run FCFS" to see results
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Gantt Chart */}
        {results && (
          <motion.div
            className="rounded-2xl border border-[#1e3a5f] bg-[#0f172a]/50 backdrop-blur p-8 space-y-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-[#f0f2f5]">Gantt Chart</h2>

            <div className="overflow-x-auto">
              <div className="flex h-16 gap-1 min-w-min pb-4">
                {results.processes.map((process) => (
                  <motion.div
                    key={process.id}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: process.id * 0.2 }}
                    style={{
                      width: `${process.burstTime * 40}px`,
                    }}
                    className="rounded-lg border border-[#1e3a5f] bg-gradient-to-r from-[#00d9ff]/20 to-[#ff6b35]/20 flex items-center justify-center font-bold text-[#f0f2f5] hover:shadow-lg hover:shadow-[#00d9ff]/30 transition-all"
                  >
                    P{process.id}
                  </motion.div>
                ))}
              </div>

              {/* Timeline */}
              <div className="flex h-8 gap-1 items-end">
                {Array.from(
                  { length: results.totalTime + 1 },
                  (_, i) => i
                ).map((time) => (
                  <div key={time} className="text-xs text-[#94a3b8]" style={{ width: "40px" }}>
                    {time}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FCFS;
