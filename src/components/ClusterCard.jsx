import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, Zap, Server, Database, Clock, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import TrendChart from './TrendChart';
import { formatRelativeTime } from '../data/mockData';

const categoryIcons = {
  deployment: Zap,
  latency: Database,
  errors: AlertCircle,
  infrastructure: Server,
};

const categoryColors = {
  deployment: '#60a5fa',
  latency: '#22d3ee',
  errors: '#f87171',
  infrastructure: '#a78bfa',
};

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
};

export default function ClusterCard({ cluster }) {
  const navigate = useNavigate();
  const Icon = categoryIcons[cluster.category];
  const categoryColor = categoryColors[cluster.category];

  const handleClick = () => {
    navigate(`/clusters/${cluster.id}`);
  };

  return (
    <Card
      onClick={handleClick}
      className="hover:border-accent-blue/50 transition-all duration-200 cursor-pointer relative overflow-hidden"
      style={{ borderLeftColor: categoryColor, borderLeftWidth: '4px' }}
    >
      <CardContent className="p-5">
        <div className="flex flex-col">
          {/* Header */}
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-5 h-5 flex-shrink-0" style={{ color: categoryColor }} />
              <Badge
                variant="secondary"
                className="text-xs"
                style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}
              >
                {cluster.category}
              </Badge>
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-1 line-clamp-1">{cluster.name}</h3>
            <p className="text-sm text-text-secondary line-clamp-2">{cluster.description}</p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 mb-3">
            <div>
              <div className="text-3xl font-bold text-text-primary leading-none">{cluster.issues}</div>
              <div className="text-xs text-text-muted mt-1">issues</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-primary leading-none">{cluster.alerts}</div>
              <div className="text-xs text-text-muted mt-1">alerts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-primary leading-none">{cluster.services}</div>
              <div className="text-xs text-text-muted mt-1">services</div>
            </div>
          </div>

          {/* Zone 3 Enhancements: Blast Radius, Persistence, Confidence, Explanatory Dimensions */}
          {cluster.blastRadius && (
            <div className="mb-3 p-3 bg-background-tertiary rounded-lg space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1 text-text-muted">
                  <Clock className="w-3 h-3" />
                  <span>Active for {cluster.persistenceSignal}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  <span className={`font-medium ${
                    cluster.confidence >= 85 ? 'text-accent-green' :
                    cluster.confidence >= 70 ? 'text-accent-yellow' : 'text-accent-orange'
                  }`}>
                    {cluster.confidence}% confidence
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                <TrendingUp className="w-3 h-3 text-text-muted" />
                <span className="text-[10px] text-text-muted">Key dimensions:</span>
                {cluster.primaryExplanatoryDimensions?.slice(0, 2).map((dim, idx) => (
                  <Badge key={idx} variant="secondary" className="text-[9px] px-1.5 py-0">
                    {dim}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Mini Chart */}
          <div className="-mx-2 mb-3">
            <TrendChart data={cluster.chartData} color={severityColors[cluster.severity]} height={60} />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: severityColors[cluster.severity] }}
                />
                <span className="text-sm font-medium text-text-secondary capitalize">
                  {cluster.status}
                </span>
              </div>
              <span className="text-xs text-text-muted whitespace-nowrap">
                • Started {formatRelativeTime(cluster.startTime)}
              </span>
            </div>
            <button className="flex items-center gap-1 text-sm font-medium text-accent-blue hover:text-accent-blue/80 transition-colors whitespace-nowrap flex-shrink-0">
              View Details
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
