import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle2, Activity, AlertTriangle, Info, TrendingUp, Zap, Link as LinkIcon, PlayCircle, Server, FileText } from 'lucide-react';
import Layout from '../components/Layout';
import InsightPanel from '../components/InsightPanel';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { getActivityDetail, formatRelativeTime, getInsight } from '../data/mockData';

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  info: '#22d3ee',
  success: '#34d399',
};

const statusIcons = {
  active: Activity,
  triggered: Zap,
  resolved: CheckCircle2,
};

const statusColors = {
  active: '#fb923c',
  triggered: '#fbbf24',
  resolved: '#34d399',
};

export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = getActivityDetail(id);
  const activityInsight = getInsight(id);

  if (!activity) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-text-secondary text-lg mb-4">Activity not found</p>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  const StatusIcon = statusIcons[activity.status] || Activity;

  const breadcrumbs = [
    { label: 'Alert Correlation', path: '/' },
    { label: 'Dashboard', path: '/' },
    { label: 'Activity Details', path: null },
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
              <Badge
                variant="secondary"
                className="capitalize"
                style={{
                  backgroundColor: `${statusColors[activity.status]}20`,
                  color: statusColors[activity.status],
                }}
              >
                <StatusIcon className="w-3 h-3 mr-1" />
                {activity.status}
              </Badge>
              <Badge
                variant="secondary"
                style={{
                  backgroundColor: `${severityColors[activity.severity]}20`,
                  color: severityColors[activity.severity],
                }}
              >
                {activity.severity}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {activity.type}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">{activity.title}</h1>
            <p className="text-text-secondary text-lg">{activity.description}</p>
          </div>
        </div>
      </div>

      {/* Actionable Insight Panel */}
      {activityInsight && (
        <div className="mb-6">
          <InsightPanel insight={activityInsight} />
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Detected</div>
            <div className="text-lg font-semibold text-text-primary">
              {formatRelativeTime(activity.detectedAt)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Affected Services</div>
            <div className="text-3xl font-bold text-text-primary">{activity.affectedServices?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">
              {activity.type === 'correlation' ? 'Total Signals' : activity.type === 'cluster' ? 'Signals Added' : activity.type === 'rule' ? 'Actions' : 'Duration'}
            </div>
            <div className="text-3xl font-bold text-accent-cyan">
              {activity.type === 'correlation' ? activity.metrics?.totalSignals :
               activity.type === 'cluster' ? activity.metrics?.signalsAdded :
               activity.type === 'rule' ? activity.metrics?.actionsExecuted :
               activity.duration}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">
              {activity.type === 'correlation' || activity.type === 'rule' ? 'Confidence' : activity.type === 'cluster' ? 'Total Updates' : 'MTTR'}
            </div>
            <div className="text-3xl font-bold text-accent-cyan">
              {activity.type === 'correlation' || activity.type === 'rule' ? `${activity.metrics?.correlationConfidence || activity.metrics?.confidence}%` :
               activity.type === 'cluster' ? activity.metrics?.totalUpdates :
               activity.impactMetrics?.mttr}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Timeline & Type-Specific Content */}
        <div className="col-span-2 space-y-6">
          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activity.timeline?.map((event, index) => {
                  const isLast = index === activity.timeline.length - 1;
                  return (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: severityColors[event.severity] }}
                        />
                        {!isLast && (
                          <div className="w-0.5 h-full bg-border mt-1" style={{ minHeight: '20px' }} />
                        )}
                      </div>
                      <div className="flex-1 pb-3">
                        <p className="text-sm text-text-primary mb-1">{event.event}</p>
                        <span className="text-xs text-text-muted">{formatRelativeTime(event.time)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Type-Specific Content */}
          {activity.type === 'correlation' && activity.correlatedSignals && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LinkIcon className="w-5 h-5" />
                  Correlated Signals ({activity.correlatedSignals.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.correlatedSignals.map((signal, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-background-tertiary border border-border"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm font-mono text-text-muted">{signal.source}</span>
                      <Badge
                        variant="secondary"
                        className="text-xs"
                        style={{
                          backgroundColor: `${severityColors[signal.severity]}20`,
                          color: severityColors[signal.severity],
                        }}
                      >
                        {signal.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-text-primary mb-2">{signal.message}</p>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <span>{signal.count} occurrences</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activity.type === 'cluster' && activity.changes && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Cluster Changes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.changes.map((change, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-background-tertiary border border-border"
                  >
                    <div className="flex-1">
                      <div className="text-sm font-medium text-text-primary mb-1">{change.field}</div>
                      <div className="flex items-center gap-3 text-xs text-text-muted">
                        <span>Before: {change.before}</span>
                        <span>→</span>
                        <span>After: {change.after}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {change.change}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activity.type === 'cluster' && activity.newSignals && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  New Signals Added ({activity.newSignals.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.newSignals.map((signal, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-background-tertiary border border-border"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm font-mono text-text-muted">{signal.source}</span>
                      <span className="text-xs text-text-muted">{formatRelativeTime(signal.time)}</span>
                    </div>
                    <p className="text-sm text-text-primary">{signal.message}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activity.type === 'rule' && activity.actions && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Actions Executed ({activity.actions.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.actions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-3 rounded-lg bg-background-tertiary border border-border"
                  >
                    <div className="flex-1">
                      <p className="text-sm text-text-primary mb-1">{action.action}</p>
                      <div className="flex items-center gap-2 text-xs text-text-muted">
                        <span>{formatRelativeTime(action.timestamp)}</span>
                        {action.ticketId && (
                          <>
                            <span>•</span>
                            <span className="font-mono">{action.ticketId}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: action.status === 'completed' ? '#10b981' : '#eab308',
                        color: action.status === 'completed' ? '#10b981' : '#eab308',
                      }}
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {action.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activity.status === 'resolved' && activity.signals && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Resolved Signals ({activity.signals.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.signals.map((signal, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-background-tertiary border border-border"
                  >
                    <div>
                      <div className="text-sm font-mono text-text-primary mb-1">{signal.source}</div>
                      <div className="text-xs text-text-muted">Duration: {signal.duration}</div>
                    </div>
                    <Badge
                      variant="outline"
                      style={{ borderColor: '#10b981', color: '#10b981' }}
                    >
                      {signal.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Context & Details */}
        <div className="space-y-6">
          {/* Related Cluster */}
          {activity.relatedCluster && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Related Cluster</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => navigate(`/clusters/${activity.relatedCluster}`)}
                >
                  View Cluster Details
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Affected Services */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Server className="w-4 h-4" />
                Affected Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {activity.affectedServices?.map((service, index) => (
                  <Badge key={index} variant="secondary" className="font-mono text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trigger Conditions (for correlation) */}
          {activity.triggerConditions && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Trigger Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.triggerConditions.map((condition, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-2 mb-1">
                      {condition.matched ? (
                        <CheckCircle2 className="w-4 h-4 text-accent-green mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-text-muted mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm text-text-primary">{condition.condition}</p>
                        <p className="text-xs text-accent-cyan mt-0.5">{condition.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Matched Conditions (for rules) */}
          {activity.matchedConditions && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Matched Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activity.matchedConditions.map((condition, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-2 mb-1">
                      {condition.matched ? (
                        <CheckCircle2 className="w-4 h-4 text-accent-green mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-text-muted mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm text-text-primary">{condition.condition}</p>
                        <p className="text-xs text-accent-cyan mt-0.5">{condition.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Rule Definition (for rules) */}
          {activity.ruleDefinition && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Rule Definition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-text-muted mb-1">Name</div>
                  <p className="text-sm text-text-primary">{activity.ruleDefinition.name}</p>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">ID</div>
                  <p className="text-sm font-mono text-text-primary">{activity.ruleDefinition.id}</p>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Priority</div>
                  <Badge variant="secondary" className="capitalize">
                    {activity.ruleDefinition.priority}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Description</div>
                  <p className="text-sm text-text-secondary">{activity.ruleDefinition.description}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Resolution Summary (for resolved) */}
          {activity.resolutionSummary && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Resolution Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-text-muted mb-1">Root Cause</div>
                  <p className="text-sm text-text-primary">{activity.resolutionSummary.rootCause}</p>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Resolution Action</div>
                  <p className="text-sm text-text-primary">{activity.resolutionSummary.resolutionAction}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                  <div>
                    <div className="text-xs text-text-muted mb-1">Total Signals</div>
                    <div className="text-lg font-semibold text-text-primary">
                      {activity.resolutionSummary.totalSignals}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-text-muted mb-1">Peak Severity</div>
                    <Badge
                      variant="outline"
                      className="capitalize"
                      style={{
                        borderColor: severityColors[activity.resolutionSummary.peakSeverity],
                        color: severityColors[activity.resolutionSummary.peakSeverity],
                      }}
                    >
                      {activity.resolutionSummary.peakSeverity}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Impact Metrics (for resolved) */}
          {activity.impactMetrics && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Impact Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-text-muted mb-1">MTTR</div>
                  <div className="text-2xl font-bold text-accent-cyan">{activity.impactMetrics.mttr}</div>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Total Alerts</div>
                  <div className="text-lg font-semibold text-text-primary">{activity.impactMetrics.totalAlerts}</div>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Peak Services Affected</div>
                  <div className="text-lg font-semibold text-text-primary">{activity.impactMetrics.peakAffectedServices}</div>
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-1">Users Impacted</div>
                  <p className="text-sm text-text-primary">{activity.impactMetrics.usersImpacted}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
