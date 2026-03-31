import { useNavigate } from 'react-router-dom';
import { TrendingUp, AlertTriangle, ArrowUp, Activity } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const patternTypeLabels = {
  new_pattern: 'New Pattern',
  coverage_increase: 'Coverage Change',
  signal_shift: 'Signal Shift',
};

const patternTypeIcons = {
  new_pattern: TrendingUp,
  coverage_increase: ArrowUp,
  signal_shift: Activity,
};

const severityColors = {
  critical: 'text-accent-red',
  high: 'text-accent-orange',
  medium: 'text-accent-yellow',
};

export default function EmergingPatternCard({ pattern }) {
  const navigate = useNavigate();
  const Icon = patternTypeIcons[pattern.type];

  const handleClick = () => {
    navigate(`/emerging-patterns/${pattern.id}`);
  };

  return (
    <Card
      className="hover:border-border-hover transition-colors cursor-pointer h-full"
      onClick={handleClick}
    >
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg bg-background-tertiary ${severityColors[pattern.severity]}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted font-medium">
                {patternTypeLabels[pattern.type]}
              </span>
              <Badge
                variant="secondary"
                className="text-[10px] mt-0.5 w-fit"
                style={{
                  backgroundColor: pattern.severity === 'critical' ? '#f8717120' :
                                  pattern.severity === 'high' ? '#fb923c20' : '#fbbf2420',
                  color: pattern.severity === 'critical' ? '#f87171' :
                        pattern.severity === 'high' ? '#fb923c' : '#fbbf24'
                }}
              >
                {pattern.change}
              </Badge>
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-text-primary mb-1 line-clamp-1">
            {pattern.title}
          </h3>
          <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
            {pattern.description}
          </p>
        </div>

        {/* Baseline Info */}
        <div className="flex items-center justify-between text-[10px] text-text-muted pt-3 border-t border-border">
          <div className="flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            <span>Baseline: {pattern.baseline.period}</span>
          </div>
          <div className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            <span className={`font-medium ${
              pattern.trend === 'increasing' ? 'text-accent-orange' :
              pattern.trend === 'decreasing' ? 'text-accent-green' :
              'text-text-muted'
            }`}>
              {pattern.trend}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
