# InfraLens

**Real-time UCS Manager Monitoring Dashboard**

A modern, responsive web application built to monitor Cisco UCS (Unified Computing System) infrastructure. InfraLens fetches server data (CPU temperature, motherboard serial, fault LED status, etc.) and presents it in an intuitive, beautiful dashboard.

![InfraLens Dashboard Preview]

## ✨ Features

- **Live Server Overview** — Total servers, average CPU temperature, and fault count
- **Detailed Server Cards** — CPU temperature with color-coded progress bar, motherboard serial, and fault LED status
- **Responsive Design** — Works perfectly on mobile, tablet, and desktop
- **Dark Modern UI** — Built with Tailwind CSS v4 + Lucide icons
- **Real-time Refresh** — One-click data refresh (easily extendable to WebSocket)
- **Mock API Ready** — Easy to connect with your actual UCS Manager JSON API

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment**: Ready for AWS Amplify (or Vercel/Netlify)

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone 
cd infralens

# Install dependencies
npm install