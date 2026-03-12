import { useState } from 'react';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  Database,
  Cloud,
  Server,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Settings,
  Plus,
  RefreshCw,
  Trash2,
  Activity
} from 'lucide-react';
import { dataSources, getDataSourceStats } from '../data/mockData';

const sourceTypeIcons = {
  monitoring: Activity,
  cloud: Cloud,
  ticketing: AlertTriangle,
  database: Database,
  infrastructure: Server,
};

const statusConfig = {
  connected: {
    icon: CheckCircle2,
    color: '#34d399',
    bg: '#34d39920',
    text: 'Connected',
  },
  disconnected: {
    icon: AlertTriangle,
    color: '#f87171',
    bg: '#f8717120',
    text: 'Disconnected',
  },
  syncing: {
    icon: RefreshCw,
    color: '#22d3ee',
    bg: '#22d3ee20',
    text: 'Syncing',
  },
  pending: {
    icon: Clock,
    color: '#fbbf24',
    bg: '#fbbf2420',
    text: 'Pending Setup',
  },
};

export default function DataSources() {
  const [sources, setSources] = useState(dataSources);
  const stats = getDataSourceStats();

  return (
    <Layout breadcrumbs={['Alert Correlation', 'Data Sources']}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Data Sources</h1>
            <p className="text-text-secondary">
              Manage integrations and configure how data flows into your correlation engine
            </p>
          </div>
          <Button className="bg-accent-blue hover:bg-accent-blue/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Data Source
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-muted mb-1">Total Sources</p>
                  <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-accent-blue/20 flex items-center justify-center">
                  <Database className="w-5 h-5 text-accent-blue" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-muted mb-1">Connected</p>
                  <p className="text-2xl font-bold text-accent-green">{stats.connected}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-accent-green/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-accent-green" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-muted mb-1">Events/Day</p>
                  <p className="text-2xl font-bold text-text-primary">{stats.eventsPerDay}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-accent-cyan" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-muted mb-1">Needs Attention</p>
                  <p className="text-2xl font-bold text-accent-orange">{stats.needsAttention}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-accent-orange/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-accent-orange" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Sources List */}
        <div className="space-y-4">
          {sources.map((source) => {
            const TypeIcon = sourceTypeIcons[source.type] || Database;
            const statusConf = statusConfig[source.status];
            const StatusIcon = statusConf.icon;

            return (
              <Card key={source.id} className="hover:border-border-hover transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${source.color}20` }}
                    >
                      <TypeIcon className="w-6 h-6" style={{ color: source.color }} />
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-lg font-semibold text-text-primary">
                              {source.name}
                            </h3>
                            <Badge
                              variant="secondary"
                              className="flex items-center gap-1.5"
                              style={{
                                backgroundColor: statusConf.bg,
                                color: statusConf.color,
                              }}
                            >
                              <StatusIcon className={`w-3 h-3 ${source.status === 'syncing' ? 'animate-spin' : ''}`} />
                              {statusConf.text}
                            </Badge>
                          </div>
                          <p className="text-sm text-text-secondary mb-2">{source.description}</p>
                          <div className="flex items-center gap-4 text-xs text-text-muted">
                            <span>Type: {source.type}</span>
                            <span>•</span>
                            <span>Region: {source.region}</span>
                            <span>•</span>
                            <span>Last sync: {source.lastSync}</span>
                          </div>
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-4 gap-4 mb-4">
                        <div className="bg-background-tertiary rounded-lg p-3">
                          <p className="text-xs text-text-muted mb-1">Events/Hour</p>
                          <p className="text-lg font-semibold text-text-primary">
                            {source.metrics.eventsPerHour}
                          </p>
                        </div>
                        <div className="bg-background-tertiary rounded-lg p-3">
                          <p className="text-xs text-text-muted mb-1">Data Types</p>
                          <p className="text-lg font-semibold text-text-primary">
                            {source.metrics.dataTypes}
                          </p>
                        </div>
                        <div className="bg-background-tertiary rounded-lg p-3">
                          <p className="text-xs text-text-muted mb-1">Correlations</p>
                          <p className="text-lg font-semibold text-text-primary">
                            {source.metrics.correlations}
                          </p>
                        </div>
                        <div className="bg-background-tertiary rounded-lg p-3">
                          <p className="text-xs text-text-muted mb-1">API Health</p>
                          <p
                            className="text-lg font-semibold"
                            style={{
                              color: source.metrics.apiHealth === '100%' ? '#34d399' : '#fbbf24'
                            }}
                          >
                            {source.metrics.apiHealth}
                          </p>
                        </div>
                      </div>

                      {/* Data Types Badges */}
                      <div className="mb-4">
                        <p className="text-xs text-text-muted mb-2">Ingesting Data Types:</p>
                        <div className="flex flex-wrap gap-2">
                          {source.dataTypes.map((type, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4 mr-2" />
                          Configure
                        </Button>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Sync Now
                        </Button>
                        {source.status === 'disconnected' && (
                          <Button variant="outline" size="sm" className="text-accent-red border-accent-red/30">
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Reconnect
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="ml-auto text-text-muted hover:text-accent-red">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
