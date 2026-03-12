import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Plus } from 'lucide-react';
import Layout from '../components/Layout';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody } from '../components/ui/dialog';
import SparklineChart from '../components/SparklineChart';
import RuleCreate from './RuleCreate';
import RuleDetail from './RuleDetail';
import { correlationRules, formatRelativeTime } from '../data/mockData';

const categoryColors = {
  deployment: '#3b82f6',
  latency: '#06b6d4',
  errors: '#ef4444',
  infrastructure: '#8b5cf6',
};

export default function Rules() {
  const navigate = useNavigate();
  const [rules, setRules] = useState(correlationRules);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedRuleId, setSelectedRuleId] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const toggleRule = (ruleId) => {
    setRules(
      rules.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule))
    );
  };

  const handleRuleClick = (ruleId) => {
    setSelectedRuleId(ruleId);
    setIsDetailModalOpen(true);
  };

  // Generate sparkline data for each rule
  const generateSparklineData = (matchCount) => {
    return Array.from({ length: 10 }, (_, i) => ({
      value: Math.floor(Math.random() * matchCount * 0.3) + matchCount * 0.1,
    }));
  };

  return (
    <Layout breadcrumbs={['Alert Correlation', 'Settings']} title="Correlation Rules">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-text-secondary">
            {rules.filter((r) => r.enabled).length} of {rules.length} rules enabled
          </p>
          <Button className="gap-2" onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Rule
          </Button>
        </div>

        {/* Rule Cards */}
        <div className="space-y-4">
          {rules.map((rule) => (
            <Card
              key={rule.id}
              className={`transition-all duration-200 cursor-pointer hover:border-accent-blue/50 ${
                rule.enabled ? 'border-border' : 'border-border/50 opacity-60'
              }`}
              onClick={() => handleRuleClick(rule.id)}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header Row */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-text-primary">{rule.name}</h3>
                        <Badge
                          variant="outline"
                          style={{
                            borderColor: `${categoryColors[rule.category]}40`,
                            color: categoryColors[rule.category],
                          }}
                        >
                          {rule.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-text-secondary line-clamp-2">{rule.description}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      {/* Toggle Switch */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRule(rule.id);
                        }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          rule.enabled ? 'bg-accent-blue' : 'bg-background-tertiary border border-border'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            rule.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRuleClick(rule.id);
                        }}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Conditions Box */}
                  <div className="bg-background-primary border border-border rounded-lg p-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-text-muted">Time Window:</span>
                        <span className="ml-2 text-text-primary font-medium font-mono">
                          {rule.conditions.timeWindow}
                        </span>
                      </div>
                      <div>
                        <span className="text-text-muted">Threshold:</span>
                        <span className="ml-2 text-text-primary font-medium font-mono">
                          {rule.conditions.threshold} events
                        </span>
                      </div>
                      <div>
                        <span className="text-text-muted">Pattern:</span>
                        <span className="ml-2 text-text-primary font-medium font-mono">
                          {rule.conditions.pattern}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Statistics Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-8">
                      <div>
                        <div className="text-2xl font-bold text-text-primary">{rule.matchCount}</div>
                        <div className="text-xs text-text-muted">matches</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-accent-green">{rule.accuracy}%</div>
                        <div className="text-xs text-text-muted">accuracy</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-text-primary">
                          {formatRelativeTime(rule.lastTriggered)}
                        </div>
                        <div className="text-xs text-text-muted">last triggered</div>
                      </div>
                    </div>
                    {/* Sparkline */}
                    <div className="w-32">
                      <SparklineChart
                        data={generateSparklineData(rule.matchCount)}
                        color={categoryColors[rule.category]}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rule Creation Modal */}
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogContent width="90vw" onClose={() => setIsCreateModalOpen(false)}>
            <RuleCreate isModal={true} onClose={() => setIsCreateModalOpen(false)} />
          </DialogContent>
        </Dialog>

        {/* Rule Detail Modal */}
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <DialogContent width="90vw" onClose={() => setIsDetailModalOpen(false)}>
            {selectedRuleId && (
              <RuleDetail ruleId={selectedRuleId} onClose={() => setIsDetailModalOpen(false)} />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
