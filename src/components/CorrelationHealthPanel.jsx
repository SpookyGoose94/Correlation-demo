import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingDown, TrendingUp, Activity, CheckCircle, AlertCircle, Users, Target } from 'lucide-react';

export default function CorrelationHealthPanel({ healthData }) {
  const {
    noiseReduction,
    correlationCoverage,
    humanInterventionSignals,
    rulePerformance,
    dataQualityStatus,
  } = healthData;

  // Calculate if trends are positive (lower is better for manual edits, higher is better for coverage)
  const isTrendPositive = (trend) => trend.startsWith('+') || trend.startsWith('-');

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Correlation Health & Trust</CardTitle>
          <Badge
            variant="secondary"
            style={{
              backgroundColor: dataQualityStatus === 'good' ? '#34d39920' :
                             dataQualityStatus === 'moderate' ? '#fbbf2420' : '#f8717120',
              color: dataQualityStatus === 'good' ? '#34d399' :
                    dataQualityStatus === 'moderate' ? '#fbbf24' : '#f87171'
            }}
          >
            Data Quality: {dataQualityStatus}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Metric Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Noise Reduction */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-accent-green/10">
                <TrendingDown className="w-4 h-4 text-accent-green" />
              </div>
              <span className="text-xs font-medium text-text-muted">Noise Reduction</span>
            </div>
            <div className="ml-10">
              <div className="text-2xl font-bold text-text-primary">{noiseReduction.reduction}</div>
              <div className="text-xs text-text-muted mt-0.5">
                {noiseReduction.currentPeriod.alertVolume.toLocaleString()} alerts this month
              </div>
              <div className="text-[10px] text-text-muted mt-1">
                vs {noiseReduction.previousPeriod.alertVolume.toLocaleString()} last month
              </div>
            </div>
          </div>

          {/* Correlation Coverage */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-accent-blue/10">
                <Target className="w-4 h-4 text-accent-blue" />
              </div>
              <span className="text-xs font-medium text-text-muted">Coverage</span>
            </div>
            <div className="ml-10">
              <div className="text-2xl font-bold text-text-primary">{correlationCoverage.percentageCorrelated}%</div>
              <div className="text-xs text-text-muted mt-0.5">
                {correlationCoverage.correlatedIssues.toLocaleString()} of {correlationCoverage.totalIssues.toLocaleString()} issues
              </div>
              <div className="text-[10px] text-accent-green mt-1">
                {correlationCoverage.trend} {correlationCoverage.trendLabel}
              </div>
            </div>
          </div>

          {/* Human Effort */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-accent-cyan/10">
                <Users className="w-4 h-4 text-accent-cyan" />
              </div>
              <span className="text-xs font-medium text-text-muted">Manual Edits</span>
            </div>
            <div className="ml-10">
              <div className="text-2xl font-bold text-text-primary">{humanInterventionSignals.manualEditsThisWeek}</div>
              <div className="text-xs text-text-muted mt-0.5">
                this week
              </div>
              <div className="text-[10px] text-accent-green mt-1">
                {humanInterventionSignals.trend} {humanInterventionSignals.trendLabel}
              </div>
            </div>
          </div>

          {/* Rule Performance */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-accent-purple/10">
                <Activity className="w-4 h-4 text-accent-purple" />
              </div>
              <span className="text-xs font-medium text-text-muted">Avg Accuracy</span>
            </div>
            <div className="ml-10">
              <div className="text-2xl font-bold text-text-primary">{rulePerformance.averageAccuracy}%</div>
              <div className="text-xs text-text-muted mt-0.5">
                {rulePerformance.rulesWithHighConfidence} high confidence
              </div>
              <div className="text-[10px] text-text-muted mt-1">
                {rulePerformance.totalActiveRules} active rules
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-4 border-t border-border">
          {/* Alert Consolidation */}
          <div>
            <h4 className="text-xs font-semibold text-text-primary mb-3">Alert Consolidation</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-muted">Suppressed alerts</span>
                <span className="font-medium text-text-primary">{noiseReduction.suppressedAlerts.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-muted">Consolidation ratio</span>
                <span className="font-medium text-text-primary">{noiseReduction.consolidationRatio}</span>
              </div>
            </div>
          </div>

          {/* Top Performing Rule */}
          <div>
            <h4 className="text-xs font-semibold text-text-primary mb-3">Top Performing Rule</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-muted line-clamp-1">{rulePerformance.topPerformingRule.name}</span>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1 text-xs">
                  <CheckCircle className="w-3 h-3 text-accent-green" />
                  <span className="text-text-muted">Accuracy:</span>
                  <span className="font-medium text-text-primary">{rulePerformance.topPerformingRule.accuracy}%</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <Activity className="w-3 h-3 text-accent-blue" />
                  <span className="text-text-muted">Matches:</span>
                  <span className="font-medium text-text-primary">{rulePerformance.topPerformingRule.matchCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
