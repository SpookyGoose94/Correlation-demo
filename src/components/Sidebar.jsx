import { Home, AlertTriangle, Settings, Activity, Sun, Moon, Database } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

const navigation = [
  {
    category: 'MONITOR',
    items: [
      { name: 'Dashboard', href: '/', icon: Home },
    ],
  },
  {
    category: 'TRIAGE',
    items: [
      { name: 'Correlations', href: '/correlations', icon: Activity },
    ],
  },
  {
    category: 'SETTINGS',
    items: [
      { name: 'Rules', href: '/rules', icon: Settings },
      { name: 'Data Sources', href: '/data-sources', icon: Database },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="w-56 bg-background-sidebar border-r border-border flex flex-col h-screen fixed left-0 top-0">
      {/* Logo/Brand */}
      <div className="h-16 flex items-center px-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent-blue flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-text-primary text-sm">Alert Correlation</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
        {navigation.map((section) => (
          <div key={section.category}>
            <h3 className="px-3 text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              {section.category}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-accent-blue text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-background-secondary'
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Theme Toggle */}
      <div className="px-4 py-3 border-t border-border">
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-background-secondary transition-colors group"
          aria-label="Toggle theme"
        >
          <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary">
            {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
          </span>
          <div className="w-9 h-5 rounded-full bg-background-secondary border border-border relative transition-colors group-hover:border-accent-blue">
            <div
              className={cn(
                'absolute top-0.5 w-4 h-4 rounded-full bg-accent-blue transition-transform duration-200',
                theme === 'dark' ? 'left-0.5' : 'left-[18px]'
              )}
            >
              {theme === 'dark' ? (
                <Moon className="w-3 h-3 text-white m-auto mt-0.5" />
              ) : (
                <Sun className="w-3 h-3 text-white m-auto mt-0.5" />
              )}
            </div>
          </div>
        </button>
      </div>

      {/* User Section (optional) */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-accent-blue/20 flex items-center justify-center">
            <span className="text-xs font-medium text-accent-blue">DM</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">Demo User</p>
            <p className="text-xs text-text-muted truncate">demo@newrelic.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
