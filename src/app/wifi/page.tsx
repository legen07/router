"use client";

import { useRouterStore } from "@/store/router";
import { Card, Button, Input, Select } from "@/components/ui";
import { Wifi, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function WiFiSettings() {
  const { wifiSettings, updateWiFiSettings } = useRouterStore();
  const [isEditMode, setIsEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(wifiSettings);

  const handleSave = () => {
    updateWiFiSettings(formData);
    setIsEditMode(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          WiFi Settings
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Configure your WiFi network, security, and authentication
        </p>
      </div>

      {/* Network Configuration */}
      <Card
        title="Network Configuration"
        icon={<Wifi className="w-6 h-6 text-blue-500" />}
      >
        <div className="space-y-6">
          {/* SSID */}
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-white">
              Network Name (SSID)
            </label>
            {isEditMode ? (
              <Input
                value={formData.ssid}
                onChange={(e) =>
                  setFormData({ ...formData, ssid: e.target.value })
                }
                className="mt-2"
                placeholder="Enter network name"
              />
            ) : (
              <p className="mt-2 text-slate-600 dark:text-slate-400 font-mono">
                {wifiSettings.ssid}
              </p>
            )}
          </div>

          {/* Security Mode */}
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-white">
              Security Mode
            </label>
            {isEditMode ? (
              <Select
                value={formData.securityMode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    securityMode: e.target.value as any,
                  })
                }
                options={[
                  { value: "WPA2-PSK(AES)", label: "WPA2-PSK(AES)" },
                  { value: "WPA3", label: "WPA3" },
                  { value: "WPA2/WPA3", label: "WPA2/WPA3" },
                  { value: "Open", label: "Open (Not Recommended)" },
                ]}
                className="mt-2"
              />
            ) : (
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                {wifiSettings.securityMode}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-white">
              Password
            </label>
            {isEditMode ? (
              <div className="mt-2 flex gap-2">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Enter password"
                  className="flex-1"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-slate-600" />
                  ) : (
                    <Eye className="w-5 h-5 text-slate-600" />
                  )}
                </button>
              </div>
            ) : (
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                ••••••••••
              </p>
            )}
          </div>

          {/* Channel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-900 dark:text-white">
                Channel
              </label>
              {isEditMode ? (
                <Select
                  value={formData.channel.toString()}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      channel: parseInt(e.target.value),
                    })
                  }
                  options={Array.from({ length: 13 }, (_, i) => ({
                    value: (i + 1).toString(),
                    label: `Channel ${i + 1}`,
                  }))}
                  className="mt-2"
                />
              ) : (
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  Channel {wifiSettings.channel}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-900 dark:text-white">
                Bandwidth
              </label>
              {isEditMode ? (
                <Select
                  value={formData.bandwidth}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bandwidth: e.target.value as any,
                    })
                  }
                  options={[
                    { value: "20MHz", label: "20 MHz" },
                    { value: "40MHz", label: "40 MHz" },
                    { value: "80MHz", label: "80 MHz" },
                    { value: "160MHz", label: "160 MHz" },
                  ]}
                  className="mt-2"
                />
              ) : (
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  {wifiSettings.bandwidth}
                </p>
              )}
            </div>
          </div>

          {/* Frequency */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-900 dark:text-white">
                Frequency
              </label>
              {isEditMode ? (
                <Select
                  value={formData.frequency}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      frequency: e.target.value as any,
                    })
                  }
                  options={[
                    { value: "2.4GHz", label: "2.4 GHz" },
                    { value: "5GHz", label: "5 GHz" },
                    { value: "6GHz", label: "6 GHz" },
                  ]}
                  className="mt-2"
                />
              ) : (
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  {wifiSettings.frequency}
                </p>
              )}
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={
                    isEditMode ? formData.isHidden : wifiSettings.isHidden
                  }
                  onChange={(e) =>
                    isEditMode &&
                    setFormData({ ...formData, isHidden: e.target.checked })
                  }
                  disabled={!isEditMode}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Hide Network (SSID)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          {isEditMode ? (
            <>
              <Button variant="primary" onClick={handleSave}>
                Save Changes
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setFormData(wifiSettings);
                  setIsEditMode(false);
                }}
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={() => setIsEditMode(true)}>
              Edit Settings
            </Button>
          )}
        </div>
      </Card>

      {/* Security Information */}
      <Card
        title="Security Information"
        icon={<Wifi className="w-6 h-6 text-green-500" />}
      >
        <div className="space-y-4">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="font-medium text-green-900 dark:text-green-300 mb-2">
              Recommended Security
            </h4>
            <p className="text-sm text-green-700 dark:text-green-400">
              WPA3 or WPA2/WPA3 mixed mode provides the best security for modern
              devices while maintaining compatibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
              <h5 className="font-medium text-slate-900 dark:text-white mb-2">
                Current Configuration
              </h5>
              <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                <li>✓ Security: {wifiSettings.securityMode}</li>
                <li>✓ Frequency: {wifiSettings.frequency}</li>
                <li>✓ Channel: {wifiSettings.channel}</li>
                <li>✓ Bandwidth: {wifiSettings.bandwidth}</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <h5 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
                Tips for Best Performance
              </h5>
              <ul className="text-sm space-y-1 text-blue-700 dark:text-blue-400">
                <li>• Use 5GHz for better speeds</li>
                <li>• Use 2.4GHz for better range</li>
                <li>• Avoid overlapping channels</li>
                <li>• Use WPA3 for new devices</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
