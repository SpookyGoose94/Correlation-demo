import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  GitBranch,
  Server,
  AlertCircle,
  Shield,
  Sparkles,
  Users,
  Target,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Plus,
  Check,
  CheckCircle2,
  FileText,
  Rocket,
  Trash2,
  Loader2,
  ArrowRight as ArrowRightIcon
} from 'lucide-react';
import Layout from '../components/Layout';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { DialogHeader, DialogTitle, DialogDescription, DialogBody } from '../components/ui/dialog';
import { ruleTemplates, ruleDataSources, dataTypeOptions, metricOptions, operatorsByType } from '../data/mockData';

const iconMap = {
  Activity,
  GitBranch,
  Server,
  AlertCircle,
  Shield,
  FileText,
  Rocket
};

const categoryColors = {
  latency: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400'
  },
  deployment: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400'
  },
  infrastructure: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400'
  },
  errors: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400'
  },
  security: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-400'
  }
};

const STEPS = [
  { id: 1, name: 'Template', description: 'Choose template or start from scratch' },
  { id: 2, name: 'Sources', description: 'Select data sources' },
  { id: 3, name: 'Data Types', description: 'Choose data types' },
  { id: 4, name: 'Build & Test', description: 'Define and simulate rule' },
  { id: 5, name: 'Review', description: 'AI insights & save' }
];

