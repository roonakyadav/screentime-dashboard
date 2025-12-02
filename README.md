# 🎯 Tick Tock - Screen Time Dashboard

A modern, professional screen time tracking application built with vanilla JavaScript, HTML5, and TailwindCSS. Helps users monitor and analyze their daily digital habits with beautiful data visualizations and comprehensive analytics.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-blue)](https://ronak.github.io/screen-time-dashboard)

![Tick Tock Dashboard](https://via.placeholder.com/800x400?text=Tick+Tock+Dashboard+Screenshot)

## ✨ Features

### 📊 Core Functionality
- **Complete CRUD Operations**: Add, view, edit, and delete screen time sessions
- **Advanced Filtering**: Search by app name and filter by category
- **Real-time Statistics**: Live dashboard with today/weekly metrics
- **Data Persistence**: Automatic localStorage save/load
- **Responsive Design**: Perfect experience on all devices

### 📈 Analytics & Insights
- **Interactive Charts**: Line graphs, pie charts, bar charts using Chart.js
- **Time Trend Analysis**: Daily screen time patterns over time
- **Category Breakdown**: Visual distribution by activity type
- **Top Apps Tracking**: Most used applications and time spent
- **Weekly Patterns**: Day-of-week usage analysis
- **Date Range Filtering**: Custom time periods for analysis

### 🎨 User Experience
- **Dark/Light Theme**: Automatic theme with manual override
- **Mobile-First Design**: Touch-friendly interfaces
- **Intuitive Navigation**: Collapsible sidebar with smooth transitions
- **Loading States**: Professional feedback during operations
- **Category Badges**: Color-coded activity classifications

### 💾 Data Management
- **Browser Storage**: Secure localStorage persistence
- **Export Options**: CSV and JSON data export
- **Import Ready**: Easy data migration
- **Data Integrity**: Validation and error handling
- **Offline Capability**: Works without internet connection

## 🚀 Live Demo

Visit the live demo: **[https://ronak.github.io/screen-time-dashboard](https://ronak.github.io/screen-time-dashboard)**

Test the application by adding some screen time sessions and exploring the analytics dashboard.

## 📋 Supported Categories

- 🎬 **Entertainment**: Netflix, YouTube, gaming sessions
- 💼 **Work**: Professional applications, productivity tools
- 👥 **Social**: Facebook, Instagram, messaging apps
- 🎓 **Education**: Learning platforms, study sessions
- ⚡ **Productivity**: Task managers, organization tools
- 🔄 **Other**: Miscellaneous activities

## 🔧 Technology Stack

### Frontend
- **HTML5**: Semantic markup and accessibility compliance
- **Vanilla JavaScript (ES6+)**: No frameworks, pure JavaScript
- **TailwindCSS**: Utility-first CSS framework via CDN
- **Chart.js**: Professional data visualization library

### Libraries & Tools
- **Heroicons**: Beautiful SVG icon library
- **LocalStorage API**: Client-side data persistence
- **Modern Web APIs**: Date, Time, DOM manipulation

### Features
- **Progressive Web App**: Fast, responsive, offline-capable
- **Mobile Responsive**: Touch-friendly on all devices
- **Cross-browser Compatible**: Works on all modern browsers
- **Keyboard Accessible**: Full keyboard navigation support

## 🛠️ Installation & Setup

### Option 1: Clone Repository
```bash
# Clone the repository
git clone https://github.com/ronak/screen-time-dashboard.git

# Navigate to the project directory
cd screen-time-dashboard

# Install dependencies (optional, for development)
npm install

# Run development server
npm run dev
```

### Option 2: Direct Download
1. Download the ZIP file from GitHub
2. Extract to your desired location
3. Open `index.html` in your browser

### Option 3: Live Demo
Simply visit the [deployed version](https://ronak.github.io/screen-time-dashboard) - no installation required!

## 📖 Usage Guide

### Getting Started
1. **Open the Application**: Navigate to `index.html` in your browser
2. **Add Your First Session**: Click "Add Screen Time Session"
3. **Fill the Form**: Enter app name, time spent, category, and date
4. **View Dashboard**: See your data instantly update
5. **Explore Analytics**: Click "Analytics" to see detailed insights

### Adding Screen Time Data
- **App/Activity**: Name of the application or website
- **Time Spent**: Duration in minutes (1-1440)
- **Category**: Select from predefined categories
- **Date**: When the session occurred

### Using Analytics
- **Date Range**: Filter data by custom date periods
- **Trend Chart**: Line graph showing daily usage patterns
- **Category Pie**: Distribution by activity type
- **Top Apps**: Bar chart of most used applications
- **Weekly Patterns**: Usage by day of the week

### Managing Data
- **Search**: Find specific sessions by name
- **Filter**: Show only certain categories
- **Edit**: Click the edit icon to modify sessions
- **Delete**: Remove sessions with the delete button
- **Export**: Download data as CSV or JSON

## 🎨 Customization Guide

### Themes
The application automatically detects your system theme but includes manual toggle in the sidebar.

### Categories
You can extend the category system by modifying the `js/core.js` file:

```javascript
const categories = [
    'Entertainment',
    'Work',
    'Social',
    'Education',
    'Productivity',
    'Gaming',      // Add new categories
    'Health'       // Add new categories
];
```

### Data Persistence
All data is stored locally in your browser. To backup or transfer data:

1. Use the "Export JSON" feature in Analytics
2. Save the file to your computer
3. Import on another device/browser

## 🔒 Privacy & Security

- **No Data Collection**: All data stays on your device
- **Browser Storage**: Uses localStorage API only
- **No Tracking**: No analytics or tracking of any kind
- **Open Source**: Code is publicly auditable

## 🐛 Bug Reports & Feature Requests

Found an issue or have a suggestion? [Create an issue](https://github.com/ronak/screen-time-dashboard/issues) on GitHub.

### Reporting Bugs
Please include:
- Browser and version
- Operating system
- Steps to reproduce
- Expected vs. actual behavior

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### Development Setup
```bash
# Clone your fork
git clone https://github.com/yourusername/screen-time-dashboard.git
cd screen-time-dashboard

# Install dependencies
npm install

# Run development server
npm run dev

# Run linter (if configured)
npm run lint
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Chart.js** for beautiful data visualizations
- **TailwindCSS** for the utility-first CSS framework
- **Heroicons** for the icon set
- **Open Source Community** for inspiration and support

## 📞 Contact

- **Author**: Ronak
- **GitHub**: [@ronak](https://github.com/ronak)
- **LinkedIn**: [Connect with me](/)

---

**Star this project** ⭐ if you found it helpful for tracking your screen time habits!

## 📈 Recent Updates

- [12/2/2025] Refactored analytics code for better performance
- [12/2/2025] Added repository deployment to GitHub

Made with ❤️ and lots of ☕
