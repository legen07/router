"use client";

import { useRouterStore } from "@/store/router";
import { Card, Badge, Button } from "@/components/ui";
import {
  Signal,
  Wifi,
  Smartphone,
  BarChart3,
  Router,
  Zap,
  Shield,
  Cloud,
} from "lucide-react";

export default function Dashboard() {
  const { connectionStatus, connectedDevices, connectionStats, airtimeInfo } =
    useRouterStore();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Manage and monitor your router's performance and settings
        </p>
      </div>

      {/* Connection Status Card */}
      <Card
        title="Connection Status"
        icon={<Signal className="w-6 h-6" />}
        className="border-2 border-green-200 dark:border-green-900/50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30">
                <Router className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Device Status
                </p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {connectionStatus.connected ? "Connected" : "Disconnected"}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Signal Strength:
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {connectionStatus.signal}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Network Type:
                </span>
                <Badge>{connectionStatus.networkType}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  IP Address:
                </span>
                <code className="text-sm font-mono text-blue-600 dark:text-blue-400">
                  {connectionStatus.ipAddress}
                </code>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-slate-900 dark:text-white mb-3">
              Recent Activity
            </h4>
            <div className="space-y-2 text-sm">
              <p className="text-slate-600 dark:text-slate-400">
                MAC:{" "}
                <code className="text-xs font-mono text-slate-500 dark:text-slate-500">
                  {connectionStatus.macAddress}
                </code>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Gateway:{" "}
                <code className="text-xs font-mono text-slate-500 dark:text-slate-500">
                  {connectionStatus.gateway}
                </code>
              </p>
              <div className="pt-2">
                <Button variant="secondary" size="sm" className="w-full">
                  Disconnect
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card
          title="Upload Speed"
          icon={<BarChart3 className="w-6 h-6 text-blue-500" />}
        >
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            {connectionStats.uploadSpeed.toFixed(1)}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Mbps</p>
        </Card>

        <Card
          title="Download Speed"
          icon={<Cloud className="w-6 h-6 text-green-500" />}
        >
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">
            {connectionStats.downloadSpeed.toFixed(1)}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Mbps</p>
        </Card>

        <Card
          title="Latency"
          icon={<Zap className="w-6 h-6 text-orange-500" />}
        >
          <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
            {connectionStats.latency}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">ms</p>
        </Card>

        <Card
          title="Connected Devices"
          icon={<Smartphone className="w-6 h-6 text-purple-500" />}
        >
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
            {connectedDevices.length}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Active</p>
        </Card>
      </div>

      {/* Connected Devices */}
      <Card title="Connected Devices" icon={<Smartphone className="w-6 h-6" />}>
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-3 px-4 font-medium text-slate-900 dark:text-white">
                  Device
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-900 dark:text-white">
                  IP Address
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-900 dark:text-white">
                  Signal
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-900 dark:text-white">
                  Speed
                </th>
              </tr>
            </thead>
            <tbody>
              {connectedDevices.map((device) => (
                <tr
                  key={device.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3 px-4 text-slate-900 dark:text-white font-medium">
                    {device.name}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                    <code className="text-xs font-mono">
                      {device.ipAddress}
                    </code>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant="success">{device.signalStrength}%</Badge>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                    ↓ {device.downloadSpeed.toFixed(1)} Mbps
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="WiFi" icon={<Wifi className="w-6 h-6 text-blue-500" />}>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Configure your WiFi network settings
          </p>
          <Button variant="primary" size="sm" className="w-full">
            Manage WiFi
          </Button>
        </Card>

        <Card
          title="Security"
          icon={<Shield className="w-6 h-6 text-red-500" />}
        >
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Manage firewall and security settings
          </p>
          <Button variant="primary" size="sm" className="w-full">
            Firewall Settings
          </Button>
        </Card>

        <Card
          title="System"
          icon={<Router className="w-6 h-6 text-green-500" />}
        >
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Manage router system settings
          </p>
          <Button variant="primary" size="sm" className="w-full">
            System Settings
          </Button>
        </Card>
      </div>

      {/* Airtime Info */}
      {airtimeInfo && (
        <Card
          title="Airtime Information"
          icon={<Zap className="w-6 h-6 text-yellow-500" />}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Provider
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {airtimeInfo.provider}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Balance
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {airtimeInfo.currency} {airtimeInfo.balance.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Data Remaining
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {airtimeInfo.dataRemaining} GB
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
