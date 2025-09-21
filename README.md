# Subscription Tracker 

A modern, responsive web application for tracking and managing your subscriptions, tailored for Indian users. Built with React, Vite, and TailwindCSS, this app helps you keep track of all your recurring payments in Indian Rupees (₹), analyze spending patterns, and never miss a renewal date.

## 🚀 Live Demo

[**Manage Your Subscriptions Here**](https://subscription-tracker.vercel.app/)
## 🚀 Features

### Core Functionality
- ✅ **Add, Edit, and Delete Subscriptions** - Manage all your subscriptions in one place
- ✅ **Smart Dashboard** - View monthly spend, annual spend, and upcoming renewals at a glance (in ₹)
- ✅ **Renewal Alerts** - Visual indicators for subscriptions renewing within 7, 3, or expired days
- ✅ **Search & Filter** - Find subscriptions quickly by name or plan type
- ✅ **Sort Options** - Organize by name, cost, or renewal date
- ✅ **Billing Cycle Support** - Track both monthly and annual subscriptions
- ✅ **Indian Currency** - All amounts displayed in Indian Rupees (₹) with proper formatting

### User Experience
- 🌓 **Dark/Light Theme** - Toggle between light and dark modes for comfortable viewing
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop devices
- 💾 **Local Storage** - All data persists locally, no backend required
- 📊 **Export Data** - Download your subscriptions as JSON or CSV files
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance
- 🎨 **Modern UI** - Clean, intuitive interface with smooth animations
- 🇮🇳 **Indian User Focused** - Designed for Indian subscription services and pricing

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** TailwindCSS
- **Icons:** Lucide React
- **Date Handling:** date-fns
- **Deployment:** Vercel-ready


## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/atish-dubey/subscription-tracker.git
cd subscription-tracker
```
2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Start development server**
```bash
pnpm run dev
# or
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173` to view the application.

## 📌 Managing Subscriptions
- **Edit**: Click the edit icon to modify subscription details  
- **Delete**: Click the delete icon and confirm to remove a subscription  
- **Search**: Use the search bar to find specific subscriptions  
- **Filter**: Filter by billing cycle (monthly/annual)  
- **Sort**: Organize by name, cost, or renewal date  

## 📊 Dashboard Insights
- View total monthly and annual spending in **Rupees (₹)**  
- See the number of active subscriptions  
- Track upcoming renewals with color-coded alerts:  
  - 🔴 **Red**: Renewing within 3 days  
  - 🟡 **Yellow**: Renewing within 7 days  
  - 🟢 **Green**: More than 7 days until renewal  

## 🎯 Popular Indian Subscriptions You Can Track
- **Streaming**: Netflix, Amazon Prime, Disney+ Hotstar, SonyLIV, Zee5, Voot, MX Player  
- **Music**: Spotify, YouTube Music, Gaana, JioSaavn, Amazon Music  
- **News**: The Hindu, Times of India, Economic Times, Mint  
- **Food**: Zomato Gold, Swiggy One  
- **Others**: Google One, Microsoft 365, Adobe Creative Cloud  

## 📤 Exporting Data
- Click the **download icon** in the header  
- Choose between **JSON** or **CSV** format  
- Use exported data for backup or analysis in other tools  


## 📁 Project Structure
```
subscription-tracker/
├── src/
│   ├── components/         # React components
│   │   ├── Dashboard.jsx
│   │   ├── SubscriptionForm.jsx
│   │   ├── SubscriptionList.jsx
│   │   ├── SearchFilter.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── ExportData.jsx
│   ├── utils/              # Utility functions
│   │   ├── storage.js      # LocalStorage management
│   │   └── calculations.js # Cost and date calculations
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.