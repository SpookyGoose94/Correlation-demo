import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, AlertCircle, Activity, Calendar } from 'lucide-react';
import Layout from '../components/Layout';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { correlations, impactClusters, formatRelativeTime } from '../data/mockData';

const severityColors = {
  critical: 'bg-accent-red',
  high: 'bg-accent-orange',
  medium: 'bg-accent-yellow',
  low: 'bg-accent-green',
};

export default function Correlations() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCorrelations = correlations.filter((corr) =>
    corr.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getClusterName = (clusterId) => {
    const cluster = impactClusters.find((c) => c.id === clusterId);
    return cluster ? cluster.name : 'Unknown';
  };

  return (
    <Layout breadcrumbs={['Alert Correlation', 'Correlations']} title="All Correlations">
      <div className="space-y-6">
        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <Input
              placeholder="Search correlations..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2">
            Cluster
            <ChevronDown className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            Severity
            <ChevronDown className="w-4 h-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            Time Range
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-text-secondary">
            Showing {filteredCorrelations.length} of {correlations.length} correlations
          </p>
        </div>

        {/* Table */}
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-background-secondary border-b border-border">
              <tr>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Correlation
                </th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Cluster
                </th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Signals
                </th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Confidence
                </th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Rule
                </th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-6 py-3">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredCorrelations.map((correlation) => (
                <tr
                  key={correlation.id}
                  className="hover:bg-background-secondary/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/correlations/${correlation.id}`)}
                >
                  <td className="px-6 py-4">
                    <div className={`w-2 h-2 rounded-full ${severityColors[correlation.severity]}`} />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-text-primary text-sm">{correlation.title}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="text-xs">
                      {getClusterName(correlation.clusterId)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-text-muted" />
                      <span className="text-sm text-text-primary">{correlation.signals.length}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-background-secondary rounded-full h-1.5 w-16">
                        <div
                          className="bg-accent-blue h-1.5 rounded-full"
                          style={{ width: `${correlation.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-text-primary">{correlation.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-text-secondary font-mono text-xs">{correlation.rule}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-text-muted">{formatRelativeTime(correlation.timestamp)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
