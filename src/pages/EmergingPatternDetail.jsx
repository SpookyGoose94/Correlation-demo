import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, AlertTriangle, Activity, ArrowUp, Target, Clock, Server, Layers } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { getEmergingPatternDetail, impactClusters, formatRelativeTime } from '../data/mockData';

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  info: '#22d3ee',
};

const patternTypeLabels = {
  new_pattern: 'New Pattern',
  coverage_increase: 'Coverage Increase',
  signal_shift: 'Signal Shift',
};

const patternTypeIcons = {
  new_pattern: TrendingUp,
  coverage_increase: ArrowUp,
  signal_shift: Activity,
};

export default function EmergingPatternDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pattern = getEmergingPatternDetail(id);

  if (!pattern) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-text-secondary text-lg mb-4">Emerging pattern not found</p>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  const Icon = patternTypeIcons[pattern.type];

  // Get associated cluster objects
  const associatedClusterObjects = pattern.associatedClusters
    .map(clusterId => impactClusters.find(c => c.id === clusterId))
    .filter(Boolean);

  const breadcrumbs = [
    { label: 'Alert Correlation', path: '/' },
    { label: 'Dashboard', path: '/' },
    { label: `Emerging: ${patternTypeLabels[pattern.type]}`, path: null },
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
                className="capitalize flex items-center gap-1.5"
              >
                <Icon className="w-3 h-3" />
                {patternTypeLabels[pattern.type]}
              </Badge>
              <Badge
                variant="secondary"
                style={{
                  backgroundColor: `${severityColors[pattern.severity]}20`,
                  color: severityColors[pattern.severity],
                }}
              >
                {pattern.severity}
              </Badge>
              <Badge
                variant="secondary"
                className="font-semibold"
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
            <h1 className="text-3xl font-bold text-text-primary mb-2">{pattern.title}</h1>
            <p className="text-text-secondary text-lg mb-2">{pattern.description}</p>
            <p className="text-sm text-text-muted flex items-center gap-2">
              <Clock className="w-4 h-4" />
              First detected {formatRelativeTime(pattern.detectedAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Baseline Comparison Card - Prominent */}
      <Card className="mb-6 border-accent-blue/30 bg-background-secondary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-accent-blue" />
            Baseline Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            {/* Previous Period */}
            <div className="text-center p-4 rounded-lg bg-background-tertiary border border-border">
              <div className="text-sm text-text-muted mb-2">Previous Period</div>
              <div className="text-xs text-text-muted mb-3">({pattern.baseline.period})</div>
              <div className="text-4xl font-bold text-text-secondary">
                {pattern.baseline.previousValue}
                {pattern.type !== 'signal_shift' && <span className="text-lg text-text-muted ml-1">
                  {pattern.type === 'coverage_increase' ? '%' : ' issues'}
                </span>}
              </div>
              {pattern.type === 'signal_shift' && (
                <div className="text-sm text-text-muted mt-2">
                  Dominant: <span className="font-semibold text-text-primary">{pattern.baseline.previousSignal}</span>
                </div>
              )}
            </div>

            {/* Change Arrow */}
            <div className="flex items-center justify-center">
              <div className="text-center">
                <ArrowUp className={`w-12 h-12 mx-auto mb-2 ${
                  pattern.severity === 'critical' ? 'text-accent-red' :
                  pattern.severity === 'high' ? 'text-accent-orange' :
                  'text-accent-yellow'
                }`} />
                <div className="text-2xl font-bold" style={{
                  color: pattern.severity === 'critical' ? severityColors.critical :
                         pattern.severity === 'high' ? severityColors.high :
                         severityColors.medium
                }}>
                  {pattern.change}
                </div>
                <div className="text-xs text-text-muted mt-1">
                  {pattern.type === 'signal_shift' ? 'Shift detected' : 'Magnitude of change'}
                </div>
              </div>
            </div>

            {/* Current Period */}
            <div className="text-center p-4 rounded-lg border-2" style={{
              borderColor: pattern.severity === 'critical' ? severityColors.critical :
                          pattern.severity === 'high' ? severityColors.high :
                          severityColors.medium,
              backgroundColor: pattern.severity === 'critical' ? '#f8717115' :
                              pattern.severity === 'high' ? '#fb923c15' :
                              '#fbbf2415'
            }}>
              <div className="text-sm text-text-muted mb-2">Current Period</div>
              <div className="text-xs text-text-muted mb-3">(last 24 hours)</div>
              <div className="text-4xl font-bold text-text-primary">
                {pattern.baseline.currentValue}
                {pattern.type !== 'signal_shift' && <span className="text-lg text-text-muted ml-1">
                  {pattern.type === 'coverage_increase' ? '%' : ' issues'}
                </span>}
              </div>
              {pattern.type === 'signal_shift' && (
                <div className="text-sm text-text-muted mt-2">
                  Dominant: <span className="font-semibold text-text-primary">{pattern.baseline.currentSignal}</span>
                </div>
              )}
            </div>
          </div>

          {/* Threshold Indicator */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm">
              <AlertTriangle className="w-4 h-4 text-accent-orange" />
              <span className="text-text-muted">
                This change <span className="font-semibold text-text-primary">exceeded the ±20% threshold</span> for
                meaningful pattern emergence
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Pattern Confidence</div>
            <div className="text-3xl font-bold text-text-primary">{pattern.confidence}%</div>
            <div className="text-xs text-accent-green mt-1">High confidence</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Impacted Services</div>
            <div className="text-3xl font-bold text-text-primary">{pattern.impactedServices.length}</div>
            <div className="text-xs text-text-muted mt-1">services affected</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Correlated Clusters</div>
            <div className="text-3xl font-bold text-accent-cyan">{pattern.associatedClusters.length}</div>
            <div className="text-xs text-text-muted mt-1">active clusters</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Pattern Stability</div>
            <div className="text-2xl font-bold capitalize" style={{
              color: pattern.trend === 'increasing' ? severityColors.high :
                     pattern.trend === 'decreasing' ? severityColors.low :
                     severityColors.medium
            }}>
              {pattern.trend}
            </div>
            <div className="text-xs text-text-muted mt-1">trend direction</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Trend & Business Context */}
        <div className="col-span-2 space-y-6">
          {/* Emergence Timeline Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Pattern Emergence Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-text-muted mb-4">
                Shows how the pattern emerged over the past 7 days compared to baseline
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={pattern.emergenceTimeline}>
                  <defs>
                    <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={severityColors[pattern.severity]} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={severityColors[pattern.severity]} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis
                    dataKey="date"
                    stroke="#888"
                    tick={{ fill: '#888', fontSize: 12 }}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="#888" tick={{ fill: '#888', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #333',
                      borderRadius: '6px',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <ReferenceLine
                    y={pattern.baseline.previousValue}
                    stroke="#888"
                    strokeDasharray="5 5"
                    label={{ value: 'Baseline', fill: '#888', fontSize: 12 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={severityColors[pattern.severity]}
                    fill="url(#colorCurrent)"
                    strokeWidth={2}
                    name={pattern.type === 'coverage_increase' ? 'Coverage %' : 'Issue Count'}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Business Context & Impact Assessment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Business Context & Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-2">What This Means</h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {pattern.businessContext}
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-3">Estimated Impact</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {pattern.estimatedImpact.map((impact, index) => (
                      <div key={index} className="p-3 rounded-lg bg-background-tertiary">
                        <div className="text-xs text-text-muted mb-1">{impact.label}</div>
                        <div className="text-lg font-bold text-text-primary">{impact.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Recommended Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pattern.recommendedActions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-background-tertiary border border-border"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {action.priority === 'immediate' && <span className="text-accent-red text-lg">🔴</span>}
                      {action.priority === 'short-term' && <span className="text-accent-orange text-lg">🟡</span>}
                      {action.priority === 'long-term' && <span className="text-accent-green text-lg">🟢</span>}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-text-muted capitalize mb-1">{action.priority}</div>
                      <div className="text-sm text-text-primary">{action.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Clusters & Services */}
        <div className="space-y-6">
          {/* Associated Clusters */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Correlated Clusters ({associatedClusterObjects.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {associatedClusterObjects.length > 0 ? (
                <div className="space-y-3">
                  {associatedClusterObjects.map((cluster) => (
                    <div
                      key={cluster.id}
                      onClick={() => navigate(`/clusters/${cluster.id}`)}
                      className="p-3 rounded-lg bg-background-tertiary border border-border hover:border-accent-blue cursor-pointer transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-semibold text-text-primary line-clamp-1">
                          {cluster.name}
                        </h4>
                        <Badge
                          variant="secondary"
                          className="text-xs capitalize ml-2"
                          style={{
                            backgroundColor: `${severityColors[cluster.severity]}20`,
                            color: severityColors[cluster.severity],
                          }}
                        >
                          {cluster.severity}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-text-muted">
                        <span>{cluster.issues} issues</span>
                        <span>•</span>
                        <span>{cluster.services} services</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-text-muted">
                    No active clusters associated with this pattern
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Detection Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Detection Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pattern.detectionEvents.map((event, index) => {
                  const isLast = index === pattern.detectionEvents.length - 1;
                  return (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: severityColors[event.severity] }}
                        />
                        {!isLast && (
                          <div className="w-0.5 h-full bg-border mt-1" style={{ minHeight: '24px' }} />
                        )}
                      </div>
                      <div className="flex-1 pb-2">
                        <div className="text-sm text-text-primary mb-1">{event.event}</div>
                        <div className="text-xs text-text-muted">
                          {formatRelativeTime(event.time)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Impacted Services */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Server className="w-4 h-4" />
                Impacted Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {pattern.impactedServices.map((service, index) => (
                  <Badge key={index} variant="secondary" className="font-mono text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
