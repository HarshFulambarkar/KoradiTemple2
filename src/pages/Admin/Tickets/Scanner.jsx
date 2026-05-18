import { useState, useRef, useEffect } from "react";
import {
  QrCodeIcon,
  CameraIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

const QRScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [recentScans, setRecentScans] = useState([]);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Simulated scan results
  const mockScan = () => {
    const valid = Math.random() > 0.3; // 70% chance of valid ticket
    if (valid) {
      setScanResult({
        valid: true,
        ticketId: "TKT" + Math.floor(Math.random() * 10000),
        type: "VIP Darshan",
        name: "Rajesh Sharma",
        time: "06:00 AM - 07:00 AM",
        date: new Date().toLocaleDateString(),
        slots: 2,
      });
    } else {
      setScanResult({
        valid: false,
        message: "Invalid or expired ticket",
      });
    }
  };

  const startScanning = () => {
    setScanning(true);
    // In real implementation, this would access the camera
    setTimeout(() => {
      mockScan();
      setScanning(false);
    }, 2000);
  };

  const stopScanning = () => {
    setScanning(false);
  };

  const handleManualEntry = () => {
    // Implement manual ticket ID entry
  };

  const handleConfirmEntry = () => {
    if (scanResult?.valid) {
      setRecentScans(prev => [
        {
          id: scanResult.ticketId,
          time: new Date().toLocaleTimeString(),
          status: "entered",
        },
        ...prev.slice(0, 9)
      ]);
      setScanResult(null);
    }
  };

  // Stats
  const stats = [
    { label: "Today's Entries", value: "1,234", icon: "✅", change: "+156 vs yesterday" },
    { label: "Pending Scans", value: "23", icon: "⏳", change: "In queue" },
    { label: "Invalid Attempts", value: "12", icon: "❌", change: "Today" },
    { label: "Avg. Scan Time", value: "2.5s", icon: "⚡", change: "Per ticket" },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">QR Scanner</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Scan and validate entry tickets</p>
        </div>
        <button
          onClick={handleManualEntry}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          Manual Entry
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Scan Ticket</h2>
              <div className="flex gap-2">
                {!scanning ? (
                  <button
                    onClick={startScanning}
                    className="inline-flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700"
                  >
                    <CameraIcon className="w-4 h-4 mr-2" />
                    Start Scanning
                  </button>
                ) : (
                  <button
                    onClick={stopScanning}
                    className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
                  >
                    Stop Scanning
                  </button>
                )}
              </div>
            </div>

            {/* Scanner Preview */}
            <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
              {scanning ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 border-2 border-brand-500 rounded-lg animate-pulse">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-brand-500"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-brand-500"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-brand-500"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-brand-500"></div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <QrCodeIcon className="w-16 h-16 mb-2" />
                  <p>Camera preview will appear here</p>
                </div>
              )}
            </div>

            {/* Scan Result */}
            {scanResult && (
              <div className={`p-4 rounded-lg ${
                scanResult.valid
                  ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                  : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
              }`}>
                {scanResult.valid ? (
                  <div>
                    <div className="flex items-center mb-3">
                      <CheckCircleIcon className="w-6 h-6 text-green-600 dark:text-green-400 mr-2" />
                      <span className="font-semibold text-green-600 dark:text-green-400">Valid Ticket</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Ticket ID:</p>
                        <p className="font-medium text-gray-900 dark:text-white">{scanResult.ticketId}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Type:</p>
                        <p className="font-medium text-gray-900 dark:text-white">{scanResult.type}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Devotee:</p>
                        <p className="font-medium text-gray-900 dark:text-white">{scanResult.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400">Slots:</p>
                        <p className="font-medium text-gray-900 dark:text-white">{scanResult.slots}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-500 dark:text-gray-400">Time:</p>
                        <p className="font-medium text-gray-900 dark:text-white">{scanResult.time}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-500 dark:text-gray-400">Date:</p>
                        <p className="font-medium text-gray-900 dark:text-white">{scanResult.date}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleConfirmEntry}
                      className="w-full mt-4 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
                    >
                      Confirm Entry
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center mb-2">
                      <XCircleIcon className="w-6 h-6 text-red-600 dark:text-red-400 mr-2" />
                      <span className="font-semibold text-red-600 dark:text-red-400">Invalid Ticket</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{scanResult.message}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Recent Scans */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Scans</h2>
          
          <div className="space-y-3">
            {recentScans.length > 0 ? (
              recentScans.map((scan, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{scan.id}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{scan.time}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                    {scan.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <QrCodeIcon className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No recent scans</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Start scanning to see results</p>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Today's Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400">Entries</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">1,234</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400">Peak Hour</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">10-11 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;