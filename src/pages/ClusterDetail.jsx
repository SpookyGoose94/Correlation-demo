import { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, AlertCircle, Clock, CheckCircle2, XCircle, Activity, Server, Database, Zap, Link as LinkIcon, Flag } from 'lucide-react';
import Layout from '../components/Layout';
import InsightPanel from '../components/InsightPanel';
import IRCAModal from '../components/IRCAModal';
import IssueDetailModal from '../components/IssueDetailModal';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { getClusterDetail, formatRelativeTime, getInsight, getIRCAAnalysis } from '../data/mockData';

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  info: '#22d3ee',
  success: '#34d399',
};

const typeIcons = {
  alert: AlertCircle,
  event: Activity,
  issue: Flag,
};

const signalGroupColors = {
  deployment: '#60a5fa',
  latency: '#22d3ee',
  errors: '#f87171',
  infrastructure: '#a78bfa',
  'external-dependency': '#fbbf24',
  business: '#34d399',
};

export default function ClusterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const cluster = getClusterDetail(id);
  const clusterInsight = getInsight(id);
  const ircaAnalysis = getIRCAAnalysis(id);
  const [isIRCAModalOpen, setIsIRCAModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Check if we came from a pattern detail page
  const fromPattern = location.state?.fromPattern;

  if (!cluster) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-text-secondary text-lg mb-4">Cluster not found</p>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  const categoryLabels = {
    deployment: 'Deployment',
    latency: 'Latency',
    errors: 'Errors',
    infrastructure: 'Infrastructure',
  };

  // Build breadcrumbs based on navigation context
  const breadcrumbs = fromPattern
    ? [
        { label: 'Alert Correlation', path: '/' },
        { label: 'Dashboard', path: '/' },
        { label: fromPattern.label, path: `/patterns/${fromPattern.id}` },
        { label: `Cluster: ${categoryLabels[cluster.category]}`, path: null },
      ]
    : [
        { label: 'Alert Correlation', path: '/' },
        { label: 'Dashboard', path: '/' },
        { label: `Cluster: ${categoryLabels[cluster.category]}`, path: null },
      ];

  return (
    <Layout breadcrumbs={breadcrumbs}>
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="mb-4 text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-text-primary">{cluster.name}</h1>
              <Badge
                variant="secondary"
                className="capitalize"
                style={{
                  backgroundColor: `${severityColors[cluster.severity]}20`,
                  color: severityColors[cluster.severity]
                }}
              >
                {cluster.severity}
              </Badge>
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: severityColors[cluster.severity] }}
                />
                <span className="text-sm font-medium text-text-secondary capitalize">
                  {cluster.status}
                </span>
              </div>
            </div>
            <p className="text-text-secondary text-lg">{cluster.description}</p>
          </div>
        </div>
      </div>

      {/* Actionable Insight Panel */}
      {clusterInsight && (
        <div className="mb-6">
          <InsightPanel insight={clusterInsight} />
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Issues</div>
            <div className="text-3xl font-bold text-text-primary">{cluster.issues}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Alerts</div>
            <div className="text-3xl font-bold text-text-primary">{cluster.alerts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Services Affected</div>
            <div className="text-3xl font-bold text-text-primary">{cluster.services}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Confidence</div>
            <div className="text-3xl font-bold text-accent-cyan">{cluster.confidence}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Timeline & Signals */}
        <div className="col-span-2 space-y-6">
          {/* Unified Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Unified Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cluster.timeline.map((event, index) => {
                  const Icon = typeIcons[event.type] || Activity;
                  const isLast = index === cluster.timeline.length - 1;

                  return (
                    <div key={index} className="flex gap-3">
                      {/* Timeline line */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            backgroundColor: `${severityColors[event.severity]}20`,
                            color: severityColors[event.severity]
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        {!isLast && (
                          <div className="w-0.5 h-full bg-border mt-1" style={{ minHeight: '20px' }} />
                        )}
                      </div>

                      {/* Event content */}
                      <div className="flex-1 pb-4">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs capitalize">
                              {event.type}
                            </Badge>
                            <span className="text-sm font-mono text-text-muted">{event.source}</span>
                          </div>
                          <span className="text-xs text-text-muted">
                            {formatRelativeTime(event.time)}
                          </span>
                        </div>
                        <p className="text-sm text-text-secondary">{event.message}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Grouped Signal Inventory */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="w-5 h-5" />
                Grouped Signal Inventory
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(cluster.signalGroups).map(([groupName, signals]) => (
                <div key={groupName}>
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-1 h-5 rounded"
                      style={{ backgroundColor: signalGroupColors[groupName] || '#6b7280' }}
                    />
                    <h4 className="font-semibold text-text-primary capitalize">
                      {groupName.replace('-', ' ')} ({signals.length})
                    </h4>
                  </div>
                  <div className="space-y-2 ml-4">
                    {signals.map((signal, index) => (
                      <div
                        key={index}
                        className="p-3 rounded-lg bg-background-tertiary border border-border hover:border-border-hover transition-colors cursor-pointer"
                        onClick={() => setSelectedIssue({
                          id: `${id}-signal-${groupName}-${index}`,
                          name: signal.message,
                          timestamp: signal.time,
                          severity: cluster.severity,
                          source: signal.source,
                        })}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-sm font-mono text-text-muted">{signal.source}</span>
                          <span className="text-xs text-text-muted">
                            {formatRelativeTime(signal.time)}
                          </span>
                        </div>
                        <p className="text-sm text-text-secondary mb-2">{signal.message}</p>
                        {signal.metadata && (
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(signal.metadata).map(([key, value]) => (
                              <Badge key={key} variant="secondary" className="text-xs">
                                {key}: {typeof value === 'object' ? JSON.stringify(value) : value}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Context & Actions */}
        <div className="space-y-6">
          {/* Primary Dimensions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Primary Explanatory Dimensions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {cluster.primaryDimensions.map((dim, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-text-secondary capitalize">
                      {dim.name.replace('-', ' ')}
                    </span>
                    <span className="text-xs text-accent-cyan font-semibold">
                      {dim.confidence}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-background-tertiary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-cyan rounded-full transition-all"
                        style={{ width: `${dim.confidence}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-text-primary mt-1 font-mono">{dim.value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* IRCA Context */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="w-4 h-4" />
                Root Cause Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-xs text-text-muted mb-1">Status</div>
                <Badge
                  variant="secondary"
                  className="capitalize"
                  style={{
                    backgroundColor: cluster.ircaContext.status === 'available' ? '#34d39920' : '#fbbf2420',
                    color: cluster.ircaContext.status === 'available' ? '#34d399' : '#fbbf24',
                  }}
                >
                  {cluster.ircaContext.status === 'available' ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Available
                    </>
                  ) : (
                    <>
                      <Activity className="w-3 h-3 mr-1 animate-pulse" />
                      In Progress
                    </>
                  )}
                </Badge>
              </div>

              <div>
                <div className="text-xs text-text-muted mb-1">Probable Root Cause</div>
                <p className="text-sm text-text-primary">{cluster.ircaContext.probableRootCause}</p>
              </div>

              <div>
                <div className="text-xs text-text-muted mb-1">Confidence</div>
                <div className="text-2xl font-bold text-accent-cyan">
                  {cluster.ircaContext.confidence}%
                </div>
              </div>

              <div>
                <div className="text-xs text-text-muted mb-1">Related Traces</div>
                <div className="text-lg font-semibold text-text-primary">
                  {cluster.ircaContext.relatedTraces}
                </div>
              </div>

              <Button
                className="w-full mt-3"
                variant="outline"
                onClick={() => setIsIRCAModalOpen(true)}
              >
                View Full Analysis
              </Button>
            </CardContent>
          </Card>

          {/* Affected Entities */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Affected Entities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {cluster.affectedEntities.map((entity, index) => (
                  <div
                    key={index}
                    className="p-2 rounded bg-background-tertiary border border-border text-sm"
                  >
                    <div className="font-mono text-text-primary">{entity.name}</div>
                    <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
                      <Badge variant="secondary" className="text-xs">
                        {entity.type}
                      </Badge>
                      <span>{entity.environment}</span>
                      <span>•</span>
                      <span>{entity.region}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* User Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                <XCircle className="w-4 h-4 mr-2" />
                Unlink Signal
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <LinkIcon className="w-4 h-4 mr-2" />
                Refine Correlation Rule
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Flag className="w-4 h-4 mr-2" />
                Mark as Noisy/Expected
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* IRCA Full Analysis Modal */}
      <IRCAModal
        open={isIRCAModalOpen}
        onClose={() => setIsIRCAModalOpen(false)}
        analysis={ircaAnalysis}
      />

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
