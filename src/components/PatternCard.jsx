import { useNavigate } from 'react-router-dom';
import { TrendingUp, Zap, RefreshCw, Network } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import TrendChart from './TrendChart';
import { formatRelativeTime } from '../data/mockData';

const typeIcons = {
  spike: Zap,
  trend: TrendingUp,
  repetition: RefreshCw,
  'cross-service': Network,
};

const typeColors = {
  spike: '#fb923c',
  trend: '#22d3ee',
  repetition: '#fbbf24',
  'cross-service': '#2dd4bf',
};

const severityColors = {
  critical: 'bg-accent-red',
  high: 'bg-accent-orange',
  medium: 'bg-accent-yellow',
  low: 'bg-accent-green',
};

export default function PatternCard({ pattern }) {
  const navigate = useNavigate();
  const Icon = typeIcons[pattern.type];
  const color = typeColors[pattern.type];

  const handleClick = () => {
    navigate(`/patterns/${pattern.id}`);
  };

  return (
    <Card onClick={handleClick} className="hover:border-accent-blue/50 transition-all duration-200 cursor-pointer">
      <CardContent className="p-5">
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${color}20` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {pattern.type.replace('-', ' ')}
                  </Badge>
                  <div className={`w-2 h-2 rounded-full ${severityColors[pattern.severity]}`} />
                </div>
              </div>
            </div>
            <span className="text-xs text-text-muted whitespace-nowrap ml-2">{formatRelativeTime(pattern.timestamp)}</span>
          </div>

          {/* Title & Description */}
          <div className="mb-3">
            <h3 className="text-base font-semibold text-text-primary mb-1 line-clamp-1">{pattern.title}</h3>
            <p className="text-sm text-text-secondary line-clamp-2">{pattern.description}</p>
          </div>

          {/* Chart */}
          <div className="-mx-2 mb-3">
            <TrendChart data={pattern.chartData} color={color} height={60} />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border gap-3">
            <div className="flex flex-wrap gap-1.5 flex-1 min-w-0">
              {pattern.affectedServices.slice(0, 2).map((service) => (
                <Badge key={service} variant="info" className="text-xs">
                  {service}
                </Badge>
              ))}
              {pattern.affectedServices.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{pattern.affectedServices.length - 2}
                </Badge>
              )}
            </div>
            <div className="text-sm font-medium text-accent-cyan whitespace-nowrap flex-shrink-0">{pattern.metrics.change}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
