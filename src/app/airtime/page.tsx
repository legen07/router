"use client";

import { useRouterStore } from "@/store/router";
import { Card, Button, Badge } from "@/components/ui";
import { Zap, Phone, MessageSquare, Archive } from "lucide-react";

export default function Airtime() {
  const { airtimeInfo } = useRouterStore();

  const getBalanceColor = (balance: number) => {
    if (balance > 50) return "text-green-600 dark:text-green-400";
    if (balance > 20) return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  const getDataColor = (remaining: number) => {
    if (remaining > 10) return "text-green-600 dark:text-green-400";
    if (remaining > 5) return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Airtime & Services
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Manage your mobile airtime, data bundles, and services
        </p>
      </div>

      {/* Account Summary */}
      <Card
        title="Account Summary"
        icon={<Zap className="w-6 h-6 text-yellow-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Provider
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {airtimeInfo.provider}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Current Plan
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {airtimeInfo.bundlePlan}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Expiry Date
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {new Date(airtimeInfo.expiryDate).toLocaleDateString()}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
            <p className="text-sm text-slate-600 dark:text-slate-400">Status</p>
            <Badge variant="success">Active</Badge>
          </div>
        </div>
      </Card>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Account Balance */}
        <Card
          title="Account Balance"
          icon={<Zap className="w-6 h-6 text-orange-500" />}
        >
          <div className="space-y-4">
            <div>
              <p
                className={`text-5xl font-bold ${getBalanceColor(airtimeInfo.balance)}`}
              >
                {airtimeInfo.currency} {airtimeInfo.balance.toFixed(2)}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Available balance in your account
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="primary" size="sm" className="flex-1">
                Top Up
              </Button>
              <Button variant="secondary" size="sm" className="flex-1">
                Transfer
              </Button>
            </div>
          </div>
        </Card>

        {/* Data Remaining */}
        <Card
          title="Data Remaining"
          icon={<Archive className="w-6 h-6 text-blue-500" />}
        >
          <div className="space-y-4">
            <div>
              <p
                className={`text-5xl font-bold ${getDataColor(airtimeInfo.dataRemaining)}`}
              >
                {airtimeInfo.dataRemaining}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                GB of data remaining
              </p>
            </div>

            {/* Data Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min((airtimeInfo.dataRemaining / 50) * 100, 100)}%`,
                }}
              />
            </div>

            <Button variant="primary" size="sm" className="w-full">
              Buy Data Bundle
            </Button>
          </div>
        </Card>
      </div>

      {/* Services */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Voice Minutes */}
        <Card
          title="Voice Minutes"
          icon={<Phone className="w-6 h-6 text-green-500" />}
        >
          <p className="text-4xl font-bold text-green-600 dark:text-green-400">
            {airtimeInfo.voiceMinutes}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Minutes remaining
          </p>
          <Button variant="secondary" size="sm" className="w-full mt-4">
            Buy Minutes
          </Button>
        </Card>

        {/* SMS Count */}
        <Card
          title="SMS Balance"
          icon={<MessageSquare className="w-6 h-6 text-purple-500" />}
        >
          <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
            {airtimeInfo.smsCount}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            SMS remaining
          </p>
          <Button variant="secondary" size="sm" className="w-full mt-4">
            Buy SMS
          </Button>
        </Card>

        {/* Notifications */}
        <Card
          title="Notifications"
          icon={<Zap className="w-6 h-6 text-yellow-500" />}
        >
          <div className="space-y-2">
            <Badge variant="warning">Low Data</Badge>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You have less than 10GB remaining
            </p>
            <Button variant="secondary" size="sm" className="w-full mt-2">
              View Alerts
            </Button>
          </div>
        </Card>
      </div>

      {/* Usage Statistics */}
      <Card
        title="Usage Statistics"
        icon={<Archive className="w-6 h-6 text-slate-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white mb-4">
              This Month
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Data Used
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {(50 - airtimeInfo.dataRemaining).toFixed(1)} GB
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Voice Used
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {500 - airtimeInfo.voiceMinutes} minutes
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  SMS Sent
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {100 - airtimeInfo.smsCount} SMS
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-slate-900 dark:text-white mb-4">
              Plan Details
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Plan Name
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {airtimeInfo.bundlePlan}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Renewal Date
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {new Date(airtimeInfo.expiryDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Auto-Renewal
                </span>
                <Badge variant="success">Enabled</Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Available Plans */}
      <Card
        title="Available Plans"
        icon={<Zap className="w-6 h-6 text-blue-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "Starter", data: "10GB", minPrice: 25, voiceMinutes: 100 },
            {
              name: "Standard",
              data: "50GB",
              minPrice: 50,
              voiceMinutes: 500,
              recommended: true,
            },
            {
              name: "Premium",
              data: "150GB",
              minPrice: 100,
              voiceMinutes: 1000,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`p-4 rounded-lg border-2 transition-all ${
                plan.recommended
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-slate-200 dark:border-slate-700"
              }`}
            >
              {plan.recommended && (
                <Badge variant="default" className="mb-2">
                  Recommended
                </Badge>
              )}
              <h4 className="font-semibold text-slate-900 dark:text-white">
                {plan.name}
              </h4>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                {plan.data}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                from {plan.minPrice} per month
              </p>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 space-y-1">
                <p>• {plan.voiceMinutes} voice minutes</p>
                <p>• Unlimited SMS</p>
              </div>
              <Button
                variant={plan.recommended ? "primary" : "secondary"}
                size="sm"
                className="w-full mt-4"
              >
                Select Plan
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
