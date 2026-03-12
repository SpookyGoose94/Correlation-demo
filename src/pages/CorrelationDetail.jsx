import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ServiceTopology from '../components/ServiceTopology';
import IssueDetailModal from '../components/IssueDetailModal';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { AlertCircle, Activity, Calendar, GitBranch, Network, Clock, TrendingUp } from 'lucide-react';
import { getCorrelationDetail, formatRelativeTime } from '../data/mockData';

const severityConfig = {
  critical: {
    color: 'text-accent-red',
    bg: 'bg-accent-red/10',
    border: 'border-accent-red/30',
  },
  high: {
    color: 'text-accent-orange',
    bg: 'bg-accent-orange/10',
    border: 'border-accent-orange/30',
  },
  medium: {
    color: 'text-accent-yellow',
    bg: 'bg-accent-yellow/10',
    border: 'border-accent-yellow/30',
  },
  low: {
    color: 'text-accent-green',
    bg: 'bg-accent-green/10',
    border: 'border-accent-green/30',
  },
};

const signalTypeIcons = {
  alert: AlertCircle,
  event: Calendar,
  issue: Activity,
};

export default function CorrelationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const correlation = getCorrelationDetail(id);
  const [selectedIssue, setSelectedIssue] = useState(null);

  if (!correlation) {
    return (
      <Layout breadcrumbs={['Alert Correlation', 'Correlations', 'Not Found']}>
        <div className="text-center py-12">
          <p className="text-text-secondary">Correlation not found</p>
          <Button className="mt-4" onClick={() => navigate('/correlations')}>
            Back to Correlations
          </Button>
        </div>
      </Layout>
    );
  }

  const config = severityConfig[correlation.severity] || severityConfig.medium;

  return (
    <Layout
      breadcrumbs={['Alert Correlation', 'Correlations', correlation.title]}
      showRightPanel={false}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-text-primary">{correlation.title}</h1>
              <Badge
                className={`${config.color} ${config.bg} border ${config.border}`}
              >
                {correlation.severity}
              </Badge>
              <Badge className="bg-background-tertiary text-accent-cyan">
                {correlation.confidence}% confidence
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                Detected {formatRelativeTime(correlation.timestamp)}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Activity className="w-4 h-4" />
                {correlation.signals.length} signals
              </span>
              <span>•</span>
              <span className="font-mono text-xs">{correlation.rule}</span>
            </div>
          </div>
          <Button onClick={() => navigate('/correlations')} variant="outline">
            Back to List
          </Button>
        </div>

        {/* Summary Card */}
        <Card className={`border-2 ${config.border} ${config.bg}`}>
          <CardContent className="p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-2">Correlation Summary</h3>
            <p className="text-sm text-text-primary leading-relaxed">
              {correlation.summary}
            </p>
          </CardContent>
        </Card>

        {/* Timeline & Topology - Side by Side */}
        <div className="grid grid-cols-2 gap-6">
          {/* Event Timeline */}
          <section>
            <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
              <GitBranch className="w-5 h-5" />
              Event Timeline
            </h2>
            <Card className="h-[480px] flex flex-col">
              <CardContent className="p-4 flex-1 overflow-y-auto">
                <div className="space-y-3">
                  {correlation.timeline.map((event, index) => {
                    const isLast = index === correlation.timeline.length - 1;
                    const eventConfig = severityConfig[event.severity] || severityConfig.medium;
                    return (
                      <div key={index}>
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold border-2`}
                            style={{
                              backgroundColor: `${eventConfig.bg}`,
                              borderColor: eventConfig.color.replace('text-', ''),
                            }}
                          >
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-text-primary mb-1">
                              {event.event}
                            </div>
                            <p className="text-xs text-text-secondary mb-2 leading-relaxed">
                              {event.description}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-text-muted">
                              <span className="truncate font-mono">{event.source}</span>
                              <span>•</span>
                              <span className="whitespace-nowrap">
                                {formatRelativeTime(event.time)}
                              </span>
                            </div>
                          </div>
                        </div>
                        {!isLast && (
                          <div className="ml-3.5 my-2">
                            <div className="w-px h-4 bg-border" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Service Topology */}
          <section>
            <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
              <Network className="w-5 h-5" />
              Impact Topology
            </h2>
            <div className="h-[480px]">
              <ServiceTopology
                nodes={correlation.topology.nodes}
                connections={correlation.topology.connections}
              />
            </div>
          </section>
        </div>

        {/* Correlated Signals - Full Width */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Correlated Signals
          </h2>
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {correlation.signals.map((signal, index) => {
                  const Icon = signalTypeIcons[signal.type] || Activity;
                  return (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-background-tertiary border border-border hover:border-border-hover transition-colors cursor-pointer"
                      onClick={() => setSelectedIssue({
                        id: `${id}-signal-${index}`,
                        name: signal.message,
                        timestamp: new Date(),
                        severity: correlation.severity,
                        source: signal.source,
                      })}
                    >
                      <div className="flex items-start gap-3">
                        <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.color}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {signal.type}
                            </Badge>
                            <span className="text-xs text-text-muted font-mono truncate">
                              {signal.source}
                            </span>
                          </div>
                          <p className="text-sm text-text-primary">{signal.message}</p>
                          {signal.metadata && (
                            <div className="mt-2 flex flex-wrap gap-2">
                              {Object.entries(signal.metadata).map(([key, value]) => (
                                <Badge key={key} className="text-xs bg-background-tertiary text-text-secondary">
                                  {key}: {value}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Related Cluster */}
        {correlation.relatedCluster && (
          <section>
            <h2 className="text-lg font-bold text-text-primary mb-4">Related Impact Cluster</h2>
            <Card
              className="cursor-pointer hover:border-accent-blue transition-colors"
              onClick={() => navigate(`/clusters/${correlation.clusterId}`)}
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary mb-1">
                      {correlation.relatedCluster.name}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {correlation.relatedCluster.alerts} alerts • {correlation.relatedCluster.services} services affected
                    </p>
                  </div>
                  <Button variant="outline">View Cluster</Button>
                </div>
              </CardContent>
            </Card>
          </section>
        )}
      </div>

      {/* Issue Detail Modal */}
      {selectedIssue && (
        <IssueDetailModal
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
        />
      )}
    </Layout>
  );
}
