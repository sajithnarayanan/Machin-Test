# Scheme Details App

A professional React Native application built with Expo to display mutual fund scheme details, including interactive charts and a return calculator.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or newer)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Installation
1. Navigate to the project directory:
   ```bash
   cd scheme-details
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```
4. Scan the QR code using the Expo Go app.

## 🏗️ Architecture & Folder Structure

The project follows a clean and modular structure:
- `src/components`: Reusable UI components (Accordion, DonutChart, NavChart, BarChart, ReturnCalculator, RiskoMeter).
- `src/data`: Contains `scheme.json`, the primary source of truth for app data.
- `src/locales`: Multi-language support using `i18n-js`.
- `src/screens`: Main screen components and their styles.
- `src/utils`: Utility functions and i18n configuration.

## ✨ Key Features
- **Dynamic Headings**: Header and scheme card data mapped directly from JSON.
- **Interactive High-Performance Charts**: 
  - NAV Chart using `@shopify/react-native-skia` with dynamic 1Y/3Y/5Y filtering.
  - Sector/Asset Allocation Donut Chart using Skia.
  - Peer Comparison/Return Analysis Bar Chart.
- **Return Calculator**: Fully functional SIP and Lumpsum calculator with real-time updates.
- **Analytics Breakdown**: Detailed financial metrics (Beta, Alpha, Sharpe, etc.) with professional descriptions.
- **Holding Analysis**: Comprehensive list of security holdings with value and percentage.
- **Internationalization**: Full support for translations (currently English `en.json`).

## 📋 Assumptions & Implementation Details
- **Data Scaling**: Chart data is dynamically filtered based on the selected time period (1Y, 3Y, 5Y).
- **Styling**: Used Vanilla StyleSheet with a focus on modern, premium aesthetics (glassmorphism, vibrant green accents).
- **Performance**: Leveraged `useMemo` for heavy data transformations and Skia for GPU-accelerated graphics.
- **Layout**: Used a ScrollView with Accordion components to organize complex information into a clean, mobile-friendly interface.

## ⏱️ Time Taken
- **Initial Setup & Foundation**: 1 hour
- **Data Mapping & Core UI**: 2 hours
- **Charts Implementation (Skia)**: 2.5 hours
- **Functional Components (Calculator, Analytics)**: 1.5 hours
- **Refinement & Final Polish**: 1 hour
- **Total**: ~8 hours

## 🛠️ Tech Stack
- React Native (Expo)
- @shopify/react-native-skia (GPU Graphics)
- i18n-js (Internationalization)
- lucide-react-native / Ionicons (Iconography)
