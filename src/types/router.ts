// Router connection and device types
export interface ConnectionStatus {
  connected: boolean;
  signal: number; // 0-100
  networkType: "WiFi" | "3G" | "4G" | "5G" | "Ethernet" | "Disconnected";
  deviceName: string;
  macAddress: string;
  ipAddress: string;
  gateway: string;
}

export interface WiFiSettings {
  ssid: string;
  securityMode: "WPA2-PSK(AES)" | "WPA3" | "WPA2/WPA3" | "Open";
  password: string;
  channel: number;
  bandwidth: "20MHz" | "40MHz" | "80MHz" | "160MHz";
  frequency: "2.4GHz" | "5GHz" | "6GHz";
  isHidden: boolean;
}

export interface ConnectedDevice {
  id: string;
  name: string;
  macAddress: string;
  ipAddress: string;
  type: "Mobile" | "Laptop" | "Tablet" | "IoT" | "Other";
  signalStrength: number;
  uploadSpeed: number; // Mbps
  downloadSpeed: number; // Mbps
  connectionTime: Date;
}

export interface FirewallSettings {
  enabled: boolean;
  denyUnknownDevices: boolean;
  portForwarding: PortForwardingRule[];
  dmz: string | null;
  parenalControls: {
    enabled: boolean;
    scheduledBlock: boolean;
    startTime: string;
    endTime: string;
    blockedSites: string[];
  };
}

export interface PortForwardingRule {
  id: string;
  name: string;
  protocol: "TCP" | "UDP" | "Both";
  externalPort: number;
  internalPort: number;
  internalIP: string;
  enabled: boolean;
}

export interface SystemSettings {
  deviceName: string;
  firmwareVersion: string;
  hardwareVersion: string;
  uptime: number; // in seconds
  cpuUsage: number; // 0-100
  memoryUsage: number; // 0-100
  restartSchedule: {
    enabled: boolean;
    time: string;
    days: string[];
  };
  autoUpdate: boolean;
  timezone: string;
  ntpServer: string;
}

export interface ConnectionStats {
  uploadSpeed: number; // Mbps
  downloadSpeed: number; // Mbps
  sentData: number; // MB
  receivedData: number; // MB
  packetsSent: number;
  packetsReceived: number;
  packetsLost: number;
  latency: number; // ms
  connectedTime: number; // seconds
}

export interface AirtimeInfo {
  provider: string;
  balance: number;
  currency: string;
  bundlePlan: string;
  dataRemaining: number; // MB
  expiryDate: string;
  voiceMinutes: number;
  smsCount: number;
}

export interface RouterState {
  connectionStatus: ConnectionStatus;
  wifiSettings: WiFiSettings;
  connectedDevices: ConnectedDevice[];
  firewall: FirewallSettings;
  systemSettings: SystemSettings;
  connectionStats: ConnectionStats;
  airtimeInfo: AirtimeInfo;
  isDarkMode: boolean;
}
