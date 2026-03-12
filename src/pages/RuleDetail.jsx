import { useState } from 'react';
import { Server, Activity, GitBranch, CheckCircle2, Clock, Target, TrendingDown, History, RotateCcw, Edit2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody } from '../components/ui/dialog';
import RuleCreate from './RuleCreate';
import { getRuleDetail, ruleDataSources, dataTypeOptions, formatRelativeTime } from '../data/mockData';

const categoryColors = {
  deployment: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400'
  },
  latency: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400'
  },
  errors: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400'
  },
  infrastructure: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400'
  },
};

export default function RuleDetail({ ruleId, onClose }) {
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const ruleDetail = getRuleDetail(ruleId);

  if (!ruleDetail) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-text-muted">Rule not found</p>
      </div>
    );
  }

  const colors = categoryColors[ruleDetail.category] || categoryColors.latency;

  // Get source and data type names from IDs (simplified for demo - in real app would parse from conditions)
  const selectedSources = ruleDataSources.filter(s => s.connected).slice(0, 3);
  const selectedDataTypes = dataTypeOptions.slice(0, 3);

  return (
    <>
      <DialogHeader onClose={onClose}>
        <div className="flex items-center gap-3">
          <DialogTitle>{ruleDetail.name}</DialogTitle>
          <Badge
            variant="outline"
            className={`${colors.bg} ${colors.text} ${colors.border}`}
          >
            {ruleDetail.category}
          </Badge>
          {ruleDetail.enabled ? (
            <Badge className="bg-accent-green/20 text-accent-green border-accent-green/30">
              Enabled
            </Badge>
          ) : (
            <Badge variant="outline" className="text-text-muted">
              Disabled
            </Badge>
          )}
        </div>
        <DialogDescription>
          {ruleDetail.description}
        </DialogDescription>
      </DialogHeader>

      <DialogBody>
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="bg-accent-blue/5 border-accent-blue/30">
              <CardContent className="p-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-accent-blue uppercase tracking-wider">
                    Total Matches
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{ruleDetail.matchCount}</div>
                  <div className="text-xs text-text-secondary">
                    correlated events
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent-green/5 border-accent-green/30">
              <CardContent className="p-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-accent-green uppercase tracking-wider">
                    Accuracy
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{ruleDetail.accuracy}%</div>
                  <div className="text-xs text-text-secondary">
                    confidence rate
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent-cyan/5 border-accent-cyan/30">
              <CardContent className="p-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-accent-cyan uppercase tracking-wider">
                    Noise Reduction
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{ruleDetail.metrics.noiseReduction}%</div>
                  <div className="text-xs text-text-secondary">
                    fewer alerts
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent-purple/5 border-accent-purple/30">
              <CardContent className="p-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-accent-purple uppercase tracking-wider">
                    Avg. Resolution
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{ruleDetail.metrics.avgResolutionTime} min</div>
                  <div className="text-xs text-text-secondary">
                    time to resolve
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Expected Impact */}
          <Card className="bg-accent-green/5 border-accent-green/30">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-green/20 border-2 border-accent-green flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-accent-green" />
                </div>
                <div className="flex-1 space-y-1.5">
                  <h3 className="text-sm font-bold text-text-primary">Impact Since Enabled</h3>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-xl font-bold text-accent-green">{ruleDetail.metrics.noiseReduction}%</div>
                      <div className="text-xs text-text-muted">Noise Reduction</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-text-primary">{ruleDetail.metrics.avgResolutionTime} min</div>
                      <div className="text-xs text-text-muted">Avg. Resolution Time</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-text-primary">{ruleDetail.metrics.confidenceScore}%</div>
                      <div className="text-xs text-text-muted">Confidence Score</div>
                    </div>
                  </div>
                  <div className="text-xs text-text-secondary pt-2">
                    Last triggered {formatRelativeTime(ruleDetail.lastTriggered)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuration Summary */}
          <div className="grid grid-cols-2 gap-4">
            {/* Data Sources */}
            <Card className="bg-background-primary">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Server className="w-5 h-5 text-accent-cyan" />
                      <h3 className="text-sm font-bold text-text-primary">Data Sources</h3>
                    </div>
                    <span className="text-xs text-text-muted">
                      {selectedSources.length} sources configured
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedSources.map(source => (
                      <Badge key={source.id} variant="outline" className="bg-background-secondary">
                        {source.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Types */}
            <Card className="bg-background-primary">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-accent-cyan" />
                      <h3 className="text-sm font-bold text-text-primary">Data Types</h3>
                    </div>
                    <span className="text-xs text-text-muted">
                      {selectedDataTypes.length} types selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDataTypes.map(dataType => (
                      <Badge key={dataType.id} variant="outline" className="bg-background-secondary">
                        {dataType.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Conditions */}
          <Card className="bg-background-primary">
            <CardContent className="p-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-accent-cyan" />
                  <h3 className="text-sm font-bold text-text-primary">Correlation Conditions</h3>
                </div>
                <div className="bg-background-secondary border border-border rounded-lg p-4">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-text-muted">Time Window:</span>
                      <span className="ml-2 text-text-primary font-medium font-mono">
                        {ruleDetail.conditions.timeWindow}
                      </span>
                    </div>
                    <div>
                      <span className="text-text-muted">Threshold:</span>
                      <span className="ml-2 text-text-primary font-medium font-mono">
                        {ruleDetail.conditions.threshold} events
                      </span>
                    </div>
                    <div>
                      <span className="text-text-muted">Pattern:</span>
                      <span className="ml-2 text-text-primary font-medium font-mono">
                        {ruleDetail.conditions.pattern}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Version History */}
          <Card className="bg-background-primary">
            <CardContent className="p-5">
              <button
                onClick={() => setShowVersionHistory(!showVersionHistory)}
                className="w-full flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-accent-cyan" />
                  <h3 className="text-sm font-bold text-text-primary">Version History</h3>
                  <Badge variant="outline" className="text-xs">
                    {ruleDetail.versionHistory.length} versions
                  </Badge>
                </div>
                <span className="text-xs text-accent-blue group-hover:text-accent-cyan transition-colors">
                  {showVersionHistory ? 'Hide' : 'Show'} history
                </span>
              </button>

              {showVersionHistory && (
                <div className="mt-4 space-y-3">
                  {ruleDetail.versionHistory.map((version, index) => {
                    const isCurrentVersion = index === 0;
                    return (
                      <div
                        key={version.version}
                        className={`p-4 rounded-lg border ${
                          isCurrentVersion
                            ? 'bg-accent-blue/5 border-accent-blue/30'
                            : 'bg-background-secondary border-border'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={
                                isCurrentVersion
                                  ? 'bg-accent-blue/20 text-accent-blue border-accent-blue/30'
                                  : 'text-text-muted'
                              }
                            >
                              v{version.version}
                            </Badge>
                            {isCurrentVersion && (
                              <Badge className="bg-accent-green/20 text-accent-green border-accent-green/30 text-xs">
                                Current
                              </Badge>
                            )}
                          </div>
                          {!isCurrentVersion && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1.5 text-xs"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              Restore
                            </Button>
                          )}
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-4 text-xs text-text-muted">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              {formatRelativeTime(version.timestamp)}
                            </div>
                            <div>Edited by {version.editor}</div>
                          </div>
                          <p className="text-sm text-text-primary">{version.changes}</p>
                          <div className="grid grid-cols-3 gap-3 pt-2 mt-2 border-t border-border">
                            <div className="text-xs">
                              <span className="text-text-muted">Matches:</span>
                              <span className="ml-1 text-text-primary font-semibold">
                                {version.metrics.matchCount}
                              </span>
                            </div>
                            <div className="text-xs">
                              <span className="text-text-muted">Accuracy:</span>
                              <span className="ml-1 text-text-primary font-semibold">
                                {version.metrics.accuracy}%
                              </span>
                            </div>
                            <div className="text-xs">
                              <span className="text-text-muted">Noise Reduction:</span>
                              <span className="ml-1 text-text-primary font-semibold">
                                {version.metrics.noiseReduction}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogBody>

      {/* Sticky Footer */}
      <div className="border-t border-border bg-background-primary px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            className="gap-2"
            onClick={() => setIsEditModalOpen(true)}
          >
            <Edit2 className="w-4 h-4" />
            Edit Rule
          </Button>
        </div>
      </div>

      {/* Edit Modal - Nested at 85% width */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen} nested={true}>
        <DialogContent width="85vw" onClose={() => setIsEditModalOpen(false)} nested={true}>
          <RuleCreate
            isModal={true}
            onClose={() => setIsEditModalOpen(false)}
            existingRule={ruleDetail}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
