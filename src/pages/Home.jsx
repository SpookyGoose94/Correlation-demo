import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import DimensionCard from '../components/DimensionCard';
import ClusterCard from '../components/ClusterCard';
import InsightPanel from '../components/InsightPanel';
import EmergingPatternCard from '../components/EmergingPatternCard';
import CorrelationHealthPanel from '../components/CorrelationHealthPanel';
import TeamSelector from '../components/TeamSelector';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Activity, AlertCircle, CheckCircle, Info, TrendingUp } from 'lucide-react';
import {
  teams,
  explanatoryDimensions,
  emergingPatterns,
  impactClusters,
  recentActivity,
  correlationHealth,
  formatRelativeTime,
  getInsight
} from '../data/mockData';

const severityIcons = {
  critical: AlertCircle,
  high: AlertCircle,
  info: Info,
  success: CheckCircle,
};

const severityColors = {
  critical: 'text-accent-red',
  high: 'text-accent-orange',
  info: 'text-accent-blue',
  success: 'text-accent-green',
};

export default function Home() {
  const navigate = useNavigate();
  const [selectedTeam, setSelectedTeam] = useState(teams.find(t => t.isDefault) || teams[0]);
  const dashboardInsight = getInsight('dashboard');

  const handleTeamChange = (team) => {
    setSelectedTeam(team);
    // In a real app, this would trigger data refresh for the selected team
  };

  return (
    <Layout
      breadcrumbs={['Alert Correlation', 'Dashboard']}
      showRightPanel={true}
    >
      <div className="space-y-8">
        {/* Team Selector - Team-Centric Scope */}
        <section>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text-primary mb-1">Correlation Dashboard</h1>
              <p className="text-sm text-text-muted">Insight-first correlation for operational clarity</p>
            </div>
            <TeamSelector teams={teams} onTeamChange={handleTeamChange} />
          </div>
        </section>

        {/* Actionable Insight Panel */}
        {dashboardInsight && (
          <section>
            <InsightPanel
              insight={dashboardInsight}
              clickable={true}
              onClick={() => navigate('/clusters/cluster-1')}
            />
          </section>
        )}

        {/* ZONE 1 - Patterns That Matter (Primary Insight Zone) */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-text-primary">Patterns That Matter</h2>
              <Badge variant="info">{explanatoryDimensions.length} dimensions</Badge>
            </div>
            <p className="text-sm text-text-muted">Dominant signals explaining correlated issues</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {explanatoryDimensions.map((dimension) => (
              <DimensionCard key={dimension.id} dimension={dimension} />
            ))}
          </div>
        </section>

        {/* ZONE 2 - Where to Act */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-text-primary">Where to Act</h2>
              <Badge variant="destructive">{impactClusters.length} active clusters</Badge>
            </div>
            <p className="text-sm text-text-muted">Prioritized by operational relevance</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {impactClusters.map((cluster) => (
              <ClusterCard key={cluster.id} cluster={cluster} />
            ))}
          </div>
        </section>

        {/* ZONE 3 - Correlation Health & Trust (Combined with What's New) */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-text-primary mb-2">Correlation Health & Trust</h2>
            <p className="text-sm text-text-muted">Measurable operational impact and trust signals</p>
          </div>

          {/* What's New or Changing Subsection */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-text-primary">What's New or Changing</h3>
                <Badge variant="warning">{emergingPatterns.length} emerging</Badge>
              </div>
              <p className="text-xs text-text-muted">Patterns with meaningful change vs baseline</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {emergingPatterns.map((pattern) => (
                <EmergingPatternCard key={pattern.id} pattern={pattern} />
              ))}
            </div>
          </div>

          {/* System Performance Subsection */}
          <div>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-text-primary">System Performance</h3>
            </div>
            <CorrelationHealthPanel healthData={correlationHealth} />
          </div>
        </section>

        {/* Recent Activity - Moved to bottom for reference */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
              <Badge variant="secondary">{recentActivity.length} events</Badge>
            </div>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = severityIcons[activity.severity];
                  return (
                    <div
                      key={activity.id}
                      onClick={() => navigate(`/activity/${activity.id}`)}
                      className="flex gap-4 items-start pb-4 border-b border-border last:border-0 last:pb-0 cursor-pointer hover:bg-background-secondary rounded-lg p-2 -m-2 transition-colors"
                    >
                      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${severityColors[activity.severity]}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-primary leading-snug">{activity.message}</p>
                        <p className="text-xs text-text-muted mt-1">
                          {formatRelativeTime(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </Layout>
  );
}
