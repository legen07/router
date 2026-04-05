import { create } from "zustand";
import {
  RouterState,
  ConnectionStatus,
  WiFiSettings,
  ConnectedDevice,
  SystemSettings,
} from "@/types/router";

interface RouterStore extends RouterState {
  // Actions
  updateConnectionStatus: (status: Partial<ConnectionStatus>) => void;
  updateWiFiSettings: (settings: Partial<WiFiSettings>) => void;
  connectDevice: (device: ConnectedDevice) => void;
  disconnectDevice: (deviceId: string) => void;
  updateSystemSettings: (settings: Partial<SystemSettings>) => void;
  updateDeviceName: (name: string) => void;
  toggleDarkMode: () => void;
  resetToDefaults: () => void;
}

const initialState: RouterState = {
  connectionStatus: {
    connected: true,
    signal: 95,
    networkType: "5G",
    deviceName: "Router Pro",
    macAddress: "00:1A:2B:3C:4D:5E",
    ipAddress: "192.168.1.1",
    gateway: "192.168.1.1",
  },
  wifiSettings: {
    ssid: "Router-Network",
    securityMode: "WPA2/WPA3",
    password: "SecurePassword123!",
    channel: 6,
    bandwidth: "80MHz",
    frequency: "5GHz",
    isHidden: false,
  },
  connectedDevices: [
    {
      id: "1",
      name: "iPhone",
      macAddress: "00:1B:3C:4D:5E:6F",
      ipAddress: "192.168.1.5",
      type: "Mobile",
      signalStrength: 85,
      uploadSpeed: 15.2,
      downloadSpeed: 45.8,
      connectionTime: new Date(Date.now() - 3600000),
    },
    {
      id: "2",
      name: "MacBook Pro",
      macAddress: "00:2C:4D:5E:6F:7G",
      ipAddress: "192.168.1.10",
      type: "Laptop",
      signalStrength: 92,
      uploadSpeed: 25.4,
      downloadSpeed: 85.2,
      connectionTime: new Date(Date.now() - 7200000),
    },
  ],
  firewall: {
    enabled: true,
    denyUnknownDevices: false,
    portForwarding: [],
    dmz: null,
    parenalControls: {
      enabled: false,
      scheduledBlock: false,
      startTime: "22:00",
      endTime: "06:00",
      blockedSites: [],
    },
  },
  systemSettings: {
    deviceName: "Router Pro",
    firmwareVersion: "3.0.1",
    hardwareVersion: "RP-100",
    uptime: 604800,
    cpuUsage: 15,
    memoryUsage: 35,
    restartSchedule: {
      enabled: false,
      time: "02:00",
      days: [],
    },
    autoUpdate: true,
    timezone: "UTC",
    ntpServer: "time.google.com",
  },
  connectionStats: {
    uploadSpeed: 18.5,
    downloadSpeed: 65.3,
    sentData: 1524,
    receivedData: 4892,
    packetsSent: 1234567,
    packetsReceived: 4567890,
    packetsLost: 125,
    latency: 24,
    connectedTime: 604800,
  },
  airtimeInfo: {
    provider: "NetworkProvider",
    balance: 45.5,
    currency: "USD",
    bundlePlan: "Premium 50GB",
    dataRemaining: 28.5,
    expiryDate: "2026-04-26",
    voiceMinutes: 250,
    smsCount: 100,
  },
  isDarkMode: false,
};

export const useRouterStore = create<RouterStore>((set) => ({
  ...initialState,

  updateConnectionStatus: (status) =>
    set((state) => ({
      connectionStatus: { ...state.connectionStatus, ...status },
    })),

  updateWiFiSettings: (settings) =>
    set((state) => ({
      wifiSettings: { ...state.wifiSettings, ...settings },
    })),

  connectDevice: (device) =>
    set((state) => ({
      connectedDevices: [...state.connectedDevices, device],
    })),

  disconnectDevice: (deviceId) =>
    set((state) => ({
      connectedDevices: state.connectedDevices.filter((d) => d.id !== deviceId),
    })),

  updateSystemSettings: (settings) =>
    set((state) => ({
      systemSettings: { ...state.systemSettings, ...settings },
    })),

  updateDeviceName: (name) =>
    set((state) => ({
      connectionStatus: { ...state.connectionStatus, deviceName: name },
      systemSettings: { ...state.systemSettings, deviceName: name },
    })),

  toggleDarkMode: () =>
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    })),

  resetToDefaults: () => set(initialState),
}));
