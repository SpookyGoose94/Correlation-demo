import { Lightbulb, AlertTriangle, TrendingUp, CheckCircle2, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const severityConfig = {
  critical: {
    bg: 'bg-accent-red/10',
    border: 'border-accent-red/30',
    text: 'text-accent-red',
    icon: AlertTriangle,
  },
  high: {
    bg: 'bg-accent-orange/10',
    border: 'border-accent-orange/30',
    text: 'text-accent-orange',
    icon: AlertTriangle,
  },
  medium: {
    bg: 'bg-accent-yellow/10',
    border: 'border-accent-yellow/30',
    text: 'text-accent-yellow',
    icon: TrendingUp,
  },
  info: {
    bg: 'bg-accent-blue/10',
    border: 'border-accent-blue/30',
    text: 'text-accent-blue',
    icon: Lightbulb,
  },
  success: {
    bg: 'bg-accent-green/10',
    border: 'border-accent-green/30',
    text: 'text-accent-green',
    icon: CheckCircle2,
  },
};

export default function InsightPanel({ insight, clickable = false, onClick }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!insight) return null;

  const config = severityConfig[insight.severity] || severityConfig.info;
  const Icon = config.icon;

  const handleClick = () => {
    if (clickable && onClick) {
      onClick();
    }
  };

  return (
    <Card
      className={`bg-background-secondary border-accent-blue/30 border-2 overflow-hidden ${
        clickable ? 'cursor-pointer hover:border-accent-blue/50 transition-all' : ''
      }`}
      onClick={clickable ? handleClick : undefined}
    >
      <CardContent className="p-0">
        {/* Clickable Dashboard Version - Minimal */}
        {clickable ? (
          <div className="p-5">
            <div className="flex items-start gap-4">
              {/* Icon Section */}
              <div className={`${config.text} flex-shrink-0`}>
                <Icon className="w-7 h-7" />
              </div>

              {/* Content Section */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-text-primary">
                    {insight.title}
                  </h3>
                  <Badge className={`${config.text} bg-background-tertiary ml-3`}>
                    {insight.confidence}%
                  </Badge>
                </div>

                <p className="text-sm text-text-primary leading-snug mb-4">
                  {insight.impact.business}
                </p>

                {/* Impact Metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {insight.impact.metrics.map((metric, index) => (
                    <div
                      key={index}
                      className="p-2.5 rounded-lg bg-background-tertiary border border-border"
                    >
                      <div className="text-xs text-text-secondary mb-1">{metric.label}</div>
                      <div className={`text-lg font-bold ${metric.critical ? config.text : 'text-text-primary'}`}>
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* View Details Indicator */}
                <div className="flex items-center gap-2 mt-4 text-accent-blue text-sm">
                  <span>View details</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Expandable Version - Full Details */
          <>
            <div className="p-4">
              <div className="flex items-start gap-3">
                <div className={`${config.text} mt-1 flex-shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-text-primary">
                      {insight.title}
                    </h3>
                    <Badge
                      className={`${config.text} bg-background-tertiary`}
                    >
                      {insight.confidence}% confidence
                    </Badge>
                  </div>
                  <p className="text-sm text-text-primary mb-1 leading-relaxed">
                    {insight.summary}
                  </p>
                  {insight.technicalSummary && (
                    <p className="text-xs text-text-secondary font-mono mt-2 leading-relaxed">
                      {insight.technicalSummary}
                    </p>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded(!isExpanded);
                  }}
                  className="text-text-muted hover:text-text-primary transition-colors flex-shrink-0"
                >
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Impact Metrics - Always Visible for Expanded */}
              {insight.impact?.metrics && isExpanded && (
                <div className="mt-4">
                  <div className="grid grid-cols-3 gap-3">
                    {insight.impact.metrics.map((metric, index) => (
                      <div
                        key={index}
                        className="p-2 rounded bg-background-tertiary border border-border"
                      >
                        <div className="text-xs text-text-secondary mb-0.5">{metric.label}</div>
                        <div className={`text-base font-bold ${metric.critical ? config.text : 'text-text-primary'}`}>
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Expanded Content - Only for non-clickable version */}
            {isExpanded && (
              <div className="border-t border-border bg-background-primary/50">
            <div className="p-4 space-y-4">
              {/* Root Cause - The Why */}
              {insight.rootCause && (
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${config.text}`} />
                    Root Cause
                  </h4>
                  <p className="text-sm text-text-primary mb-1">{insight.rootCause.business}</p>
                  {insight.rootCause.technical && (
                    <p className="text-xs text-text-secondary font-mono mt-1">
                      {insight.rootCause.technical}
                    </p>
                  )}
                  {insight.rootCause.evidence && insight.rootCause.evidence.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {insight.rootCause.evidence.map((evidence, index) => (
                        <Badge key={index} className="text-xs bg-background-tertiary text-text-secondary">
                          {evidence}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Impact - The So What */}
              {insight.impact && (
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${config.text}`} />
                    Impact Assessment
                  </h4>
                  <p className="text-sm text-text-primary mb-2">{insight.impact.business}</p>
                </div>
              )}

              {/* Recommended Actions - The Now What */}
              {insight.actions && insight.actions.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${config.text}`} />
                    Recommended Actions
                  </h4>
                  <div className="space-y-2">
                    {insight.actions.map((action, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg bg-background-tertiary border border-border"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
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
                          <p className="text-sm text-text-primary mb-1">{action.description}</p>
                          {action.command && (
                            <code className="text-xs text-accent-cyan font-mono bg-background-primary px-2 py-1 rounded">
                              {action.command}
                            </code>
                          )}
                        </div>
                        {action.actionable && (
                          <Button
                            size="sm"
                            variant={action.priority === 'immediate' ? 'default' : 'outline'}
                            className={
                              action.priority === 'immediate'
                                ? 'bg-accent-red hover:bg-accent-red/90'
                                : ''
                            }
                            onClick={() => {
                              // TODO: Implement action handler
                              console.log('Action clicked:', action.id);
                            }}
                          >
                            {action.buttonText || 'Execute'}
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Context */}
              {insight.additionalContext && (
                <div className="pt-3 border-t border-border">
                  <p className="text-xs text-text-secondary">{insight.additionalContext}</p>
                </div>
              )}
            </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
