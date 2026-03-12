# Alert Correlation Prototype

A modern, New Relic-inspired prototype for visualizing and managing alert correlations in production systems. This demo application showcases how correlation patterns, impact clusters, and correlation rules can be presented to users in an intuitive, trust-building interface.

## 🎯 Purpose

This prototype is designed to pitch the vision of redefining correlation as a **sense-making layer** that:
- Shows insights first before automation
- Earns user trust through transparency
- Enables progressive automation

## ✨ Features

### 📊 Dashboard (Homepage)
- **Correlation Patterns**: Visualize error spikes, cross-service patterns, trends, and repetitions
- **Impact Clusters**: Group related alerts and issues into meaningful clusters
- **Real-time Charts**: Mini trend charts showing pattern evolution
- **Service Tags**: Visual indication of affected services
- **Activity Stream**: Recent activity in the right panel

### 🔍 Correlations Page
- **Searchable List**: Filter and search through all correlations
- **Expandable Rows**: Click to see detailed signal information
- **Confidence Scores**: Visual confidence indicators with progress bars
- **Cluster Association**: See which impact cluster each correlation belongs to
- **Signal Details**: View all underlying alerts, events, and issues

### ⚙️ Rules Page
- **Rule Management**: Enable/disable correlation rules with toggle switches
- **Conditions Display**: See time windows, thresholds, and patterns at a glance
- **Performance Metrics**: View match counts, accuracy percentages, and last triggered times
- **Activity Sparklines**: Mini charts showing recent rule activity
- **Category Badges**: Visual categorization (deployment, latency, errors, infrastructure)

## 🎨 Design System

### Color Palette (New Relic-inspired)
- **Background**: Very dark (`#0a0a0a`, `#111111`, `#1a1a1a`)
- **Blue Accent**: `#2563eb` (active states, links)
- **Chart Colors**: Cyan (`#06b6d4`), Teal (`#14b8a6`), Green (`#10b981`), Yellow (`#eab308`), Orange (`#f97316`), Red (`#ef4444`)
- **Text**: White primary, gray secondary/muted

### Layout
- **Left Sidebar**: 220px fixed navigation
- **Top Bar**: Breadcrumbs, actions, time selector
- **Right Panel**: Activity stream and contextual information (on dashboard)
- **Responsive**: Adapts to different screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
   ```bash
   cd alert-correlation-demo
   ```

2. Install dependencies (if not already done):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to [http://localhost:5173/](http://localhost:5173/)

## 📁 Project Structure

```
alert-correlation-demo/
├── src/
│   ├── components/
│   │   ├── ui/                  # Base UI components (Card, Badge, Button, Input)
│   │   ├── Layout.jsx           # Main layout wrapper
│   │   ├── Sidebar.jsx          # Left navigation
│   │   ├── TopBar.jsx           # Top breadcrumbs and actions
│   │   ├── RightPanel.jsx       # Activity and stats panel
│   │   ├── PatternCard.jsx      # Correlation pattern display
│   │   ├── ClusterCard.jsx      # Impact cluster display
│   │   ├── TrendChart.jsx       # Area chart component
│   │   └── SparklineChart.jsx   # Inline sparkline
│   ├── pages/
│   │   ├── Home.jsx             # Dashboard page
│   │   ├── Correlations.jsx    # Correlations list page
│   │   └── Rules.jsx            # Rules management page
│   ├── data/
│   │   └── mockData.js          # Mock data generators
│   ├── lib/
│   │   └── utils.js             # Utility functions
│   ├── App.jsx                  # Router configuration
│   ├── main.jsx                 # App entry point
│   └── index.css                # Global styles
├── tailwind.config.js           # Tailwind configuration
└── package.json
```

## 🛠️ Technology Stack

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first styling
- **Recharts**: Data visualization
- **Lucide React**: Icon library

## 🎯 Key Interactions

- **Navigation**: Click sidebar items to navigate between pages
- **Pattern/Cluster Cards**: Hover for visual feedback, click "View Details" on clusters
- **Correlations Table**: Click rows to expand and see signal details
- **Rules Toggle**: Click toggle switches to enable/disable rules
- **Search**: Type in the search box on Correlations page to filter results

## 📊 Mock Data

The application uses realistic mock data including:
- 4 correlation patterns (spike, cross-service, repetition, trend)
- 4 impact clusters with varying severities
- 6 detailed correlations with multiple signals
- 7 correlation rules with performance metrics
- Recent activity timeline
- Top affected services list

## 🎨 Visual Features

- **Severity Indicators**: Colored dots (red, orange, yellow, green)
- **Status Badges**: Category and severity badges throughout
- **Charts**: Area charts with gradient fills, sparklines for trends
- **Animations**: Pulse effects on active status, smooth hover transitions
- **Dark Theme**: Consistent dark mode throughout

## 🔮 Future Enhancements

Potential additions for a production version:
- Real-time data integration via WebSocket
- Advanced filtering and sorting options
- Rule creation and editing dialogs
- Correlation timeline view
- Service dependency graph visualization
- Export and reporting features
- User preferences and settings
- Notifications and alerting

## 📝 Notes

This is a **demo/prototype** application designed for pitching and visualization purposes. All data is mocked and generated client-side. For production use, you would need to:
- Integrate with real alert and monitoring systems
- Implement backend APIs for data fetching
- Add authentication and authorization
- Implement real-time updates
- Add comprehensive error handling
- Optimize for performance at scale

## 📄 License

This project is a demonstration prototype for New Relic's alert correlation concept.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
