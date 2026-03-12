import { ArrowRight, CheckCircle2, GitBranch, FileText, TrendingUp, AlertCircle, Bell, X, HelpCircle, Network } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { formatRelativeTime } from '../data/mockData';

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  info: '#22d3ee',
  success: '#34d399',
};

export default function IRCAModal({ open, onClose, analysis }) {
  if (!analysis) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent onClose={onClose}>
        <DialogHeader onClose={onClose}>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <DialogTitle>Root Cause Analysis</DialogTitle>
              <Badge
                variant="secondary"
                style={{
                  backgroundColor: '#34d39920',
                  color: '#34d399',
                }}
              >
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Available
              </Badge>
            </div>
            <DialogDescription>
              Intelligent Root Cause Analysis powered by distributed tracing and correlation
            </DialogDescription>
          </div>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Summary Section */}
            <section>
              <div className="flex items-start gap-4 p-4 bg-background-secondary border border-accent-blue/30 rounded-lg">
                <AlertCircle className="w-6 h-6 text-accent-orange flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-text-primary">
                      {analysis.summary.title}
                    </h3>
                    <Badge className="text-accent-cyan bg-background-tertiary">
                      {analysis.confidence}% confidence
                    </Badge>
                  </div>
                  <p className="text-sm text-text-primary mb-2 leading-relaxed">
                    {analysis.summary.business}
                  </p>
                  <p className="text-xs text-text-secondary font-mono leading-relaxed">
                    {analysis.summary.technical}
                  </p>
                </div>
              </div>
            </section>

            {/* Investigation Flow */}
            {analysis.investigationFlow && (
              <section>
                <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                  <Network className="w-5 h-5" />
                  Investigation Flow
                </h3>
                <Card>
                  <CardContent className="p-6">
                    {/* Alert Source */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="px-4 py-2 bg-accent-blue/20 border border-accent-blue rounded-lg flex items-center gap-2">
                        <Bell className="w-4 h-4 text-accent-blue" />
                        <span className="text-sm font-semibold text-text-primary">
                          {analysis.investigationFlow.alertSource}
                        </span>
                      </div>
                    </div>

                    {/* Investigation Types */}
                    <div className="mb-6">
                      <div className="text-xs font-semibold text-text-secondary mb-2 text-center">
                        Hypothesis Investigation
                      </div>
                      <div className="flex items-center justify-center gap-3">
                        {analysis.investigationFlow.investigationTypes.map((type, idx) => (
                          <div
                            key={idx}
                            className="px-3 py-1.5 bg-background-tertiary border border-border rounded text-xs text-text-primary"
                          >
                            {type}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center mb-6">
                      <div className="w-0.5 h-8 bg-gradient-to-b from-accent-blue to-transparent" />
                    </div>

                    {/* Hypotheses Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      {analysis.investigationFlow.hypotheses.map((hypothesis) => {
                        const statusConfig = {
                          validated: {
                            icon: CheckCircle2,
                            color: '#34d399',
                            bgColor: '#34d39920',
                            label: 'Validated',
                          },
                          inconclusive: {
                            icon: HelpCircle,
                            color: '#22d3ee',
                            bgColor: '#22d3ee20',
                            label: 'Inconclusive',
                          },
                          invalidated: {
                            icon: X,
                            color: '#71717a',
                            bgColor: '#71717a20',
                            label: 'Invalidated',
                          },
                        };

                        const config = statusConfig[hypothesis.status];
                        const StatusIcon = config.icon;

                        return (
                          <div
                            key={hypothesis.id}
                            className="p-4 rounded-lg border"
                            style={{
                              borderColor: config.color,
                              backgroundColor: config.bgColor,
                            }}
                          >
                            {/* Hypothesis Header */}
                            <div className="flex items-start gap-3 mb-3">
                              <div
                                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                                style={{ backgroundColor: config.bgColor, border: `2px solid ${config.color}` }}
                              >
                                <StatusIcon className="w-3.5 h-3.5" style={{ color: config.color }} />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-semibold text-text-primary mb-1">
                                  {hypothesis.hypothesis}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge
                                    className="text-xs"
                                    style={{ backgroundColor: config.bgColor, color: config.color }}
                                  >
                                    {config.label}
                                  </Badge>
                                  <span className="text-xs text-text-secondary">
                                    {hypothesis.confidence}% confidence
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Sub-investigations */}
                            <div className="ml-9 space-y-2">
                              {hypothesis.subInvestigations.map((sub) => {
                                const subConfig = statusConfig[sub.status];
                                const SubIcon = subConfig.icon;
                                return (
                                  <div key={sub.id} className="flex items-center gap-2">
                                    <div
                                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                                      style={{ backgroundColor: subConfig.bgColor }}
                                    >
                                      <SubIcon className="w-2.5 h-2.5" style={{ color: subConfig.color }} />
                                    </div>
                                    <span className="text-xs text-text-secondary">{sub.investigation}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {/* Causal Chain + Related Traces - Side by Side */}
            <div className="grid grid-cols-2 gap-6">
              {/* Causal Chain */}
              <section>
                <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                  <GitBranch className="w-5 h-5" />
                  Causal Chain
                </h3>
                <Card>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      {analysis.causalChain.map((step, index) => {
                        const isLast = index === analysis.causalChain.length - 1;
                        return (
                          <div key={index}>
                            <div className="flex items-start gap-3">
                              <div
                                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                                style={{
                                  backgroundColor: `${severityColors[step.severity]}20`,
                                  color: severityColors[step.severity],
                                }}
                              >
                                {index + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold text-text-primary mb-1">
                                  {step.event}
                                </div>
                                <p className="text-xs text-text-secondary mb-2 leading-relaxed">{step.description}</p>
                                <div className="flex items-center gap-2 text-xs text-text-muted">
                                  <span className="truncate">{step.source}</span>
                                  <span>•</span>
                                  <span className="whitespace-nowrap">{formatRelativeTime(step.time)}</span>
                                </div>
                              </div>
                            </div>
                            {!isLast && (
                              <div className="ml-3.5 my-2">
                                <ArrowRight className="w-4 h-4 text-accent-blue" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </section>

              {/* Related Traces */}
              <section>
                <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Related Traces ({analysis.traces.length})
                </h3>
                <Card>
                  <CardContent className="p-4 max-h-[500px] overflow-y-auto">
                    <div className="space-y-2">
                      {analysis.traces.map((trace, index) => (
                        <div
                          key={index}
                          className="p-3 rounded-lg bg-background-tertiary border border-border hover:border-accent-blue cursor-pointer transition-all group"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              <span className="text-xs font-mono text-accent-cyan truncate">
                                {trace.traceId}
                              </span>
                              {trace.isKeyTrace && (
                                <Badge variant="warning" className="text-xs flex-shrink-0">
                                  Key
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-text-muted whitespace-nowrap ml-2">
                              {formatRelativeTime(trace.timestamp)}
                            </span>
                          </div>
                          <div className="text-xs text-text-secondary mb-2 truncate">{trace.operation}</div>
                          <div className="flex items-center gap-3 text-xs flex-wrap">
                            <span className="text-text-muted">
                              <span className="text-text-primary font-mono">{trace.duration}</span>
                            </span>
                            <span className="text-text-muted">
                              {trace.spanCount} spans
                            </span>
                            <span className="text-text-muted">
                              <span className="text-text-primary font-mono text-xs">{trace.service}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>

            {/* Evidence & Recommended Actions - Side by Side */}
            <div className="grid grid-cols-5 gap-6">
              {/* Evidence & Confidence Breakdown */}
              <section className="col-span-2">
                <h3 className="text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Evidence & Confidence
                </h3>
                <Card>
                  <CardContent className="p-4 space-y-4">
                    {analysis.evidence.map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-text-primary">{item.factor}</span>
                          <span className="text-sm font-bold text-accent-cyan">{item.contribution}%</span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 h-2 bg-background-tertiary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent-cyan rounded-full transition-all"
                              style={{ width: `${item.contribution}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>

              {/* Recommended Actions */}
              <section className="col-span-3">
                <h3 className="text-base font-bold text-text-primary mb-4">
                  Recommended Actions
                </h3>
                <div className="space-y-3">
                  {analysis.actions.map((action, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg bg-background-tertiary border border-border"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              className={`text-xs ${
                                action.priority === 'immediate'
                                  ? 'bg-accent-red/20 text-accent-red'
                                  : action.priority === 'short-term'
                                  ? 'bg-accent-yellow/20 text-accent-yellow'
                                  : 'bg-accent-green/20 text-accent-green'
                              }`}
                            >
                              {action.priority === 'immediate' ? '🔴' : action.priority === 'short-term' ? '🟡' : '🟢'}{' '}
                              {action.priority}
                            </Badge>
                            {action.estimatedTime && (
                              <span className="text-xs text-text-secondary">
                                ~{action.estimatedTime}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-text-primary mb-2">{action.description}</p>
                          {action.command && (
                            <code className="text-xs text-accent-cyan font-mono bg-background-primary px-2 py-1 rounded block overflow-x-auto">
                              {action.command}
                            </code>
                          )}
                        </div>
                        {action.actionable && (
                          <Button size="sm" className="flex-shrink-0">
                            Execute
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Additional Context */}
            {analysis.additionalContext && (
              <section className="pt-4 border-t border-border">
                <p className="text-xs text-text-secondary leading-relaxed">
                  {analysis.additionalContext}
                </p>
              </section>
            )}
          </div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
