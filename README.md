# Task Tracker 📋

A modern, feature-rich personal task tracker application built with Next.js, React, and Tailwind CSS. Manage your daily tasks with ease, track productivity, and export your data to PDF or Excel.

## ✨ Features

- **Create & Manage Tasks** - Add, edit, and delete tasks with titles and descriptions
- **Task Status Tracking** - Mark tasks as completed with timestamps
- **Smart Filtering** - Filter tasks by time periods (Today, 7 days, 30 days, All)
- **Task Statistics** - View productivity metrics at a glance
- **Export Functionality** - Export filtered tasks to PDF or Excel formats
- **Dark/Light Theme** - Toggle between dark and light modes with theme persistence
- **Local Storage** - All data is saved locally in your browser (no server required)
- **Offline Support** - Progressive Web App (PWA) with offline functionality
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Date/Time** - Live clock display in the header
- **Empty State UI** - Helpful prompts when you have no tasks

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/dhananjaymane7/task-tracker.git
cd task-tracker
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Run the development server**
```bash
pnpm dev
# or
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## 🛠️ Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 📁 Project Structure

```
task-tracker/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Main task tracker page
│   ├── globals.css         # Global styles
│   └── not-found.tsx       # 404 error page
├── components/
│   ├── header.tsx          # App header with theme toggle
│   ├── task-form.tsx       # Task creation form
│   ├── task-list.tsx       # Tasks display component
│   ├── filter-panel.tsx    # Filter controls
│   ├── export-panel.tsx    # Export functionality
│   ├── task-statistics.tsx # Stats display
│   ├── task-card.tsx       # Individual task component
│   ├── empty-state.tsx     # Empty state UI
│   ├── theme-provider.tsx  # Theme configuration
│   ├── service-worker-provider.tsx # PWA support
│   └── ui/                 # Reusable UI components (Radix UI based)
├── hooks/
│   ├── use-mobile.ts       # Mobile detection hook
│   └── use-toast.ts        # Toast notification hook
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   ├── manifest.json       # PWA manifest
│   ├── sw.js              # Service worker
│   └── icons/             # App icons
├── styles/
│   └── globals.css        # Global styles
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## 💾 Data Storage

All tasks are stored in your browser's **localStorage**:
- Data persists across browser sessions
- No server or database required
- Privacy: Your data never leaves your device

## 🌐 Deploy to Production

### Vercel (Recommended for Next.js)

1. **Push to GitHub**
```bash
git push origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your app will be live with a URL like `https://task-tracker-xyz.vercel.app`

### Other Hosting Options
- **Netlify** - Connect GitHub, auto-deploy on push
- **Railway** - Docker-based deployment
- **Render** - Simple deployment platform

## 📱 Install as PWA (Mobile App)

### On Android
1. Open Chrome on your phone
2. Navigate to your deployment URL
3. Tap the three-dot menu → "Install app"
4. The app will be added to your home screen

### On iOS
1. Open Safari
2. Navigate to your deployment URL
3. Tap Share → "Add to Home Screen"
4. The app will be added to your home screen

## 🎨 Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4 + Tailwind Merge
- **Component Library**: Radix UI
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React
- **Charts**: Recharts
- **Toast Notifications**: Sonner
- **Date Handling**: date-fns
- **Theme Management**: next-themes
- **Export**: jsPDF, SheetJS (via Vercel Analytics)

## 🔧 Configuration Files

- **tsconfig.json** - TypeScript configuration
- **postcss.config.mjs** - PostCSS configuration for Tailwind
- **next.config.mjs** - Next.js configuration
- **tailwind.config.js** - Tailwind CSS configuration
- **components.json** - Component library configuration

## 🔐 Privacy

Task Tracker respects your privacy:
- ✅ All data stored locally in your browser
- ✅ No tracking of personal information
- ✅ No ads or third-party analytics (except Vercel Analytics for deployment metrics)
- ✅ You have full control over your data

## 🐛 Troubleshooting

### Blank Screen Issue
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check console for errors (F12)

### Tasks Not Saving
- Check if localStorage is enabled in browser settings
- Try incognito/private mode
- Ensure you have storage space available

### PWA Not Installing
- Use Chrome or Edge browser (recommended for PWA)
- Ensure you're on HTTPS (on production)
- Check if manifest.json is accessible

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ❤️ by [Dhananjay Mane](https://github.com/dhananjaymane7)**
