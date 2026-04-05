"use client";

import { useRouterStore } from "@/store/router";
import { Card, Button, Badge } from "@/components/ui";
import { Smartphone, Trash2, Settings, Signal } from "lucide-react";

export default function ConnectedDevices() {
  const { connectedDevices, disconnectDevice } = useRouterStore();

  const getDeviceColor = (type: string) => {
    switch (type) {
      case "Mobile":
        return "bg-blue-100 dark:bg-blue-900/30";
      case "Laptop":
        return "bg-purple-100 dark:bg-purple-900/30";
      case "Tablet":
        return "bg-green-100 dark:bg-green-900/30";
      case "IoT":
        return "bg-orange-100 dark:bg-orange-900/30";
      default:
        return "bg-slate-100 dark:bg-slate-800";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Connected Devices
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          View and manage all devices connected to your network
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          title="Total Devices"
          icon={<Smartphone className="w-6 h-6 text-blue-500" />}
        >
          <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
            {connectedDevices.length}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Currently connected
          </p>
        </Card>

        <Card
          title="Average Signal"
          icon={<Signal className="w-6 h-6 text-green-500" />}
        >
          <p className="text-4xl font-bold text-green-600 dark:text-green-400">
            {(
              connectedDevices.reduce((sum, d) => sum + d.signalStrength, 0) /
                connectedDevices.length || 0
            ).toFixed(0)}
            %
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Signal strength
          </p>
        </Card>

        <Card
          title="Total Data"
          icon={<Smartphone className="w-6 h-6 text-orange-500" />}
        >
          <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">
            {connectedDevices
              .reduce((sum, d) => sum + d.downloadSpeed, 0)
              .toFixed(1)}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Mbps combined
          </p>
        </Card>
      </div>

      {/* Devices List */}
      {connectedDevices.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {connectedDevices.map((device) => (
            <Card key={device.id} className={getDeviceColor(device.type)}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Smartphone className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {device.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Connected{" "}
                        {new Date(device.connectionTime).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Type
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {device.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        IP Address
                      </p>
                      <code className="text-sm font-mono text-slate-900 dark:text-white">
                        {device.ipAddress}
                      </code>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Signal
                      </p>
                      <Badge variant="success">{device.signalStrength}%</Badge>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Speed
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        ↓ {device.downloadSpeed.toFixed(1)} Mbps
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    MAC:{" "}
                    <code className="font-mono text-slate-600 dark:text-slate-400">
                      {device.macAddress}
                    </code>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-blue-500"
                    aria-label="Device settings"
                  >
                    <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </button>
                  <button
                    onClick={() => disconnectDevice(device.id)}
                    className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-red-500"
                    aria-label={`Disconnect ${device.name}`}
                  >
                    <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <Smartphone className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            No Connected Devices
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Devices will appear here when they connect to your network
          </p>
        </Card>
      )}

      {/* Device Management Tips */}
      <Card
        title="Device Management Tips"
        icon={<Smartphone className="w-6 h-6 text-blue-500" />}
      >
        <div className="space-y-3 text-sm">
          <div className="flex gap-3">
            <span className="text-blue-500 font-bold flex-shrink-0">•</span>
            <p className="text-slate-600 dark:text-slate-400">
              Disconnect unused devices to improve network performance and
              security
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-blue-500 font-bold flex-shrink-0">•</span>
            <p className="text-slate-600 dark:text-slate-400">
              Monitor signal strength to identify devices that may need
              repositioning
            </p>
          </div>
          <div className="flex gap-3">
            <span className="text-blue-500 font-bold flex-shrink-0">•</span>
            <p className="text-slate-600 dark:text-slate-400">
              Check speed metrics to identify bandwidth-heavy applications
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
