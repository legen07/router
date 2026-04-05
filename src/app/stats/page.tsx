"use client";

import { useRouterStore } from "@/store/router";
import { Card, Badge } from "@/components/ui";
import { BarChart3, TrendingUp, TrendingDown, Activity } from "lucide-react";
import { useState, useEffect } from "react";

export default function NetworkStats() {
  const { connectionStats } = useRouterStore();
  const [animatedValues, setAnimatedValues] = useState(connectionStats);

  useEffect(() => {
    setAnimatedValues(connectionStats);
  }, [connectionStats]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatSeconds = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  const packetLossPercentage =
    connectionStats.packetsSent > 0
      ? (
          (connectionStats.packetsLost / connectionStats.packetsSent) *
          100
        ).toFixed(2)
      : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Network Statistics
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Monitor real-time network performance and data usage
        </p>
      </div>

      {/* Speed Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card
          title="Download Speed"
          icon={<TrendingDown className="w-6 h-6 text-green-500" />}
        >
          <div className="space-y-4">
            <div>
              <p className="text-5xl font-bold text-green-600 dark:text-green-400">
                {animatedValues.downloadSpeed.toFixed(1)}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Mbps</p>
            </div>

            {/* Speed Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min((animatedValues.downloadSpeed / 100) * 100, 100)}%`,
                }}
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Peak: 100 Mbps | Average:{" "}
              {animatedValues.downloadSpeed.toFixed(1)} Mbps
            </p>
          </div>
        </Card>

        <Card
          title="Upload Speed"
          icon={<TrendingUp className="w-6 h-6 text-blue-500" />}
        >
          <div className="space-y-4">
            <div>
              <p className="text-5xl font-bold text-blue-600 dark:text-blue-400">
                {animatedValues.uploadSpeed.toFixed(1)}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Mbps</p>
            </div>

            {/* Speed Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min((animatedValues.uploadSpeed / 100) * 100, 100)}%`,
                }}
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Peak: 100 Mbps | Average: {animatedValues.uploadSpeed.toFixed(1)}{" "}
              Mbps
            </p>
          </div>
        </Card>
      </div>

      {/* Connection Quality */}
      <Card
        title="Connection Quality"
        icon={<Activity className="w-6 h-6 text-purple-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Latency
              </p>
              <Badge variant="default">{animatedValues.latency}ms</Badge>
            </div>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {animatedValues.latency}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Lower is better
            </p>
          </div>

          <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Packet Loss
              </p>
              <Badge variant="error">{packetLossPercentage}%</Badge>
            </div>
            <p className="text-3xl font-bold text-red-600 dark:text-red-400">
              {connectionStats.packetsLost}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Lost packets
            </p>
          </div>

          <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Uptime
              </p>
              <Badge variant="success">Online</Badge>
            </div>
            <p className="text-xl font-bold text-green-600 dark:text-green-400">
              {formatSeconds(animatedValues.connectedTime)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Connected time
            </p>
          </div>
        </div>
      </Card>

      {/* Data Usage */}
      <Card
        title="Data Usage"
        icon={<BarChart3 className="w-6 h-6 text-orange-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white mb-4">
              Download
            </h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Total Data
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {formatBytes(animatedValues.receivedData * 1024 * 1024)}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: "65%" }}
                  />
                </div>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Packets: {animatedValues.packetsReceived.toLocaleString()}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-slate-900 dark:text-white mb-4">
              Upload
            </h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Total Data
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {formatBytes(animatedValues.sentData * 1024 * 1024)}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: "35%" }}
                  />
                </div>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Packets: {animatedValues.packetsSent.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Detailed Metrics Table */}
      <Card
        title="Detailed Metrics"
        icon={<BarChart3 className="w-6 h-6 text-slate-500" />}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-3 font-medium text-slate-900 dark:text-white">
                  Metric
                </th>
                <th className="text-right py-3 font-medium text-slate-900 dark:text-white">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  Download Speed
                </td>
                <td className="text-right text-slate-900 dark:text-white font-medium">
                  {animatedValues.downloadSpeed.toFixed(2)} Mbps
                </td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  Upload Speed
                </td>
                <td className="text-right text-slate-900 dark:text-white font-medium">
                  {animatedValues.uploadSpeed.toFixed(2)} Mbps
                </td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  Latency (Ping)
                </td>
                <td className="text-right text-slate-900 dark:text-white font-medium">
                  {animatedValues.latency} ms
                </td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  Packets Lost
                </td>
                <td className="text-right text-slate-900 dark:text-white font-medium">
                  {animatedValues.packetsLost} of{" "}
                  {animatedValues.packetsSent.toLocaleString()}
                </td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  Data Received
                </td>
                <td className="text-right text-slate-900 dark:text-white font-medium">
                  {formatBytes(animatedValues.receivedData * 1024 * 1024)}
                </td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  Data Sent
                </td>
                <td className="text-right text-slate-900 dark:text-white font-medium">
                  {formatBytes(animatedValues.sentData * 1024 * 1024)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
