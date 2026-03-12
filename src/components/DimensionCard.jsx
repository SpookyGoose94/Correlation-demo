import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import TrendChart from './TrendChart';

const dimensionColors = {
  'Latency': '#22d3ee',           // cyan
  'Deployment': '#60a5fa',        // blue
  'Error Rate': '#f87171',        // red
  'Resource Saturation': '#a78bfa', // purple
  'Dependency Degradation': '#fb923c', // orange
  'Network Anomaly': '#2dd4bf',   // teal
};

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
};

export default function DimensionCard({ dimension }) {
  const navigate = useNavigate();
  const color = dimensionColors[dimension.dimension] || '#22d3ee';
  const severityColor = severityColors[dimension.severity] || '#fbbf24';

  const handleClick = () => {
    navigate(`/dimensions/${dimension.id}`);
  };

  // Determine trend icon
  const TrendIcon = dimension.trend === 'increasing'
    ? TrendingUp
    : dimension.trend === 'decreasing'
    ? TrendingDown
    : Minus;

  const trendColor = dimension.trend === 'increasing'
    ? '#fb923c'
    : dimension.trend === 'decreasing'
    ? '#34d399'
    : '#9ca3af';

  return (
    <Card onClick={handleClick} className="hover:border-accent-blue/50 transition-all duration-200 cursor-pointer">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4">
          {/* Header - Dimension Name */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-primary mb-1" style={{ color }}>
                {dimension.dimension}
              </h3>
              <p className="text-xs text-text-muted">Explanatory Dimension</p>
            </div>
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5"
              style={{ backgroundColor: severityColor }}
            />
          </div>

          {/* Key Metric - Issues Explained */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-text-primary">
                {dimension.issuesExplained}
              </span>
              <span className="text-sm text-text-secondary">issues explained</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-accent-cyan">
                  {dimension.coverage}%
                </span>
                <span className="text-xs text-text-muted">coverage</span>
              </div>
              <div className="flex items-center gap-1" style={{ color: trendColor }}>
                <TrendIcon className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold">{dimension.trendValue} WoW</span>
              </div>
            </div>
          </div>

          {/* Mini Chart */}
          <div className="-mx-2 -mb-1">
            <TrendChart data={dimension.chartData} color={color} height={50} />
          </div>

          {/* Footer - Affected Services */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
            {dimension.affectedServices.slice(0, 2).map((service) => (
              <Badge key={service} variant="secondary" className="text-xs font-mono">
                {service}
              </Badge>
            ))}
            {dimension.affectedServices.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{dimension.affectedServices.length - 2} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
