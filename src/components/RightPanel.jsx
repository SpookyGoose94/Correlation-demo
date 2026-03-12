import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { topAffectedServices } from '../data/mockData';

const statusColors = {
  critical: 'bg-accent-red',
  high: 'bg-accent-orange',
  medium: 'bg-accent-yellow',
  low: 'bg-accent-green',
};

export default function RightPanel() {
  return (
    <div className="w-80 bg-background-primary border-l border-border overflow-y-auto h-full">
      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-2xl font-bold text-text-primary">127</div>
              <div className="text-xs text-text-muted">Correlations today</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-text-primary">8.4 min</div>
              <div className="text-xs text-text-muted">Mean time to detect</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent-green">91%</div>
              <div className="text-xs text-text-muted">Correlation accuracy</div>
            </div>
          </CardContent>
        </Card>

        {/* Top Affected Services */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Top Affected Services</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topAffectedServices.map((service) => (
              <div key={service.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div className={`w-2 h-2 rounded-full ${statusColors[service.status]} flex-shrink-0`} />
                  <span className="text-sm text-text-primary truncate font-mono">
                    {service.name}
                  </span>
                </div>
                <Badge variant="outline" className="flex-shrink-0">
                  {service.incidents}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
