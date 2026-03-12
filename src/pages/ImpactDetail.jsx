import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Activity, Layers, MapPin, Server, Target, TrendingDown, Minus, ChevronDown, ChevronRight, AlertCircle } from 'lucide-react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, LineChart } from 'recharts';
import Layout from '../components/Layout';
import InsightPanel from '../components/InsightPanel';
import IssueDetailModal from '../components/IssueDetailModal';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { getDimensionDetail, impactClusters, formatRelativeTime, getInsight } from '../data/mockData';

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  info: '#22d3ee',
};

const dimensionColors = {
  'Latency': '#22d3ee',
  'Deployment': '#60a5fa',
  'Error Rate': '#f87171',
  'Resource Saturation': '#a78bfa',
  'Dependency Degradation': '#fb923c',
  'Network Anomaly': '#2dd4bf',
};

export default function ImpactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dimension = getDimensionDetail(id);
  const dimensionInsight = getInsight(id);

  // State for managing expanded services in correlated issues
  const [expandedServices, setExpandedServices] = useState({});

  // State for selected issue to show in modal
  const [selectedIssue, setSelectedIssue] = useState(null);

  if (!dimension) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-text-secondary text-lg mb-4">Dimension not found</p>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </Layout>
    );
  }

  const dimensionColor = dimensionColors[dimension.dimension] || '#22d3ee';

  // Get associated cluster objects
  const associatedClusterObjects = dimension.associatedClusters
    .map(clusterId => impactClusters.find(c => c.id === clusterId))
    .filter(Boolean);

  const breadcrumbs = [
    { label: 'Alert Correlation', path: '/' },
    { label: 'Dashboard', path: '/' },
    { label: `${dimension.dimension}`, path: null },
  ];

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
              <Badge variant="outline" className="text-xs uppercase">
                Explanatory Dimension
              </Badge>
              <Badge
                variant="secondary"
                style={{
                  backgroundColor: `${severityColors[dimension.severity]}20`,
                  color: severityColors[dimension.severity],
                }}
              >
                {dimension.severity}
              </Badge>
            </div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: dimensionColor }}>
              {dimension.dimension}
            </h1>
            <p className="text-text-secondary text-xl mb-2">
              Explains <span className="font-bold text-text-primary">{dimension.issuesExplained}</span> correlated issues
            </p>
            <p className="text-sm text-text-muted max-w-3xl">{dimension.description}</p>
          </div>
        </div>
      </div>

      {/* Actionable Insight Panel */}
      {dimensionInsight && (
        <div className="mb-6">
          <InsightPanel insight={dimensionInsight} />
        </div>
      )}

      {/* Key Metrics - PROMINENT */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="border-2" style={{ borderColor: `${dimensionColor}30` }}>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Issues Explained</div>
            <div className="text-4xl font-bold text-text-primary">{dimension.issuesExplained}</div>
            <div className="text-xs text-text-secondary mt-1">correlated issues</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Coverage</div>
            <div className="text-4xl font-bold text-accent-cyan">{dimension.coverage}%</div>
            <div className="text-xs text-text-secondary mt-1">of total issues</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Affected Services</div>
            <div className="text-4xl font-bold text-text-primary">{dimension.affectedServices.length}</div>
            <div className="text-xs text-text-secondary mt-1">services</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-text-muted mb-1">Week-over-Week</div>
            <div className="flex items-center gap-2">
              <TrendIcon className="w-8 h-8" style={{ color: trendColor }} />
              <div className="text-3xl font-bold" style={{ color: trendColor }}>
                {dimension.trendValue}
              </div>
            </div>
            <div className="text-xs text-text-secondary mt-1 capitalize">{dimension.trend}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Trend & Distribution */}
        <div className="col-span-2 space-y-6">
          {/* Trend Chart and Correlated Issues - Side by Side */}
          <div className="grid grid-cols-2 gap-6">
            {/* Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="w-5 h-5" />
                  Dimension Trend (7 Days)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={dimension.trendData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={dimensionColor} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={dimensionColor} stopOpacity={0} />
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
                    stroke={dimensionColor}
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

          {/* Correlated Issues - Grouped by Service */}
          {dimension.correlatedIssues && (
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertCircle className="w-5 h-5" />
                  Correlated Issues ({dimension.issuesExplained} total)
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 p-0 overflow-y-auto max-h-[400px]">
                <div className="divide-y divide-border">
                  {dimension.correlatedIssues.byService.map((serviceGroup) => {
                    const isExpanded = expandedServices[serviceGroup.service];
                    const toggleExpanded = () => {
                      setExpandedServices(prev => ({
                        ...prev,
                        [serviceGroup.service]: !prev[serviceGroup.service]
                      }));
                    };

                    return (
                      <div key={serviceGroup.service}>
                        {/* Service Group Header */}
                        <div
                          onClick={toggleExpanded}
                          className="flex items-center justify-between p-3 cursor-pointer hover:bg-background-secondary transition-colors"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex items-center gap-2">
                              {isExpanded ? (
                                <ChevronDown className="w-4 h-4 text-text-muted" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-text-muted" />
                              )}
                              <Server className="w-4 h-4 text-accent-cyan" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="text-sm font-semibold text-text-primary font-mono truncate">
                                {serviceGroup.service}
                              </span>
                            </div>
                            <Badge
                              variant="secondary"
                              className="text-xs flex-shrink-0"
                              style={{
                                backgroundColor: `${severityColors[serviceGroup.severity]}20`,
                                color: severityColors[serviceGroup.severity],
                              }}
                            >
                              {serviceGroup.count}
                            </Badge>
                          </div>
                        </div>

                        {/* Expanded Issues List */}
                        {isExpanded && (
                          <div className="bg-background-tertiary/50 border-t border-border">
                            <div className="p-3 space-y-2">
                              {serviceGroup.issues.map((issue) => (
                                <div
                                  key={issue.id}
                                  onClick={() => setSelectedIssue(issue)}
                                  className="flex items-start justify-between p-2 rounded-lg bg-background-primary border border-border hover:border-accent-blue/50 transition-colors cursor-pointer"
                                >
                                  <div className="flex items-start gap-2 flex-1 min-w-0">
                                    <div
                                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                                      style={{ backgroundColor: severityColors[issue.severity] }}
                                    />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs text-text-primary mb-0.5 line-clamp-2">
                                        {issue.name}
                                      </p>
                                      <p className="text-[10px] text-text-muted">
                                        {formatRelativeTime(issue.timestamp)}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                              {serviceGroup.count > serviceGroup.issues.length && (
                                <div className="text-center py-1">
                                  <button className="text-[10px] text-accent-blue hover:underline">
                                    +{serviceGroup.count - serviceGroup.issues.length} more
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
          </div>

          {/* Distribution Breakdown */}
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5" />
              Where This Dimension Appears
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
                        data={dimension.distribution.byService}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={2}
                      >
                        {dimension.distribution.byService.map((entry, index) => {
                          const colors = [dimensionColor, '#60a5fa', '#2dd4bf', '#fbbf24'];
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
                    {dimension.distribution.byService.map((item, index) => {
                      const colors = [dimensionColor, '#60a5fa', '#2dd4bf', '#fbbf24'];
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
                        data={dimension.distribution.byEnvironment}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={2}
                      >
                        {dimension.distribution.byEnvironment.map((entry, index) => {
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
                    {dimension.distribution.byEnvironment.map((item, index) => {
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
                        data={dimension.distribution.byRegion}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={2}
                      >
                        {dimension.distribution.byRegion.map((entry, index) => {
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
                    {dimension.distribution.byRegion.map((item, index) => {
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

        {/* Right Column - History & Clusters */}
        <div className="space-y-6">
          {/* Detection History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Detection History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dimension.detectionHistory.map((event, index) => {
                  const isLast = index === dimension.detectionHistory.length - 1;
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

          {/* Associated Clusters */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-4 h-4" />
                Impact Clusters ({associatedClusterObjects.length})
              </CardTitle>
              <p className="text-xs text-text-muted mt-1">
                Where this dimension is a primary factor
              </p>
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
                    No active clusters associated with this dimension
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Affected Services List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Affected Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {dimension.affectedServices.map((service, index) => (
                  <Badge key={index} variant="secondary" className="font-mono text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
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
