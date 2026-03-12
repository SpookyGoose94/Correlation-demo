import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Activity, Layers, MapPin, Server } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Layout from '../components/Layout';
import InsightPanel from '../components/InsightPanel';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { getPatternDetail, impactClusters, formatRelativeTime, getInsight } from '../data/mockData';

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  info: '#22d3ee',
};

const patternTypeLabels = {
  spike: 'Spike',
  trend: 'Trend',
  repetition: 'Repetition',
  'cross-service': 'Cross-Service',
};

const patternTypeDescriptions = {
  spike: 'Sudden increase in correlated issues over a short time window',
  trend: 'Gradual change in correlation patterns over extended period',
  repetition: 'Recurring correlation pattern at regular intervals',
  'cross-service': 'Correlation spanning multiple services or regions',
};

export default function PatternDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pattern = getPatternDetail(id);
  const patternInsight = getInsight(id);

  if (!pattern) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-text-secondary text-lg mb-4">Pattern not found</p>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Get associated cluster objects
  const associatedClusterObjects = pattern.associatedClusters
    .map(clusterId => impactClusters.find(c => c.id === clusterId))
    .filter(Boolean);

  const breadcrumbs = [
    { label: 'Alert Correlation', path: '/' },
    { label: 'Dashboard', path: '/' },
    { label: `Pattern: ${patternTypeLabels[pattern.type]}`, path: null },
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
              <Badge variant="outline" className="capitalize">
                {patternTypeLabels[pattern.type]} Pattern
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
            </div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">{pattern.title}</h1>
            <p className="text-text-secondary text-lg mb-2">{pattern.description}</p>
            <p className="text-sm text-text-muted">{patternTypeDescriptions[pattern.type]}</p>
          </div>
        </div>
      </div>

      {/* Actionable Insight Panel */}
      {patternInsight && (
        <div className="mb-6">
          <InsightPanel insight={patternInsight} />
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Correlated Issues</div>
            <div className="text-3xl font-bold text-text-primary">{pattern.metrics.count}</div>
            <div className="text-xs text-accent-green mt-1">{pattern.metrics.change}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Coverage</div>
            <div className="text-3xl font-bold text-accent-cyan">{pattern.coverage}%</div>
            <div className="text-xs text-text-muted mt-1">of total issues</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Affected Services</div>
            <div className="text-3xl font-bold text-text-primary">{pattern.affectedServices.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Week-over-Week</div>
            <div className="text-2xl font-bold text-accent-orange">{pattern.weekOverWeekChange}</div>
            <div className="text-xs text-text-muted mt-1">trend</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Trend & Distribution */}
        <div className="col-span-2 space-y-6">
          {/* Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Pattern Trend (7 Days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={pattern.trendData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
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
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke={severityColors[pattern.severity]}
                    fill="url(#colorCount)"
                    strokeWidth={2}
                    name="Correlated Issues"
                  />
                  <Line
                    type="monotone"
                    dataKey="baseline"
                    stroke="#888"
                    strokeDasharray="5 5"
                    strokeWidth={1}
                    dot={false}
                    name="Baseline"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Distribution Breakdown */}
          <div className="col-span-2">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5" />
              Distribution Breakdown
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {/* By Service - Donut Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Server className="w-4 h-4" />
                    By Service
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={pattern.distribution.byService}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={2}
                      >
                        {pattern.distribution.byService.map((entry, index) => {
                          const colors = [severityColors[pattern.severity], '#60a5fa', '#2dd4bf', '#fbbf24'];
                          return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                        })}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '6px',
                        }}
                        labelStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-3">
                    {pattern.distribution.byService.map((item, index) => {
                      const colors = [severityColors[pattern.severity], '#60a5fa', '#2dd4bf', '#fbbf24'];
                      return (
                        <div key={index} className="flex items-center gap-2">
                          <div
                            className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                            style={{ backgroundColor: colors[index % colors.length] }}
                          />
                          <span className="text-xs font-mono text-text-primary flex-1 truncate">{item.name}</span>
                          <span className="text-xs font-medium text-text-secondary">{item.count}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* By Environment - Donut Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    By Environment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={pattern.distribution.byEnvironment}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={2}
                      >
                        {pattern.distribution.byEnvironment.map((entry, index) => {
                          const colors = ['#22d3ee', '#60a5fa', '#34d399', '#fbbf24'];
                          return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                        })}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '6px',
                        }}
                        labelStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-3">
                    {pattern.distribution.byEnvironment.map((item, index) => {
                      const colors = ['#22d3ee', '#60a5fa', '#34d399', '#fbbf24'];
                      return (
                        <div key={index} className="flex items-center gap-2">
                          <div
                            className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                            style={{ backgroundColor: colors[index % colors.length] }}
                          />
                          <span className="text-xs capitalize text-text-primary flex-1">{item.name}</span>
                          <span className="text-xs font-medium text-text-secondary">{item.count}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* By Region - Donut Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    By Region
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={pattern.distribution.byRegion}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={2}
                      >
                        {pattern.distribution.byRegion.map((entry, index) => {
                          const colors = ['#60a5fa', '#2dd4bf', '#fb923c', '#a78bfa'];
                          return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                        })}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '6px',
                        }}
                        labelStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-3">
                    {pattern.distribution.byRegion.map((item, index) => {
                      const colors = ['#60a5fa', '#2dd4bf', '#fb923c', '#a78bfa'];
                      return (
                        <div key={index} className="flex items-center gap-2">
                          <div
                            className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                            style={{ backgroundColor: colors[index % colors.length] }}
                          />
                          <span className="text-xs font-mono text-text-primary flex-1 truncate">{item.name}</span>
                          <span className="text-xs font-medium text-text-secondary">{item.count}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Right Column - Clusters & History */}
        <div className="space-y-6">
          {/* Associated Clusters */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Associated Impact Clusters ({associatedClusterObjects.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {associatedClusterObjects.length > 0 ? (
                <div className="space-y-3">
                  {associatedClusterObjects.map((cluster) => (
                    <div
                      key={cluster.id}
                      onClick={() => navigate(`/clusters/${cluster.id}`, {
                        state: {
                          fromPattern: {
                            id: pattern.id,
                            type: pattern.type,
                            label: `Pattern: ${patternTypeLabels[pattern.type]}`
                          }
                        }
                      })}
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

          {/* Detection History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Detection History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pattern.detectionHistory.map((event, index) => {
                  const isLast = index === pattern.detectionHistory.length - 1;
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
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-text-muted">{formatRelativeTime(event.time)}</span>
                          <Badge variant="secondary" className="text-xs">
                            {event.delta}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Affected Services List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Affected Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {pattern.affectedServices.map((service, index) => (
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
