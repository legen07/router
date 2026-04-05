"use client";

import { useRouterStore } from "@/store/router";
import { Card, Button, Badge, Input, Select } from "@/components/ui";
import { Shield, Plus, Trash2, Edit } from "lucide-react";
import { useState } from "react";

export default function Firewall() {
  const { firewall } = useRouterStore();
  const [isPortForwardingMode, setIsPortForwardingMode] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "",
    protocol: "Both" as const,
    externalPort: "",
    internalPort: "",
    internalIP: "",
  });

  const handleAddRule = () => {
    // Add new rule logic
    setNewRule({
      name: "",
      protocol: "Both",
      externalPort: "",
      internalPort: "",
      internalIP: "",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Firewall Settings
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Configure firewall rules, port forwarding, and security policies
        </p>
      </div>

      {/* Firewall Status */}
      <Card
        title="Firewall Status"
        icon={<Shield className="w-6 h-6 text-blue-500" />}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {firewall.enabled ? "Firewall Active" : "Firewall Disabled"}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {firewall.enabled
                ? "Your router is protected by the firewall"
                : "Firewall protection is currently disabled"}
            </p>
          </div>
          <Badge variant={firewall.enabled ? "success" : "error"}>
            {firewall.enabled ? "Active" : "Disabled"}
          </Badge>
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="primary" size="sm">
            {firewall.enabled ? "Disable" : "Enable"} Firewall
          </Button>
        </div>
      </Card>

      {/* Security Policies */}
      <Card
        title="Security Policies"
        icon={<Shield className="w-6 h-6 text-red-500" />}
      >
        <div className="space-y-4">
          {/* Unknown Devices */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white">
                Deny Unknown Devices
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Block connections from devices not in your approved list
              </p>
            </div>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={firewall.denyUnknownDevices}
                readOnly
                className="w-5 h-5 rounded"
              />
            </label>
          </div>

          {/* DMZ */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white">
                DMZ (Demilitarized Zone)
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                DMZ IP: {firewall.dmz || "Not configured"}
              </p>
            </div>
            <Button variant="secondary" size="sm">
              Configure
            </Button>
          </div>
        </div>
      </Card>

      {/* Port Forwarding */}
      <Card
        title="Port Forwarding"
        icon={<Shield className="w-6 h-6 text-orange-500" />}
      >
        <div className="space-y-4">
          {firewall.portForwarding.length > 0 ? (
            <div className="space-y-3">
              {firewall.portForwarding.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white">
                      {rule.name}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {rule.protocol} • Port {rule.externalPort} →{" "}
                      {rule.internalIP}:{rule.internalPort}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={rule.enabled ? "success" : "error"}>
                      {rule.enabled ? "Enabled" : "Disabled"}
                    </Badge>
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-600 dark:text-slate-400 text-center py-8">
              No port forwarding rules configured
            </p>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            {!isPortForwardingMode ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsPortForwardingMode(true)}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Port Forwarding Rule
              </Button>
            ) : (
              <div className="space-y-4">
                <h4 className="font-medium text-slate-900 dark:text-white">
                  New Port Forwarding Rule
                </h4>
                <Input
                  label="Rule Name"
                  placeholder="e.g., Web Server"
                  value={newRule.name}
                  onChange={(e) =>
                    setNewRule({ ...newRule, name: e.target.value })
                  }
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="External Port"
                    type="number"
                    placeholder="80"
                    value={newRule.externalPort}
                    onChange={(e) =>
                      setNewRule({ ...newRule, externalPort: e.target.value })
                    }
                  />
                  <Input
                    label="Internal Port"
                    type="number"
                    placeholder="8080"
                    value={newRule.internalPort}
                    onChange={(e) =>
                      setNewRule({ ...newRule, internalPort: e.target.value })
                    }
                  />
                </div>
                <Input
                  label="Internal IP Address"
                  placeholder="192.168.1.100"
                  value={newRule.internalIP}
                  onChange={(e) =>
                    setNewRule({ ...newRule, internalIP: e.target.value })
                  }
                />
                <Select
                  label="Protocol"
                  value={newRule.protocol}
                  onChange={(e) =>
                    setNewRule({ ...newRule, protocol: e.target.value as any })
                  }
                  options={[
                    { value: "TCP", label: "TCP" },
                    { value: "UDP", label: "UDP" },
                    { value: "Both", label: "Both (TCP & UDP)" },
                  ]}
                />
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" onClick={handleAddRule}>
                    Add Rule
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsPortForwardingMode(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Parental Controls */}
      <Card
        title="Parental Controls"
        icon={<Shield className="w-6 h-6 text-purple-500" />}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white">
                Parental Controls
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {firewall.parenalControls.enabled ? "Enabled" : "Disabled"} •
                Schedule: {firewall.parenalControls.startTime} -{" "}
                {firewall.parenalControls.endTime}
              </p>
            </div>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={firewall.parenalControls.enabled}
                readOnly
                className="w-5 h-5 rounded"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="secondary" size="sm" className="w-full">
              Configure Schedule
            </Button>
            <Button variant="secondary" size="sm" className="w-full">
              Manage Blocked Sites
            </Button>
          </div>

          {firewall.parenalControls.blockedSites.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <h5 className="font-medium text-slate-900 dark:text-white mb-2">
                Blocked Sites
              </h5>
              <div className="space-y-2">
                {firewall.parenalControls.blockedSites.map((site, idx) => (
                  <div
                    key={idx}
                    className="text-sm text-slate-600 dark:text-slate-400"
                  >
                    • {site}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Security Tips */}
      <Card
        title="Security Recommendations"
        icon={<Shield className="w-6 h-6 text-green-500" />}
      >
        <ul className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="text-green-500 font-bold flex-shrink-0">✓</span>
            <span className="text-slate-600 dark:text-slate-400">
              Keep firewall enabled for maximum protection
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-500 font-bold flex-shrink-0">✓</span>
            <span className="text-slate-600 dark:text-slate-400">
              Use strong, unique passwords for all devices
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-500 font-bold flex-shrink-0">✓</span>
            <span className="text-slate-600 dark:text-slate-400">
              Enable WPA3 security on your WiFi network
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-500 font-bold flex-shrink-0">✓</span>
            <span className="text-slate-600 dark:text-slate-400">
              Regularly update your router firmware
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-500 font-bold flex-shrink-0">✓</span>
            <span className="text-slate-600 dark:text-slate-400">
              Disable UPnP if you don't need it
            </span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
