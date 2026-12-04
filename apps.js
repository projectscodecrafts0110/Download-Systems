// Add company software and websites here. See README.md for entry formats.
window.APP_LIST = [
  {
    name: "Commonroom Pilot",
    description: "A mobile pilot for company work conversations and workspace access. Sign in with your existing company account.",
    platforms: ["Android"],
    releases: [
      {
        version: "0.1.0-debug",
        downloadUrl: "./downloads/APK/Commonroom-Pilot-0.1.0-debug.apk",
      },
      {
        version: "0.2.0-debug",
        downloadUrl: "./downloads/APK/Commonroom-Pilot-0.2.0-debug.apk",
      },
      {
        version: "0.5.1-debug",
        downloadUrl: "./downloads/APK/Commonroom-Pilot-0.5.1-debug.apk",
      },
    ],
    category: "Team Communication",
    status: "Mobile Pilot",
    icon: "◈",
    iconBackground: "#e7f0ec",
  },
  {
    name: "Front Desk System",
    description: "An offline hotel front-office app for managing rooms, guests, reservations, check-ins, and folios.",
    platforms: ["FO"],
    releases: [
      {
        version: "0.3.5",
        downloadUrl: "https://github.com/projectscodecrafts0110/Download-Systems/releases/download/v0.3.5-FO/FOMS-Setup-0.3.5-win-x64.exe",
      },
      {
        version: "0.2.5",
        downloadUrl: "./downloads/FOMS/FOMS-Setup-0.2.5-win-x64.exe",
      },
    ],
    category: "Hotel Operations",
    status: "Preview",
    icon: "⌂",
    iconBackground: "#e8eee4",
  },
  {
    name: "Citylight Hotel Baguio",
    description: "An improved website for Citylight Hotel Baguio, bringing hotel information and the guest experience together online.",
    type: "website",
    platforms: ["Website"],
    websiteUrl: "https://citylight-hotel-preview.bhs-mis-tech.workers.dev/",
    category: "Hotel Website",
    status: "Preview",
    icon: "↗",
    iconBackground: "#fff0e5",
  },
  {
    name: "Equipment Inventory Server",
    description: "Specifically designed for managing and tracking equipment inventory of Baguio Holiday Supermart and its building facilities w/ integrated server.",
    platforms: ["Inventory"],
    releases: [
      {
        version: "3.6.0 Server",
        downloadUrl: "https://github.com/projectscodecrafts0110/Download-Systems/releases/download/v3.6.0-Server/EquipmentInventory-Server-3.6.0-Setup.exe",
      },
    ],
    category: "Equipment Inventory",
    status: "User Acceptance Testing",
    icon: "⌂",
    iconBackground: "#e8eee4",
  }, 
  {
    name: "Equipment Inventory Client",
    description: "Specifically designed for managing and tracking equipment inventory of Baguio Holiday Supermart and its building facilities.",
    platforms: ["Inventory"],
    releases: [
      {
        version: "3.6.0 Client",
        downloadUrl: "https://github.com/projectscodecrafts0110/Download-Systems/releases/download/v3.6.0-Desktop/EquipmentInventory-Desktop-3.6.0-Setup.exe",
      },
    ],
    category: "Equipment Inventory",
    status: "User Acceptance Testing",
    icon: "⌂",
    iconBackground: "#e8eee4",
  },
];
