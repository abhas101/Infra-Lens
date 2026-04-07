export const mockUCSData = {
  totalServers: 12,
  servers: [
    {
      id: "SRV-001",
      name: "Blade Server 001",
      cpuTemp: 48,
      motherboardSerial: "MBS-ABC123456789",
      faultLED: false,        // false = normal (green), true = fault (red)
      status: "online"
    },
    {
      id: "SRV-002",
      name: "Blade Server 002",
      cpuTemp: 72,
      motherboardSerial: "MBS-DEF987654321",
      faultLED: true,
      status: "online"
    },
    {
      id: "SRV-003",
      name: "Rack Server 003",
      cpuTemp: 35,
      motherboardSerial: "MBS-GHI112233445",
      faultLED: false,
      status: "online"
    },
    // Add more servers as needed...
  ]
};

// Simulate real API call (replace with your actual UCS Manager API later)
export const fetchUCSData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockUCSData);
    }, 800);
  });
};