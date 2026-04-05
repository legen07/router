"use client";

import { useRouterStore } from "@/store/router";
import { Card, Button, Badge, Input, Select } from "@/components/ui";
import { Settings, AlertCircle, CheckCircle, RotateCw } from "lucide-react";
import { useState } from "react";

export default function SystemSettings() {
  const { systemSettings, updateSystemSettings } = useRouterStore();
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState(systemSettings);

  const handleSave = () => {
    updateSystemSettings(formData);
    setIsEditMode(false);
  };

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days} days, ${hours} hours, ${minutes} minutes`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          System Settings
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Configure router system settings, firmware, and maintenance
        </p>
      </div>

      {/* Device Information */}
      <Card
        title="Device Information"
        icon={<Settings className="w-6 h-6 text-blue-500" />}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Device Name
              </p>
              {isEditMode ? (
                <Input
                  value={formData.deviceName}
                  onChange={(e) =>
                    setFormData({ ...formData, deviceName: e.target.value })
                  }
                  className="mt-2"
                />
              ) : (
                <p className="text-lg font-semibold text-slate-900 dark:text-white mt-2">
                  {systemSettings.deviceName}
                </p>
              )}
            </div>

            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Device Type
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white mt-2">
                Router Pro
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Hardware Version
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white mt-2">
                {systemSettings.hardwareVersion}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Serial Number
              </p>
              <code className="text-lg font-mono text-slate-900 dark:text-white mt-2">
                SN-12345-ABC
              </code>
            </div>
          </div>
        </div>
      </Card>

      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          title="CPU Usage"
          icon={<Settings className="w-6 h-6 text-orange-500" />}
        >
          <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">
            {systemSettings.cpuUsage}%
          </p>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-3">
            <div
              className="bg-orange-500 h-2 rounded-full"
              style={{ width: `${systemSettings.cpuUsage}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Normal
          </p>
        </Card>

        <Card
          title="Memory Usage"
          icon={<Settings className="w-6 h-6 text-blue-500" />}
        >
          <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
            {systemSettings.memoryUsage}%
          </p>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-3">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${systemSettings.memoryUsage}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Healthy
          </p>
        </Card>

        <Card
          title="Uptime"
          icon={<CheckCircle className="w-6 h-6 text-green-500" />}
        >
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {Math.floor(systemSettings.uptime / 86400)} days
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">
            {formatUptime(systemSettings.uptime)}
          </p>
        </Card>
      </div>

      {/* Firmware */}
      <Card
        title="Firmware"
        icon={<Settings className="w-6 h-6 text-purple-500" />}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Firmware Version
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {systemSettings.firmwareVersion}
              </p>
            </div>
            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={systemSettings.autoUpdate}
                  readOnly
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Automatic Updates
                </span>
              </label>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                Automatically update firmware when available
              </p>
            </div>

            <div>
              <Button variant="primary" size="sm" className="w-full">
                Check for Updates
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* System Configuration */}
      <Card
        title="System Configuration"
        icon={<Settings className="w-6 h-6 text-slate-500" />}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Timezone"
              value={formData.timezone}
              onChange={(e) =>
                setFormData({ ...formData, timezone: e.target.value })
              }
              options={[
                { value: "UTC", label: "UTC" },
                { value: "EST", label: "Eastern Time" },
                { value: "CST", label: "Central Time" },
                { value: "MST", label: "Mountain Time" },
                { value: "PST", label: "Pacific Time" },
              ]}
              disabled={!isEditMode}
            />

            <Input
              label="NTP Server"
              value={formData.ntpServer}
              onChange={(e) =>
                setFormData({ ...formData, ntpServer: e.target.value })
              }
              disabled={!isEditMode}
              placeholder="time.google.com"
            />
          </div>

          {!isEditMode && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsEditMode(true)}
            >
              Edit Settings
            </Button>
          )}

          {isEditMode && (
            <div className="flex gap-2">
              <Button variant="primary" size="sm" onClick={handleSave}>
                Save Changes
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setFormData(systemSettings);
                  setIsEditMode(false);
                }}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Scheduled Restart */}
      <Card
        title="Scheduled Restart"
        icon={<RotateCw className="w-6 h-6 text-red-500" />}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white">
                Auto Restart
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {systemSettings.restartSchedule.enabled
                  ? `Enabled - Restarts at ${systemSettings.restartSchedule.time} daily`
                  : "Disabled"}
              </p>
            </div>
            <Badge
              variant={
                systemSettings.restartSchedule.enabled ? "success" : "error"
              }
            >
              {systemSettings.restartSchedule.enabled ? "Enabled" : "Disabled"}
            </Badge>
          </div>

          <Button variant="secondary" size="sm" className="w-full">
            Configure Schedule
          </Button>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <Button variant="danger" size="sm">
              Restart Router Now
            </Button>
            <Button variant="secondary" size="sm">
              Reset to Factory Settings
            </Button>
          </div>
        </div>
      </Card>

      {/* System Backup & Restore */}
      <Card
        title="Backup & Restore"
        icon={<Settings className="w-6 h-6 text-blue-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
              Backup Settings
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
              Export your router configuration to a file
            </p>
            <Button variant="primary" size="sm" className="w-full">
              Backup Now
            </Button>
          </div>

          <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <h4 className="font-medium text-purple-900 dark:text-purple-300 mb-2">
              Restore Settings
            </h4>
            <p className="text-sm text-purple-700 dark:text-purple-400 mb-3">
              Restore your router from a backup file
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              Restore from File
            </Button>
          </div>
        </div>
      </Card>

      {/* System Logs */}
      <Card
        title="System Logs"
        icon={<AlertCircle className="w-6 h-6 text-yellow-500" />}
      >
        <div className="space-y-2 max-h-64 overflow-y-auto bg-slate-900 dark:bg-slate-950 rounded-lg p-4 font-mono text-sm text-slate-300">
          <div>[2026-03-26 10:23:45] System started successfully</div>
          <div>[2026-03-26 10:24:12] All devices connected</div>
          <div>[2026-03-26 10:45:00] Firmware check completed - up to date</div>
          <div>[2026-03-26 11:02:30] Network statistics updated</div>
          <div>[2026-03-26 11:15:45] Scheduled backup completed</div>
          <div className="text-green-400">
            [2026-03-26 11:30:00] All systems operational
          </div>
        </div>
        <Button variant="secondary" size="sm" className="w-full mt-3">
          View Full Logs
        </Button>
      </Card>
    </div>
  );
}