export default function RuleCreate({ isModal = false, onClose = null, existingRule = null }) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(existingRule ? 2 : 1);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  // Pre-select all connected sources by default (or from existing rule)
  const [selectedSources, setSelectedSources] = useState(
    existingRule ? (existingRule.sources || ruleDataSources.filter(s => s.connected).map(s => s.id).slice(0, 3)) : ruleDataSources.filter(s => s.connected).map(s => s.id)
  );
  const [selectedDataTypes, setSelectedDataTypes] = useState(
    existingRule ? (existingRule.dataTypes || dataTypeOptions.slice(0, 3).map(dt => dt.id)) : []
  );
  // Start with one empty condition pre-loaded (or from existing rule)
  const [conditions, setConditions] = useState(existingRule ? [{
    id: Date.now(),
    leftDataType: 'distributed-tracing',
    leftMetric: 'trace_duration',
    operator: 'greater_than',
    rightDataType: 'issues',
    rightMetric: 'error_rate',
    logicOperator: 'and'
  }] : [{
    id: Date.now(),
    leftDataType: '',
    leftMetric: '',
    operator: '',
    rightDataType: '',
    rightMetric: '',
    logicOperator: 'and' // and/or for combining with next condition
  }]);
  const [ruleConfig, setRuleConfig] = useState({
    name: existingRule ? existingRule.name : '',
    category: existingRule ? existingRule.category : 'latency',
    sources: existingRule ? (existingRule.sources || []) : [],
    dataTypes: existingRule ? (existingRule.dataTypes || []) : [],
    conditions: []
  });
  const [simulationRun, setSimulationRun] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showClustersPatterns, setShowClustersPatterns] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const simulationResultsRef = useRef(null);

  const handleTemplateSelect = (templateId) => {
    const template = ruleTemplates.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplate(template);
      setRuleConfig(prev => ({
        ...prev,
        name: template.name,
        category: template.category,
        sources: template.preConfigured.sources,
        dataTypes: template.preConfigured.dataTypes
      }));
      setSelectedSources(template.preConfigured.sources);
      setSelectedDataTypes(template.preConfigured.dataTypes);

      // Map template to meaningful correlation conditions
      // Since the wizard correlates metrics across data types (not static thresholds),
      // we create sensible correlations based on the template's intent
      if (template.id && template.preConfigured.dataTypes.length >= 2) {
        const mappedConditions = [];

        // Define template-specific correlation patterns
        const correlationPatterns = {
          'template-latency': [
            {
              leftDataType: 'distributed-tracing',
              leftMetric: 'trace_duration',
              operator: 'greater_than',
              rightDataType: 'issues',
              rightMetric: 'error_rate'
            },
            {
              leftDataType: 'logs',
              leftMetric: 'log_level',
              operator: 'equals',
              rightDataType: 'issues',
              rightMetric: 'issue_severity'
            }
          ],
          'template-deployment': [
            {
              leftDataType: 'deployments',
              leftMetric: 'deployment_time',
              operator: 'within',
              rightDataType: 'issues',
              rightMetric: 'error_count'
            },
            {
              leftDataType: 'logs',
              leftMetric: 'log_level',
              operator: 'equals',
              rightDataType: 'issues',
              rightMetric: 'issue_severity'
            }
          ],
          'template-infrastructure': [
            {
              leftDataType: 'infrastructure',
              leftMetric: 'cpu_usage',
              operator: 'greater_than',
              rightDataType: 'logs',
              rightMetric: 'log_level'
            },
            {
              leftDataType: 'infrastructure',
              leftMetric: 'memory_usage',
              operator: 'greater_than',
              rightDataType: 'logs',
              rightMetric: 'log_level'
            }
          ],
          'template-errors': [
            {
              leftDataType: 'issues',
              leftMetric: 'error_rate',
              operator: 'greater_than',
              rightDataType: 'distributed-tracing',
              rightMetric: 'span_count'
            },
            {
              leftDataType: 'logs',
              leftMetric: 'log_level',
              operator: 'equals',
              rightDataType: 'issues',
              rightMetric: 'issue_severity'
            }
          ],
          'template-security': [
            {
              leftDataType: 'security-events',
              leftMetric: 'failed_attempts',
              operator: 'greater_than',
              rightDataType: 'logs',
              rightMetric: 'log_level'
            }
          ]
        };

        const pattern = correlationPatterns[template.id];
        if (pattern) {
          pattern.forEach((cond, index) => {
            // Only include conditions where both data types are in the template
            if (template.preConfigured.dataTypes.includes(cond.leftDataType) &&
                template.preConfigured.dataTypes.includes(cond.rightDataType)) {
              mappedConditions.push({
                id: Date.now() + index,
                leftDataType: cond.leftDataType,
                leftMetric: cond.leftMetric,
                operator: cond.operator,
                rightDataType: cond.rightDataType,
                rightMetric: cond.rightMetric,
                logicOperator: 'and'
              });
            }
          });
        }

        if (mappedConditions.length > 0) {
          setConditions(mappedConditions);
        }
      }
    }
    setCurrentStep(2);
  };

  const handleCreateFromScratch = () => {
    setSelectedTemplate(null);
    setCurrentStep(2);
  };

  const handleSourceToggle = (sourceId) => {
    setSelectedSources(prev => {
      if (prev.includes(sourceId)) {
        return prev.filter(id => id !== sourceId);
      } else {
        return [...prev, sourceId];
      }
    });
  };

  const handleDataTypeToggle = (dataTypeId) => {
    setSelectedDataTypes(prev => {
      if (prev.includes(dataTypeId)) {
        return prev.filter(id => id !== dataTypeId);
      } else {
        return [...prev, dataTypeId];
      }
    });
  };

  const addCondition = () => {
    setConditions(prev => [...prev, {
      id: Date.now(),
      leftDataType: '',
      leftMetric: '',
      operator: '',
      rightDataType: '',
      rightMetric: '',
      logicOperator: 'and'
    }]);
  };

  const updateCondition = (id, field, value) => {
    setConditions(prev => prev.map(condition =>
      condition.id === id ? { ...condition, [field]: value } : condition
    ));
  };

  const removeCondition = (id) => {
    setConditions(prev => prev.filter(condition => condition.id !== id));
  };

  const handleSimulate = () => {
    setIsSimulating(true);
    setSimulationRun(false); // Hide previous results
    setSimulationProgress(0); // Reset progress

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setSimulationProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5; // Increment by 5% every 100ms (20 steps * 100ms = 2000ms)
      });
    }, 100);

    // Simulate API call delay
    setTimeout(() => {
      clearInterval(progressInterval);
      setSimulationProgress(100);
      setSimulationRun(true);
      setIsSimulating(false);
    }, 2000);
  };

  // Auto-scroll to simulation results when ready
  useEffect(() => {
    if (simulationRun && simulationResultsRef.current) {
      setTimeout(() => {
        simulationResultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [simulationRun]);

  const handleNext = () => {
    if (currentStep === 2) {
      setRuleConfig(prev => ({ ...prev, sources: selectedSources }));
    } else if (currentStep === 3) {
      setRuleConfig(prev => ({ ...prev, dataTypes: selectedDataTypes }));
    } else if (currentStep === 4) {
      setRuleConfig(prev => ({ ...prev, conditions }));
    }
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const canProceed = () => {
    if (currentStep === 2) {
      return selectedSources.length > 0;
    } else if (currentStep === 3) {
      return selectedDataTypes.length > 0;
    } else if (currentStep === 4) {
      // At least one condition must be complete AND simulation must have been run
      const hasCompleteCondition = conditions.some(c =>
        c.leftDataType && c.leftMetric && c.operator && c.rightDataType && c.rightMetric
      );
      return hasCompleteCondition && simulationRun;
    }
    return true;
  };

  // Get available data types based on selected sources
  const getAvailableDataTypes = () => {
    if (selectedSources.length === 0) return [];

    return dataTypeOptions.filter(dataType =>
      dataType.sources.some(source => selectedSources.includes(source))
    );
  };

  const handleCancel = () => {
    if (isModal && onClose) {
      onClose();
    } else {
      navigate('/rules');
    }
  };

  const handleComplete = () => {
    if (isModal && onClose) {
      onClose();
    } else {
      navigate('/rules');
    }
  };

  const wizardContent = (
    <>
        {/* Progress Steps - Fixed at top */}
        <div className="flex items-center mb-6">
          {STEPS.map((step, index) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            const isLast = index === STEPS.length - 1;
            const canNavigate = isCompleted || (step.id < currentStep);

            return (
              <div key={step.id} className="flex items-center min-w-0" style={{ flex: isLast ? '0 0 auto' : '1 1 0%' }}>
                <div
                  className={`flex items-center gap-2 flex-shrink-0 ${canNavigate ? 'cursor-pointer' : ''}`}
                  onClick={() => canNavigate && setCurrentStep(step.id)}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-semibold text-xs border-2 transition-all ${
                      isCompleted
                        ? 'bg-accent-blue border-accent-blue text-white hover:bg-accent-blue/90'
                        : isActive
                        ? 'bg-accent-blue/20 border-accent-blue text-accent-blue'
                        : 'bg-background-secondary border-border text-text-muted'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                  </div>
                  <div className={`${isActive ? 'block' : 'hidden md:block'} flex-shrink-0`}>
                    <div
                      className={`text-xs font-semibold whitespace-nowrap ${
                        isActive || isCompleted ? 'text-text-primary' : 'text-text-muted'
                      }`}
                    >
                      {step.name}
                    </div>
                    <div className="text-[10px] text-text-muted leading-tight whitespace-nowrap">{step.description}</div>
                  </div>
                </div>
                {!isLast && (
                  <div
                    className={`flex-1 h-px mx-3 min-w-[20px] ${
                      isCompleted ? 'bg-accent-blue' : 'bg-border'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Step Content - Scrollable */}
        <div className="flex-1 overflow-y-auto pb-24">
          {/* STEP 1: Template Selection */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-text-primary">Create Correlation Rule</h1>
                <p className="text-text-secondary">
                  Choose a pre-configured template to get started quickly, or create a custom rule from scratch
                </p>
              </div>

              {/* Create from Scratch Card */}
              <Card
                className="border-2 border-accent-blue/50 bg-accent-blue/5 hover:border-accent-blue hover:bg-accent-blue/10 transition-all cursor-pointer group"
                onClick={handleCreateFromScratch}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-accent-blue/20 border-2 border-accent-blue/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Plus className="w-7 h-7 text-accent-blue" strokeWidth={2.5} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-text-primary">Create Custom Rule from Scratch</h3>
                          <Badge className="bg-accent-blue/20 text-accent-blue border-accent-blue/30">
                            Advanced
                          </Badge>
                        </div>
                        <p className="text-text-secondary">
                          Build a completely custom correlation rule with full control over data sources, conditions, and logic
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-accent-blue group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-sm font-semibold text-text-muted uppercase tracking-wider">
                  Or choose a template
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Template Grid */}
              <div className="grid grid-cols-2 gap-6">
                {ruleTemplates.map((template) => {
                  const Icon = iconMap[template.icon] || Activity;
                  const colors = categoryColors[template.category] || categoryColors.latency;

                  return (
                    <Card
                      key={template.id}
                      className="hover:border-accent-blue/50 transition-all cursor-pointer group relative"
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start gap-4">
                            <div
                              className={`w-12 h-12 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                            >
                              <Icon className={`w-6 h-6 ${colors.text}`} strokeWidth={2} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <h3 className="text-lg font-bold text-text-primary group-hover:text-accent-blue transition-colors">
                                  {template.name}
                                </h3>
                                {template.popularity && (
                                  <Badge
                                    variant="outline"
                                    className="bg-accent-yellow/10 text-accent-yellow border-accent-yellow/30 whitespace-nowrap"
                                  >
                                    {template.popularity}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-text-secondary line-clamp-2">
                                {template.description}
                              </p>
                            </div>
                          </div>

                          <div className={`p-3 rounded-lg ${colors.bg} border ${colors.border}`}>
                            <p className={`text-xs ${colors.text} font-medium`}>
                              {template.useCase}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1.5">
                                <Target className="w-4 h-4 text-text-muted" />
                                <span className="text-sm font-semibold text-text-primary">
                                  {template.stats.avgAccuracy}%
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Activity className="w-4 h-4 text-text-muted" />
                                <span className="text-sm text-text-secondary">
                                  ~{template.stats.avgMatches} matches/day
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-text-muted">
                              <Users className="w-4 h-4" />
                              <span className="text-xs">{template.stats.users}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2">
                            <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
                            <span className="text-xs text-accent-cyan font-medium">
                              Pre-configured with {template.preConfigured.sources.length} sources,
                              {' '}{template.preConfigured.dataTypes.length} data types
                            </span>
                          </div>
                        </div>
                      </CardContent>

                      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight className="w-5 h-5 text-accent-blue" />
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Source Selection */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-text-primary">Select Data Sources</h1>
                <p className="text-text-secondary">
                  Connected sources are pre-selected. Add or remove sources as needed
                  {selectedTemplate && ` • Based on ${selectedTemplate.name} template`}
                </p>
              </div>

              {/* Sources Grid */}
              <div className="grid grid-cols-2 gap-5">
                {ruleDataSources.map((source) => {
                  const Icon = iconMap[source.icon] || Activity;
                  const isSelected = selectedSources.includes(source.id);
                  const isConnected = source.connected;

                  return (
                    <Card
                      key={source.id}
                      className={`transition-all cursor-pointer relative ${
                        isSelected
                          ? 'border-2 border-accent-blue bg-accent-blue/5'
                          : 'border border-border hover:border-accent-blue/40'
                      } ${!isConnected ? 'opacity-60' : ''}`}
                      onClick={() => isConnected && handleSourceToggle(source.id)}
                    >
                      <CardContent className="p-5">
                        <div className="space-y-4">
                          {/* Header */}
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all ${
                                  isSelected
                                    ? 'bg-accent-blue/20 border-2 border-accent-blue'
                                    : 'bg-background-secondary border border-border'
                                }`}
                              >
                                <Icon
                                  className={`w-5 h-5 ${
                                    isSelected ? 'text-accent-blue' : 'text-text-muted'
                                  }`}
                                  strokeWidth={2}
                                />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="text-base font-bold text-text-primary">
                                    {source.name}
                                  </h3>
                                  {isConnected ? (
                                    <CheckCircle2 className="w-4 h-4 text-accent-green" />
                                  ) : (
                                    <Badge variant="outline" className="text-xs">
                                      Not Connected
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-text-secondary">
                                  {source.description}
                                </p>
                              </div>
                            </div>

                            {/* Checkbox */}
                            {isConnected && (
                              <div
                                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                                  isSelected
                                    ? 'bg-accent-blue border-accent-blue'
                                    : 'border-border bg-background-secondary'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                              </div>
                            )}
                          </div>

                          {/* Data Types */}
                          <div className="pt-3 border-t border-border">
                            <div className="text-xs text-text-muted mb-2">Available Data Types:</div>
                            <div className="flex flex-wrap gap-1.5">
                              {source.dataTypes.map((type) => (
                                <Badge
                                  key={type}
                                  variant="outline"
                                  className="text-xs bg-background-secondary"
                                >
                                  {type}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Data Type Selection */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-text-primary">Select Data Types</h1>
                <p className="text-text-secondary">
                  Choose which types of data this rule should correlate across your selected sources
                  {selectedTemplate && ` • Based on ${selectedTemplate.name} template`}
                </p>
              </div>

              {/* Data Types Grid */}
              <div className="grid grid-cols-3 gap-5">
                {getAvailableDataTypes().map((dataType) => {
                  const Icon = iconMap[dataType.icon] || Activity;
                  const isSelected = selectedDataTypes.includes(dataType.id);
                  const isRecommended = selectedTemplate?.preConfigured.dataTypes.includes(dataType.id);

                  // Get which of the selected sources provide this data type
                  const providingSources = ruleDataSources
                    .filter(source =>
                      selectedSources.includes(source.id) &&
                      dataType.sources.includes(source.id)
                    );

                  return (
                    <Card
                      key={dataType.id}
                      className={`transition-all cursor-pointer relative ${
                        isSelected
                          ? 'border-2 border-accent-blue bg-accent-blue/5'
                          : 'border border-border hover:border-accent-blue/40'
                      }`}
                      onClick={() => handleDataTypeToggle(dataType.id)}
                    >
                      <CardContent className="p-5">
                        <div className="space-y-4">
                          {/* Header */}
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                                  isSelected
                                    ? 'bg-accent-blue/20 border-2 border-accent-blue'
                                    : 'bg-background-secondary border border-border'
                                }`}
                              >
                                <Icon
                                  className={`w-5 h-5 ${
                                    isSelected ? 'text-accent-blue' : 'text-text-muted'
                                  }`}
                                  strokeWidth={2}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="text-sm font-bold text-text-primary">
                                    {dataType.name}
                                  </h3>
                                  {isRecommended && (
                                    <Sparkles className="w-3.5 h-3.5 text-accent-yellow" />
                                  )}
                                </div>
                                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                                  {dataType.description}
                                </p>
                              </div>
                            </div>

                            {/* Checkbox */}
                            <div
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ml-2 ${
                                isSelected
                                  ? 'bg-accent-blue border-accent-blue'
                                  : 'border-border bg-background-secondary'
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                            </div>
                          </div>

                          {/* Providing Sources */}
                          <div className="pt-3 border-t border-border">
                            <div className="flex flex-wrap gap-1.5">
                              {providingSources.map((source) => (
                                <Badge
                                  key={source.id}
                                  variant="outline"
                                  className="text-xs bg-background-secondary"
                                >
                                  {source.name}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>

                      {/* Recommended badge */}
                      {isRecommended && (
                        <div className="absolute -top-2 -right-2">
                          <Badge className="bg-accent-yellow/20 text-accent-yellow border-accent-yellow/30 text-xs">
                            Recommended
                          </Badge>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Build & Test - Conditions + Simulation */}
          {currentStep === 4 && (
            <div className="space-y-8">
              {/* SECTION 1: Condition Builder */}
              <div className="space-y-6">
                <div className="space-y-1">
                  <h1 className="text-lg font-semibold text-text-primary">Build & Test Your Rule</h1>
                  <p className="text-sm text-text-muted">
                    Define correlation conditions and simulate to see the impact
                    {selectedTemplate && ` • Based on ${selectedTemplate.name} template`}
                  </p>
                </div>

                {/* Conditions Section Header */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent-blue/20 border-2 border-accent-blue flex items-center justify-center">
                    <span className="text-sm font-bold text-accent-blue">1</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-text-primary">Define Conditions</h2>
                    <p className="text-xs text-text-secondary">Specify how metrics should be correlated</p>
                  </div>
                </div>

                {/* Conditions List */}
                <div className="space-y-4">
                {conditions.map((condition, index) => {
                  const leftMetrics = condition.leftDataType ? metricOptions[condition.leftDataType] || [] : [];
                  const rightMetrics = condition.rightDataType ? metricOptions[condition.rightDataType] || [] : [];

                  const leftMetric = leftMetrics.find(m => m.id === condition.leftMetric);
                  const operators = leftMetric ? operatorsByType[leftMetric.type] || [] : [];
                  const isLastCondition = index === conditions.length - 1;

                  return (
                    <div key={condition.id}>
                      <Card className="border-2 border-border">
                        <CardContent className="p-5">
                          <div className="flex items-start gap-4">
                            {/* Condition Number */}
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-blue/20 text-accent-blue font-bold text-sm flex-shrink-0">
                              {index + 1}
                            </div>

                            {/* Condition Builder - Simple Horizontal Layout */}
                            <div className="flex-1 flex items-center gap-3">
                              {/* Left Data Type */}
                              <select
                                value={condition.leftDataType}
                                onChange={(e) => updateCondition(condition.id, 'leftDataType', e.target.value)}
                                className="flex-1 px-3 py-2 bg-background-secondary border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:border-accent-blue"
                              >
                                <option value="">Select data type...</option>
                                {selectedDataTypes.map((dtId) => {
                                  const dataType = dataTypeOptions.find(dt => dt.id === dtId);
                                  return dataType ? (
                                    <option key={dtId} value={dtId}>{dataType.name}</option>
                                  ) : null;
                                })}
                              </select>

                              {/* Left Metric */}
                              <select
                                value={condition.leftMetric}
                                onChange={(e) => updateCondition(condition.id, 'leftMetric', e.target.value)}
                                disabled={!condition.leftDataType}
                                className="flex-1 px-3 py-2 bg-background-secondary border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:border-accent-blue disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <option value="">
                                  {condition.leftDataType ? 'Select metric field...' : 'Select data type first...'}
                                </option>
                                {leftMetrics.map((metric) => (
                                  <option key={metric.id} value={metric.id}>{metric.label}</option>
                                ))}
                              </select>

                              {/* Operator */}
                              <select
                                value={condition.operator}
                                onChange={(e) => updateCondition(condition.id, 'operator', e.target.value)}
                                disabled={!condition.leftMetric}
                                className="px-4 py-2 bg-accent-blue/10 border-2 border-accent-blue/30 rounded-lg text-sm text-accent-blue font-bold focus:outline-none focus:border-accent-blue disabled:opacity-40"
                              >
                                <option value="">operator</option>
                                {operators.map((op) => (
                                  <option key={op.value} value={op.value}>{op.label}</option>
                                ))}
                              </select>

                              {/* Right Data Type */}
                              <select
                                value={condition.rightDataType}
                                onChange={(e) => updateCondition(condition.id, 'rightDataType', e.target.value)}
                                className="flex-1 px-3 py-2 bg-background-secondary border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:border-accent-blue"
                              >
                                <option value="">Select data type...</option>
                                {selectedDataTypes.map((dtId) => {
                                  const dataType = dataTypeOptions.find(dt => dt.id === dtId);
                                  return dataType ? (
                                    <option key={dtId} value={dtId}>{dataType.name}</option>
                                  ) : null;
                                })}
                              </select>

                              {/* Right Metric */}
                              <select
                                value={condition.rightMetric}
                                onChange={(e) => updateCondition(condition.id, 'rightMetric', e.target.value)}
                                disabled={!condition.rightDataType}
                                className="flex-1 px-3 py-2 bg-background-secondary border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:border-accent-blue disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <option value="">
                                  {condition.rightDataType ? 'Select metric field...' : 'Select data type first...'}
                                </option>
                                {rightMetrics.map((metric) => (
                                  <option key={metric.id} value={metric.id}>{metric.label}</option>
                                ))}
                              </select>
                            </div>

                            {/* Delete Button */}
                            {conditions.length > 1 && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeCondition(condition.id)}
                                className="flex-shrink-0 text-text-muted hover:text-accent-red"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>

                      {/* AND/OR Logic between conditions */}
                      {!isLastCondition && (
                        <div className="flex items-center justify-center py-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateCondition(condition.id, 'logicOperator', 'and')}
                              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                                condition.logicOperator === 'and'
                                  ? 'bg-accent-blue text-white'
                                  : 'bg-background-secondary text-text-muted hover:bg-background-tertiary'
                              }`}
                            >
                              AND
                            </button>
                            <span className="text-xs text-text-muted">or</span>
                            <button
                              onClick={() => updateCondition(condition.id, 'logicOperator', 'or')}
                              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                                condition.logicOperator === 'or'
                                  ? 'bg-accent-blue text-white'
                                  : 'bg-background-secondary text-text-muted hover:bg-background-tertiary'
                              }`}
                            >
                              OR
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Add Condition Button */}
                <Button
                  variant="outline"
                  onClick={addCondition}
                  className="w-full border-2 border-dashed border-border hover:border-accent-blue hover:bg-accent-blue/5 gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Another Condition
                </Button>
              </div>
              </div>

              {/* Divider with Simulate Button */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center">
                  <Button
                    onClick={handleSimulate}
                    disabled={!conditions.some(c => c.leftDataType && c.leftMetric && c.operator && c.rightDataType && c.rightMetric) || isSimulating}
                    className="bg-gradient-to-r from-accent-blue to-accent-cyan hover:from-accent-blue/90 hover:to-accent-cyan/90 gap-2 px-8 py-6 text-base font-semibold shadow-lg"
                  >
                    {isSimulating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Running Simulation...
                      </>
                    ) : (
                      <>
                        <Rocket className="w-5 h-5" />
                        {simulationRun ? 'Simulate again' : 'Simulate Rule'}
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* SECTION 2: Simulation Results */}
              {(isSimulating || simulationRun) && (
                <div ref={simulationResultsRef} className="space-y-6">
                  {/* Simulation Section Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-green/20 border-2 border-accent-green flex items-center justify-center">
                      <span className="text-sm font-bold text-accent-green">2</span>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-text-primary">Simulation Results</h2>
                      <p className="text-xs text-text-secondary">
                        {isSimulating ? 'Analyzing past 3 days of data...' : 'See what would have happened over the past 3 days'}
                      </p>
                    </div>
                  </div>

                  {/* Loading State */}
                  {isSimulating && (
                    <Card className="bg-background-primary">
                      <CardContent className="p-8">
                        <div className="flex flex-col items-center justify-center space-y-4">
                          <Loader2 className="w-12 h-12 text-accent-blue animate-spin" />
                          <div className="text-center space-y-2">
                            <p className="text-base font-semibold text-text-primary">Processing correlation conditions...</p>
                            <p className="text-sm text-text-secondary">This may take a few moments</p>
                          </div>
                          {/* Progress indicators */}
                          <div className="w-full max-w-md space-y-2 pt-4">
                            <div className="flex items-center justify-between text-xs text-text-muted">
                              <span>Analyzing past 3 days of signal data</span>
                              <span className="text-accent-blue">{simulationProgress}%</span>
                            </div>
                            <div className="h-1 bg-background-secondary rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan transition-all duration-100 ease-linear"
                                style={{ width: `${simulationProgress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Impact Summary Cards */}
                  {!isSimulating && (
                    <>
                  {/* Impact Summary Cards */}
                  <div className="grid grid-cols-4 gap-4">
                    <Card className="bg-accent-blue/5 border-accent-blue/30">
                      <CardContent className="p-4">
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-accent-blue uppercase tracking-wider">
                            Total Matches
                          </div>
                          <div className="text-2xl font-bold text-text-primary">127</div>
                          <div className="text-xs text-text-secondary">
                            correlated events found
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-accent-green/5 border-accent-green/30">
                      <CardContent className="p-4">
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-accent-green uppercase tracking-wider">
                            Noise Reduction
                          </div>
                          <div className="text-2xl font-bold text-text-primary">67%</div>
                          <div className="text-xs text-text-secondary">
                            fewer alerts to review
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-accent-cyan/5 border-accent-cyan/30">
                      <CardContent className="p-4">
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-accent-cyan uppercase tracking-wider">
                            Clusters Created
                          </div>
                          <div className="text-2xl font-bold text-text-primary">23</div>
                          <div className="text-xs text-text-secondary">
                            grouped correlations
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-accent-purple/5 border-accent-purple/30">
                      <CardContent className="p-4">
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-accent-purple uppercase tracking-wider">
                            Services Affected
                          </div>
                          <div className="text-2xl font-bold text-text-primary">12</div>
                          <div className="text-xs text-text-secondary">
                            across 4 environments
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Alert Volume Comparison */}
                  <Card className="bg-background-secondary">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-base font-bold text-text-primary">Alert Volume Comparison</h3>
                        <Badge variant="outline" className="bg-accent-green/10 text-accent-green border-accent-green/30">
                          -94% reduction
                        </Badge>
                      </div>

                      {/* Before/After Data */}
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-text-muted">Without This Rule</span>
                            <Badge variant="outline" className="bg-accent-red/10 text-accent-red border-accent-red/30 text-xs">
                              High Noise
                            </Badge>
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-text-secondary">Total Alerts</span>
                              <span className="font-bold text-text-primary">384</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-text-secondary">Requires Investigation</span>
                              <span className="font-bold text-accent-red">384</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 pl-6 border-l-2 border-accent-green/30">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-text-muted">With This Rule</span>
                            <Badge variant="outline" className="bg-accent-green/10 text-accent-green border-accent-green/30 text-xs">
                              Optimized
                            </Badge>
                          </div>
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-text-secondary">Total Correlations</span>
                              <span className="font-bold text-text-primary">127</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-text-secondary">Requires Investigation</span>
                              <span className="font-bold text-accent-green">23</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI-Powered Insights & Recommendations */}
                  <Card className="bg-background-secondary bg-gradient-to-br from-accent-blue/10 via-accent-purple/5 to-accent-cyan/10 border-2 border-accent-blue/30">
                    <CardContent className="p-5">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-base font-bold text-text-primary">AI-Powered Insights & Recommendations</h3>
                            <p className="text-xs text-text-secondary">
                              Analysis of your rule's impact and suggestions for refinement
                            </p>
                          </div>
                        </div>

                        {/* Key Insights */}
                        <div className="bg-background-primary/60 backdrop-blur-sm border border-border rounded-lg p-4">
                          <h4 className="text-sm font-semibold text-text-primary mb-3">Key Insights</h4>
                          <ul className="space-y-2 text-xs text-text-secondary">
                            <li className="flex items-start gap-2">
                              <span className="text-accent-blue font-bold mt-0.5">•</span>
                              <span>
                                Reduces alert investigation load by <strong className="text-text-primary">67%</strong>, saving approximately <strong className="text-text-primary">8.2 hours</strong> over 3 days
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-accent-blue font-bold mt-0.5">•</span>
                              <span>
                                Improves time to root cause from <strong className="text-text-primary">45 minutes to 18 minutes</strong>
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-accent-blue font-bold mt-0.5">•</span>
                              <span>
                                <strong className="text-text-primary">94% confidence</strong> on top matches indicates strong correlation accuracy
                              </span>
                            </li>
                          </ul>
                        </div>

                        {/* Recommendations - Collapsible */}
                        <div className="bg-background-primary/60 backdrop-blur-sm border border-border rounded-lg p-4 hover:border-accent-cyan/40 transition-colors cursor-pointer">
                          <button
                            onClick={() => setShowRecommendations(!showRecommendations)}
                            className="w-full flex items-center justify-between group"
                          >
                            <h4 className="text-sm font-semibold text-text-primary">Recommendations to Refine</h4>
                            <ChevronDown className={`w-5 h-5 text-text-muted group-hover:text-accent-cyan transition-all ${showRecommendations ? 'rotate-180' : ''}`} />
                          </button>

                          {showRecommendations && (
                            <>
                              <div className="space-y-3 mt-4 pt-4 border-t border-border">
                                {[
                                  {
                                    title: 'Add Time Window Constraint',
                                    description: 'Correlate events only if they occur within 5 minutes of each other to reduce false positives',
                                    impact: 'Improves accuracy by ~12%',
                                    icon: Activity
                                  },
                                  {
                                    title: 'Include Additional Data Type',
                                    description: 'Add "Traces" data type to capture distributed tracing signals for better root cause analysis',
                                    impact: 'Captures 23% more relevant signals',
                                    icon: GitBranch
                                  },
                                  {
                                    title: 'Adjust Confidence Threshold',
                                    description: 'Set minimum confidence to 85% to filter out low-quality correlations',
                                    impact: 'Reduces noise by 15%',
                                    icon: Target
                                  }
                                ].map((recommendation, index) => {
                                  const Icon = recommendation.icon;
                                  return (
                                    <div key={index} className="bg-background-primary border border-border rounded-lg p-4">
                                      <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-accent-cyan/20 border border-accent-cyan/30 flex items-center justify-center flex-shrink-0">
                                          <Icon className="w-4 h-4 text-accent-cyan" />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                          <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-bold text-text-primary">{recommendation.title}</h4>
                                            <Badge variant="outline" className="bg-accent-green/10 text-accent-green border-accent-green/30 text-xs">
                                              {recommendation.impact}
                                            </Badge>
                                          </div>
                                          <p className="text-xs text-text-secondary leading-relaxed">
                                            {recommendation.description}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <Button className="w-full mt-4 bg-gradient-to-r from-accent-blue to-accent-purple hover:from-accent-blue/90 hover:to-accent-purple/90 gap-2">
                                <Sparkles className="w-4 h-4" />
                                Apply These Recommendations
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Sample Correlated Events & Distribution Breakdown - Side by Side */}
                  <div className="grid grid-cols-3 gap-6">
                    {/* Sample Correlated Events - Takes up 2/3 width */}
                    <div className="col-span-2">
                      <Card className="bg-background-secondary h-full">
                        <CardContent className="p-5">
                          <h3 className="text-base font-bold text-text-primary mb-4">Sample Correlated Events</h3>
                          <div className="space-y-3">
                            {[
                              {
                                id: 1,
                                confidence: 94,
                                services: ['API Gateway', 'Auth Service', 'User DB'],
                                description: 'Latency spike correlated with increased error rate',
                                severity: 'high',
                                timestamp: '2m ago'
                              },
                              {
                                id: 2,
                                confidence: 91,
                                services: ['Payment Service', 'Redis Cache'],
                                description: 'Cache misses correlate with timeout errors',
                                severity: 'critical',
                                timestamp: '8m ago'
                              },
                              {
                                id: 3,
                                confidence: 88,
                                services: ['Order Service', 'Inventory DB', 'Notification Service'],
                                description: 'Database connection pool exhaustion affects downstream',
                                severity: 'high',
                                timestamp: '15m ago'
                              },
                              {
                                id: 4,
                                confidence: 85,
                                services: ['Frontend', 'CDN'],
                                description: 'Asset loading failures aligned with CDN degradation',
                                severity: 'medium',
                                timestamp: '23m ago'
                              },
                              {
                                id: 5,
                                confidence: 82,
                                services: ['Worker Queue', 'Email Service'],
                                description: 'Queue backlog matches email delivery delays',
                                severity: 'medium',
                                timestamp: '45m ago'
                              }
                            ].map((event) => (
                              <div key={event.id} className="p-4 bg-background-tertiary border border-border rounded-lg hover:border-accent-blue/50 transition-all cursor-pointer">
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      <div className={`w-2 h-2 rounded-full ${
                                        event.severity === 'critical' ? 'bg-accent-red' :
                                        event.severity === 'high' ? 'bg-accent-orange' :
                                        'bg-accent-yellow'
                                      }`} />
                                      <Badge variant="outline" className={`text-xs ${
                                        event.confidence >= 90 ? 'bg-accent-green/10 text-accent-green border-accent-green/30' :
                                        event.confidence >= 85 ? 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30' :
                                        'bg-accent-blue/10 text-accent-blue border-accent-blue/30'
                                      }`}>
                                        {event.confidence}% confidence
                                      </Badge>
                                    </div>
                                  </div>
                                  <span className="text-xs text-text-muted">{event.timestamp}</span>
                                </div>
                                <p className="text-sm text-text-primary font-medium mb-3">
                                  {event.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {event.services.map((service, idx) => (
                                    <Badge key={idx} variant="outline" className="text-xs bg-background-secondary">
                                      {service}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Distribution Breakdown - Takes up 1/3 width */}
                    <div className="col-span-1">
                      <Card className="bg-background-secondary h-full">
                        <CardContent className="p-5">
                          <h3 className="text-base font-bold text-text-primary mb-4">Distribution Breakdown</h3>
                          <div className="space-y-6">
                            {/* Services */}
                            <div className="space-y-3">
                              <div className="text-sm font-semibold text-text-secondary">By Service</div>
                              <div className="space-y-2">
                                {[
                                  { name: 'Payment Service', count: 34, percentage: 27 },
                                  { name: 'API Gateway', count: 28, percentage: 22 },
                                  { name: 'Auth Service', count: 25, percentage: 20 },
                                  { name: 'Order Service', count: 21, percentage: 17 },
                                  { name: 'Others', count: 19, percentage: 14 }
                                ].map((service, idx) => (
                                  <div key={idx} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-text-primary font-medium">{service.name}</span>
                                      <span className="text-text-muted font-mono">{service.count}</span>
                                    </div>
                                    <div className="h-1.5 bg-background-tertiary rounded-full overflow-hidden">
                                      <div
                                        className="h-full bg-accent-cyan rounded-full"
                                        style={{ width: `${service.percentage}%` }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Environments */}
                            <div className="space-y-3">
                              <div className="text-sm font-semibold text-text-secondary">By Environment</div>
                              <div className="space-y-2">
                                {[
                                  { name: 'Production', count: 68, percentage: 54, color: 'bg-accent-red' },
                                  { name: 'Staging', count: 38, percentage: 30, color: 'bg-accent-orange' },
                                  { name: 'Development', count: 21, percentage: 16, color: 'bg-accent-blue' }
                                ].map((env, idx) => (
                                  <div key={idx} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-text-primary font-medium">{env.name}</span>
                                      <span className="text-text-muted font-mono">{env.count}</span>
                                    </div>
                                    <div className="h-1.5 bg-background-tertiary rounded-full overflow-hidden">
                                      <div
                                        className={`h-full ${env.color} rounded-full`}
                                        style={{ width: `${env.percentage}%` }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Regions */}
                            <div className="space-y-3">
                              <div className="text-sm font-semibold text-text-secondary">By Region</div>
                              <div className="space-y-2">
                                {[
                                  { name: 'US-East', count: 52, percentage: 41 },
                                  { name: 'US-West', count: 39, percentage: 31 },
                                  { name: 'EU-Central', count: 24, percentage: 19 },
                                  { name: 'AP-Southeast', count: 12, percentage: 9 }
                                ].map((region, idx) => (
                                  <div key={idx} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-text-primary font-medium">{region.name}</span>
                                      <span className="text-text-muted font-mono">{region.count}</span>
                                    </div>
                                    <div className="h-1.5 bg-background-tertiary rounded-full overflow-hidden">
                                      <div
                                        className="h-full bg-accent-purple rounded-full"
                                        style={{ width: `${region.percentage}%` }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Clusters & Patterns - Collapsible */}
                  <Card className="bg-background-secondary">
                    <CardContent className="p-5">
                      <button
                        onClick={() => setShowClustersPatterns(!showClustersPatterns)}
                        className="w-full flex items-center justify-between group"
                      >
                        <h3 className="text-base font-bold text-text-primary">Clusters & Signal Patterns</h3>
                        <ChevronDown className={`w-5 h-5 text-text-muted transition-transform ${showClustersPatterns ? 'rotate-180' : ''}`} />
                      </button>

                      {showClustersPatterns && (
                        <div className="mt-4 space-y-4">
                          {/* Clusters */}
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-4 bg-accent-cyan rounded-full" />
                              <h4 className="text-sm font-bold text-text-primary">Clusters Formed</h4>
                              <Badge variant="outline" className="bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30 text-xs">
                                23 total
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { name: 'Payment Flow Degradation', events: 47, services: 5, severity: 'critical' },
                                { name: 'Database Connection Issues', events: 38, services: 8, severity: 'high' },
                                { name: 'API Latency Spikes', events: 31, services: 6, severity: 'high' },
                                { name: 'Cache Performance', events: 22, services: 3, severity: 'medium' },
                                { name: 'CDN Content Delivery', events: 18, services: 2, severity: 'medium' },
                                { name: 'Authentication Timeouts', events: 15, services: 4, severity: 'high' }
                              ].map((cluster, idx) => (
                                <div key={idx} className="p-3 bg-background-tertiary border border-border rounded-lg">
                                  <div className="flex items-start justify-between mb-2">
                                    <div className={`w-2 h-2 rounded-full mt-1 ${
                                      cluster.severity === 'critical' ? 'bg-accent-red' :
                                      cluster.severity === 'high' ? 'bg-accent-orange' :
                                      'bg-accent-yellow'
                                    }`} />
                                    <span className="text-xs text-text-muted">{cluster.events} events</span>
                                  </div>
                                  <p className="text-sm font-semibold text-text-primary mb-1">{cluster.name}</p>
                                  <p className="text-xs text-text-secondary">{cluster.services} services affected</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Signal Patterns */}
                          <div className="space-y-3 pt-3 border-t border-border">
                            <div className="flex items-center gap-2">
                              <div className="w-1 h-4 bg-accent-purple rounded-full" />
                              <h4 className="text-sm font-bold text-text-primary">Signal Patterns Detected</h4>
                              <Badge variant="outline" className="bg-accent-purple/10 text-accent-purple border-accent-purple/30 text-xs">
                                8 patterns
                              </Badge>
                            </div>
                            <div className="space-y-2">
                              {[
                                { pattern: 'Cascading Failures', description: 'Service dependencies failing in sequence', occurrences: 12 },
                                { pattern: 'Traffic Surge Impact', description: 'Load increases causing downstream effects', occurrences: 9 },
                                { pattern: 'Resource Exhaustion', description: 'Memory/CPU limits triggering errors', occurrences: 8 },
                                { pattern: 'Retry Storm', description: 'Failed requests causing exponential retries', occurrences: 7 },
                                { pattern: 'Network Partition', description: 'Connectivity issues between regions', occurrences: 5 }
                              ].map((pattern, idx) => (
                                <div key={idx} className="p-3 bg-background-tertiary border border-border rounded-lg">
                                  <div className="flex items-start justify-between mb-1">
                                    <p className="text-sm font-semibold text-text-primary">{pattern.pattern}</p>
                                    <Badge variant="outline" className="text-xs bg-accent-purple/10 text-accent-purple border-accent-purple/30">
                                      {pattern.occurrences}x
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-text-secondary">{pattern.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 5: Review & AI Insights */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-text-primary">Review & Finalize Rule</h1>
                <p className="text-text-secondary">
                  Review your configuration and expected impact before creating the rule
                </p>
              </div>

              {/* Rule Name Input */}
              <Card className="bg-background-primary">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-text-primary">Rule Name</label>
                    <input
                      type="text"
                      value={ruleConfig.name}
                      onChange={(e) => setRuleConfig(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter a descriptive name for this rule..."
                      className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-text-primary focus:outline-none focus:border-accent-blue"
                    />
                    <p className="text-xs text-text-muted">
                      Choose a clear name that describes what this rule correlates
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Expected Impact Preview */}
              <Card className="bg-accent-green/5 border-accent-green/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-green/20 border-2 border-accent-green flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-accent-green" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <h3 className="text-sm font-bold text-text-primary">Expected Impact</h3>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-xl font-bold text-accent-green">67%</div>
                          <div className="text-xs text-text-muted">Noise Reduction</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-text-primary">18 min</div>
                          <div className="text-xs text-text-muted">Avg. Resolution Time</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-text-primary">94%</div>
                          <div className="text-xs text-text-muted">Confidence Score</div>
                        </div>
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
                          {selectedSources.length} source{selectedSources.length !== 1 ? 's' : ''} configured
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedSources.map(sourceId => {
                          const source = ruleDataSources.find(s => s.id === sourceId);
                          return source ? (
                            <Badge key={sourceId} variant="outline" className="bg-background-secondary">
                              {source.name}
                            </Badge>
                          ) : null;
                        })}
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
                          {selectedDataTypes.length} data type{selectedDataTypes.length !== 1 ? 's' : ''} selected
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedDataTypes.map(dtId => {
                          const dataType = dataTypeOptions.find(dt => dt.id === dtId);
                          return dataType ? (
                            <Badge key={dtId} variant="outline" className="bg-background-secondary">
                              {dataType.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Conditions Summary */}
              <Card className="bg-background-primary">
                <CardContent className="p-5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <GitBranch className="w-5 h-5 text-accent-cyan" />
                      <h3 className="text-sm font-bold text-text-primary">Correlation Conditions</h3>
                    </div>
                    <div className="space-y-2">
                      {conditions.filter(c => c.leftDataType && c.leftMetric && c.operator && c.rightDataType && c.rightMetric).map((condition, index) => {
                        const leftDataType = dataTypeOptions.find(dt => dt.id === condition.leftDataType);
                        const rightDataType = dataTypeOptions.find(dt => dt.id === condition.rightDataType);
                        const leftMetric = metricOptions[condition.leftDataType]?.find(m => m.id === condition.leftMetric);
                        const rightMetric = metricOptions[condition.rightDataType]?.find(m => m.id === condition.rightMetric);
                        const operator = operatorsByType[leftMetric?.type]?.find(op => op.value === condition.operator);

                        return (
                          <div key={condition.id} className="flex items-center gap-2 p-3 bg-background-secondary rounded-lg">
                            <div className="w-6 h-6 rounded-full bg-accent-blue/20 text-accent-blue flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1 text-sm text-text-primary font-mono">
                              <span className="font-bold text-accent-cyan">{leftDataType?.name}</span>
                              <span className="text-text-secondary">.</span>
                              <span className="text-accent-cyan">{leftMetric?.label}</span>
                              <span className="mx-2 text-text-muted font-semibold">{operator?.label}</span>
                              <span className="font-bold text-accent-cyan">{rightDataType?.name}</span>
                              <span className="text-text-secondary">.</span>
                              <span className="text-accent-cyan">{rightMetric?.label}</span>
                            </div>
                            {index < conditions.length - 1 && condition.logicOperator && (
                              <Badge variant="outline" className="text-xs bg-accent-blue/10 text-accent-blue border-accent-blue/30">
                                {condition.logicOperator.toUpperCase()}
                              </Badge>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="text-xs text-text-muted">
                      {conditions.filter(c => c.leftDataType && c.leftMetric && c.operator && c.rightDataType && c.rightMetric).length} condition{conditions.length !== 1 ? 's' : ''} defined
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          )}
        </div>

        {/* Navigation Footer - Sticky at bottom (hidden in modal mode) */}
        {!isModal && (
          <div className="fixed bottom-0 right-0 left-[220px] bg-background-primary border-t border-border z-20">
            <div className="max-w-[1400px] mx-auto px-8 py-4">
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={currentStep === 1 ? handleCancel : handleBack}
                  className="gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {currentStep === 1 ? 'Cancel' : 'Back'}
                </Button>

                <div className="flex items-center gap-3">
                  {currentStep > 1 && currentStep < STEPS.length && (
                    <span className="text-sm text-text-muted">
                      Step {currentStep} of {STEPS.length}
                    </span>
                  )}
                  {currentStep < STEPS.length ? (
                    <Button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className="gap-2"
                    >
                      Continue
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        onClick={handleCancel}
                      >
                        Save as Draft
                      </Button>
                      <Button
                        onClick={() => {
                          // TODO: Save rule logic
                          handleComplete();
                        }}
                        className="gap-2 bg-accent-green hover:bg-accent-green/90"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Create Rule
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
    </>
  );

  if (isModal) {
    return (
      <>
        <DialogHeader onClose={onClose}>
          <DialogTitle>Create Correlation Rule</DialogTitle>
          <DialogDescription>
            Configure conditions to automatically correlate related alerts
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="flex-1 overflow-y-auto">
          <div className="pb-24">
            {wizardContent}
          </div>
        </DialogBody>
        {/* Navigation Footer for modal */}
        <div className="border-t border-border bg-background-primary px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={currentStep === 1 ? handleCancel : handleBack}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              {currentStep === 1 ? 'Cancel' : 'Back'}
            </Button>

            <div className="flex items-center gap-3">
              {currentStep > 1 && currentStep < STEPS.length && (
                <span className="text-sm text-text-muted">
                  Step {currentStep} of {STEPS.length}
                </span>
              )}
              {currentStep < STEPS.length ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="gap-2"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                  >
                    Save as Draft
                  </Button>
                  <Button
                    onClick={() => {
                      // TODO: Save rule logic
                      handleComplete();
                    }}
                    className="gap-2 bg-accent-green hover:bg-accent-green/90"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Create Rule
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <Layout
      breadcrumbs={['Alert Correlation', 'Settings', 'Create Rule']}
      showRightPanel={false}
    >
      <div className="flex flex-col h-full">
        {wizardContent}
      </div>
    </Layout>
  );
}
