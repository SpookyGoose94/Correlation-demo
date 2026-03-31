// Helper function to generate timestamps
const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000);
const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60 * 1000);
const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

// Mock Teams for team-centric scope selector
export const teams = [
  { id: 'team-platform', name: 'Platform Team', isDefault: true },
  { id: 'team-payments', name: 'Payments Team', isDefault: false },
  { id: 'team-checkout', name: 'Checkout Team', isDefault: false },
  { id: 'team-infrastructure', name: 'Infrastructure Team', isDefault: false },
];

// Mock Explanatory Dimensions (Zone 1 - Patterns That Matter)
// These are the dominant signals that explain why issues are correlated
export const explanatoryDimensions = [
  {
    id: 'dimension-latency',
    dimension: 'Latency',
    issuesExplained: 240,
    coverage: 68,  // percentage of correlated issues
    trend: 'increasing',  // increasing, decreasing, stable
    trendValue: '+24%',  // WoW change
    severity: 'critical',
    timestamp: minutesAgo(12),
    affectedServices: ['checkout-service', 'payment-api', 'customer-db', 'orders-db'],
    description: 'Elevated response times and timeouts are the primary signal explaining the majority of correlated issues',
    // Mini chart for card display
    chartData: [
      { time: '10:00', value: 145 },
      { time: '10:15', value: 168 },
      { time: '10:30', value: 192 },
      { time: '10:45', value: 215 },
      { time: '11:00', value: 240 },
    ],
  },
  {
    id: 'dimension-deployment',
    dimension: 'Deployment',
    issuesExplained: 187,
    coverage: 53,
    trend: 'increasing',
    trendValue: '+18%',
    severity: 'high',
    timestamp: minutesAgo(23),
    affectedServices: ['api-gateway', 'payment-api', 'auth-service', 'notification-worker'],
    description: 'Recent deployments correlate with elevated error rates and service disruptions',
    chartData: [
      { time: '09:30', value: 98 },
      { time: '09:45', value: 122 },
      { time: '10:00', value: 145 },
      { time: '10:15', value: 168 },
      { time: '10:30', value: 187 },
    ],
  },
  {
    id: 'dimension-errors',
    dimension: 'Error Rate',
    issuesExplained: 156,
    coverage: 44,
    trend: 'increasing',
    trendValue: '+32%',
    severity: 'high',
    timestamp: minutesAgo(8),
    affectedServices: ['payment-gateway', 'checkout-service', 'billing-worker'],
    description: 'Abnormal error rates are consistently present across correlated issue groups',
    chartData: [
      { time: '10:00', value: 87 },
      { time: '10:15', value: 102 },
      { time: '10:30', value: 124 },
      { time: '10:45', value: 142 },
      { time: '11:00', value: 156 },
    ],
  },
  {
    id: 'dimension-infrastructure',
    dimension: 'Resource Saturation',
    issuesExplained: 98,
    coverage: 28,
    trend: 'stable',
    trendValue: '+2%',
    severity: 'medium',
    timestamp: hoursAgo(1),
    affectedServices: ['user-session-service', 'cache-cluster', 'worker-pool'],
    description: 'Memory and CPU saturation patterns appear alongside correlated issues',
    chartData: [
      { time: '09:00', value: 89 },
      { time: '09:30', value: 92 },
      { time: '10:00', value: 94 },
      { time: '10:30', value: 96 },
      { time: '11:00', value: 98 },
    ],
  },
];

// Mock Emerging Patterns (Zone 2 - What's New or Changing)
// Patterns that are newly emerging or changing significantly compared to baseline
export const emergingPatterns = [
  {
    id: 'emerging-1',
    type: 'new_pattern',
    title: 'New Pattern: Deployment-Checkout Correlation',
    description: 'Deployment events now correlate with 42 checkout issues (↑ from 5 in previous week)',
    severity: 'high',
    change: '+740%',
    baseline: {
      period: 'last 7 days',
      previousValue: 5,
      currentValue: 42,
    },
    detectedAt: hoursAgo(2),
    impactedServices: ['checkout-service', 'payment-api', 'cart-service'],
    trend: 'increasing',
  },
  {
    id: 'emerging-2',
    type: 'coverage_increase',
    title: 'Latency Coverage Increased',
    description: 'Latency pattern coverage increased from 40% → 68% WoW',
    severity: 'medium',
    change: '+28%',
    baseline: {
      period: 'last 7 days',
      previousValue: 40,
      currentValue: 68,
    },
    detectedAt: hoursAgo(6),
    impactedServices: ['checkout-service', 'payment-api', 'customer-db', 'orders-db'],
    trend: 'increasing',
  },
  {
    id: 'emerging-3',
    type: 'signal_shift',
    title: 'Dominant Signal Shift: Errors → Latency',
    description: 'Last week errors dominated. Today latency is the primary signal',
    severity: 'high',
    change: 'shift',
    baseline: {
      period: 'last 7 days',
      previousSignal: 'Errors',
      currentSignal: 'Latency',
    },
    detectedAt: hoursAgo(12),
    impactedServices: ['checkout-service', 'payment-api', 'customer-db'],
    trend: 'shifting',
  },
];

// Mock Correlation Health Metrics (Zone 4 - Correlation Health & Trust)
export const correlationHealth = {
  noiseReduction: {
    currentPeriod: {
      alertVolume: 12000,
      periodLabel: 'This month',
    },
    previousPeriod: {
      alertVolume: 20000,
      periodLabel: 'Last month',
    },
    reduction: '-40%',
    suppressedAlerts: 8000,
    consolidationRatio: '5.2:1',
  },
  correlationCoverage: {
    percentageCorrelated: 74,
    totalIssues: 1248,
    correlatedIssues: 923,
    uncorrelatedIssues: 325,
    trend: '+6%',
    trendLabel: 'vs last week',
  },
  humanInterventionSignals: {
    manualEditsThisWeek: 12,
    manualEditsLastWeek: 32,
    trend: '-62%',
    trendLabel: 'WoW decrease',
    unlinkActions: 4,
    relinkActions: 3,
    ruleEdits: 5,
  },
  rulePerformance: {
    totalActiveRules: 7,
    rulesWithHighConfidence: 5,
    rulesWithModerateConfidence: 2,
    averageAccuracy: 89,
    topPerformingRule: {
      name: 'Post-deployment error correlation',
      accuracy: 94,
      matchCount: 187,
    },
  },
  dataQualityStatus: 'good', // 'good', 'moderate', 'poor'
};

// Mock Impact Clusters (Zone 3 - Where to Act)
// Enhanced with blast radius, persistence, confidence, and primary explanatory dimensions
export const impactClusters = [
  {
    id: 'cluster-1',
    name: 'Post-Deployment API Errors',
    category: 'deployment',
    issues: 45,
    alerts: 53,
    services: 4,
    severity: 'critical',
    startTime: minutesAgo(23),
    status: 'active',
    description: 'Multiple API services experiencing elevated error rates following v2.3.1 deployment',
    // Zone 3 enhancements
    blastRadius: {
      services: 4,
      environments: ['prod'],
      regions: ['us-east-1', 'us-west-2'],
      teams: ['Payments Team', 'Checkout Team'],
    },
    persistenceSignal: '23 minutes',
    confidence: 94, // High
    primaryExplanatoryDimensions: ['Deployment', 'Error Rate'],
    chartData: [
      { time: '10:00', value: 5 },
      { time: '10:10', value: 15 },
      { time: '10:20', value: 35 },
      { time: '10:30', value: 45 },
      { time: '10:40', value: 53 },
    ],
  },
  {
    id: 'cluster-2',
    name: 'Database Latency Cascade',
    category: 'latency',
    issues: 28,
    alerts: 34,
    services: 6,
    severity: 'high',
    startTime: hoursAgo(1),
    status: 'active',
    description: 'Cascading latency issues affecting database replicas and dependent services',
    // Zone 3 enhancements
    blastRadius: {
      services: 6,
      environments: ['prod'],
      regions: ['us-east-1', 'us-west-2', 'eu-west-1'],
      teams: ['Infrastructure Team', 'Platform Team'],
    },
    persistenceSignal: '1 hour',
    confidence: 87, // High
    primaryExplanatoryDimensions: ['Latency', 'Resource Saturation'],
    chartData: [
      { time: '11:00', value: 8 },
      { time: '11:15', value: 14 },
      { time: '11:30', value: 22 },
      { time: '11:45', value: 28 },
      { time: '12:00', value: 34 },
    ],
  },
  {
    id: 'cluster-3',
    name: 'Infrastructure: Storage Capacity',
    category: 'infrastructure',
    issues: 12,
    alerts: 18,
    services: 3,
    severity: 'medium',
    startTime: hoursAgo(3),
    status: 'active',
    description: 'Storage volume approaching capacity thresholds across multiple availability zones',
    // Zone 3 enhancements
    blastRadius: {
      services: 3,
      environments: ['prod', 'staging'],
      regions: ['us-east-1', 'us-west-2'],
      teams: ['Infrastructure Team'],
    },
    persistenceSignal: '3 hours',
    confidence: 76, // Moderate
    primaryExplanatoryDimensions: ['Resource Saturation'],
    chartData: [
      { time: '09:00', value: 4 },
      { time: '10:00', value: 8 },
      { time: '11:00', value: 12 },
      { time: '12:00', value: 15 },
      { time: '13:00', value: 18 },
    ],
  },
  {
    id: 'cluster-4',
    name: 'Payment Gateway Timeout Cluster',
    category: 'errors',
    issues: 67,
    alerts: 89,
    services: 5,
    severity: 'critical',
    startTime: minutesAgo(45),
    status: 'active',
    description: 'High volume of timeout errors in payment processing services',
    // Zone 3 enhancements
    blastRadius: {
      services: 5,
      environments: ['prod'],
      regions: ['us-east-1'],
      teams: ['Payments Team', 'Platform Team'],
    },
    persistenceSignal: '45 minutes',
    confidence: 91, // High
    primaryExplanatoryDimensions: ['Error Rate', 'Latency'],
    chartData: [
      { time: '11:15', value: 12 },
      { time: '11:30', value: 34 },
      { time: '11:45', value: 56 },
      { time: '12:00', value: 78 },
      { time: '12:15', value: 89 },
    ],
  },
];

// Mock Correlations (detailed list)
export const correlations = [
  {
    id: 'corr-1',
    clusterId: 'cluster-1',
    title: 'API Error Spike + Deployment Event',
    signals: [
      { type: 'alert', source: 'payment-api', message: 'Error rate exceeded threshold (5%)' },
      { type: 'event', source: 'deployment-pipeline', message: 'Deployed v2.3.1 to production' },
      { type: 'alert', source: 'checkout-service', message: 'HTTP 500 errors increased by 300%' },
      { type: 'issue', source: 'error-tracking', message: 'New error: NullPointerException in PaymentProcessor' },
    ],
    confidence: 94,
    rule: 'Post-deployment error correlation',
    timestamp: minutesAgo(23),
    severity: 'critical',
  },
  {
    id: 'corr-2',
    clusterId: 'cluster-2',
    title: 'Database Latency + High Query Volume',
    signals: [
      { type: 'alert', source: 'customer-db-us', message: 'Query latency p95 > 500ms' },
      { type: 'alert', source: 'customer-db-eu', message: 'Query latency p95 > 450ms' },
      { type: 'alert', source: 'connection-pool', message: 'Connection pool exhausted' },
    ],
    confidence: 87,
    rule: 'Database performance correlation',
    timestamp: minutesAgo(52),
    severity: 'high',
  },
  {
    id: 'corr-3',
    clusterId: 'cluster-4',
    title: 'Payment Timeout + External API Degradation',
    signals: [
      { type: 'alert', source: 'payment-gateway', message: 'Timeout rate > 10%' },
      { type: 'event', source: 'stripe-api', message: 'Stripe API latency increased' },
      { type: 'alert', source: 'payment-worker', message: 'Queue backlog growing' },
      { type: 'issue', source: 'customer-support', message: 'Increased payment failure tickets' },
    ],
    confidence: 91,
    rule: 'External dependency correlation',
    timestamp: minutesAgo(45),
    severity: 'critical',
  },
  {
    id: 'corr-4',
    clusterId: 'cluster-3',
    title: 'Storage Capacity + Log Volume Spike',
    signals: [
      { type: 'alert', source: 'storage-volume-1', message: 'Disk usage > 85%' },
      { type: 'alert', source: 'log-aggregator', message: 'High log ingestion rate detected' },
      { type: 'event', source: 'monitoring', message: 'Debug logging enabled on production services' },
    ],
    confidence: 78,
    rule: 'Resource exhaustion correlation',
    timestamp: hoursAgo(2),
    severity: 'medium',
  },
  {
    id: 'corr-5',
    clusterId: 'cluster-2',
    title: 'Database Replication Lag + Network Congestion',
    signals: [
      { type: 'alert', source: 'orders-db-replica', message: 'Replication lag > 30 seconds' },
      { type: 'alert', source: 'network-monitor', message: 'High packet loss detected' },
      { type: 'alert', source: 'orders-service', message: 'Stale read detected' },
    ],
    confidence: 83,
    rule: 'Infrastructure correlation',
    timestamp: hoursAgo(1),
    severity: 'high',
  },
  {
    id: 'corr-6',
    clusterId: 'cluster-1',
    title: 'Authentication Failures + Cache Miss Rate',
    signals: [
      { type: 'alert', source: 'auth-service', message: 'Authentication failure rate > 3%' },
      { type: 'alert', source: 'redis-cache', message: 'Cache miss rate > 40%' },
      { type: 'event', source: 'cache-invalidation', message: 'Mass cache invalidation triggered' },
    ],
    confidence: 89,
    rule: 'Service dependency correlation',
    timestamp: minutesAgo(34),
    severity: 'high',
  },
];

// Detailed correlation data with topology
export const correlationDetails = {
  'corr-1': {
    ...correlations[0],
    summary: 'A deployment to production (v2.3.1) immediately triggered cascading errors across payment processing services. The error signatures indicate a code defect in the payment validation logic affecting 4 downstream services.',
    topology: {
      nodes: [
        { id: 'deploy', name: 'Deployment', type: 'gateway', layer: 0, status: 'medium', alertCount: 0, metrics: 'v2.3.1' },
        { id: 'payment-api', name: 'payment-api', type: 'service', layer: 1, status: 'critical', alertCount: 3, metrics: '340% ↑', details: ['Error rate: 8.4%', 'p95: 450ms', 'Requests/min: 1.2K'] },
        { id: 'checkout', name: 'checkout-service', type: 'service', layer: 2, status: 'critical', alertCount: 2, metrics: '237% ↑', details: ['HTTP 500: 342', 'p95: 890ms', 'Requests/min: 850'] },
        { id: 'billing', name: 'billing-worker', type: 'worker', layer: 2, status: 'high', alertCount: 1, metrics: '12% fail', details: ['Queue failures: 12%', 'Backlog: 89'] },
        { id: 'orders', name: 'order-processor', type: 'service', layer: 2, status: 'high', alertCount: 1, metrics: 'timeout', details: ['Timeouts: 45', 'p95: 1.2s'] },
        { id: 'customers', name: 'customer-facing', type: 'service', layer: 3, status: 'medium', alertCount: 0, metrics: '24% ↓', details: ['Completion rate: 76%', 'User complaints: 67'] },
      ],
      connections: [
        { from: 'deploy', to: 'payment-api', type: 'trigger', status: 'critical' },
        { from: 'payment-api', to: 'checkout', type: 'call', status: 'impacted' },
        { from: 'payment-api', to: 'billing', type: 'call', status: 'impacted' },
        { from: 'payment-api', to: 'orders', type: 'call', status: 'impacted' },
        { from: 'checkout', to: 'customers', type: 'dependency', status: 'impacted' },
        { from: 'billing', to: 'customers', type: 'dependency', status: 'impacted' },
        { from: 'orders', to: 'customers', type: 'dependency', status: 'impacted' },
        { from: 'deploy', to: 'checkout', type: 'dependency', status: 'normal' },
        { from: 'checkout', to: 'billing', type: 'dependency', status: 'normal' },
      ],
    },
    timeline: [
      { time: minutesAgo(23), event: 'Deployment Initiated', description: 'Version v2.3.1 deployed to production', source: 'deployment-pipeline', severity: 'medium' },
      { time: minutesAgo(21), event: 'Error Rate Spike', description: 'payment-api error rate exceeded 5% threshold', source: 'payment-api', severity: 'critical' },
      { time: minutesAgo(20), event: 'Cascading Failures', description: 'checkout-service HTTP 500 errors increased by 300%', source: 'checkout-service', severity: 'critical' },
      { time: minutesAgo(18), event: 'Root Cause Identified', description: 'New error detected: NullPointerException in PaymentProcessor', source: 'error-tracking', severity: 'high' },
      { time: minutesAgo(15), event: 'Correlation Created', description: 'System automatically correlated 4 signals', source: 'correlation-engine', severity: 'medium' },
    ],
    relatedCluster: {
      name: 'Post-Deployment API Errors',
      alerts: 53,
      services: 4,
    },
  },
  'corr-2': {
    ...correlations[1],
    summary: 'Database query latency increased across multiple regions, exhausting connection pools. The root cause appears to be slow queries from the reporting-worker not releasing connections properly.',
    topology: {
      nodes: [
        { id: 'reporting', name: 'reporting-worker', type: 'worker', layer: 0, status: 'critical', alertCount: 1, metrics: '8.2s query', details: ['Slow queries: 15', 'Hold time: 8s+'] },
        { id: 'db-us', name: 'customer-db-us', type: 'database', layer: 1, status: 'high', alertCount: 2, metrics: '98% pool', details: ['Pool: 98/100', 'p95: 523ms'] },
        { id: 'db-eu', name: 'customer-db-eu', type: 'database', layer: 1, status: 'high', alertCount: 2, metrics: '95% pool', details: ['Pool: 95/100', 'p95: 467ms'] },
        { id: 'user-svc', name: 'user-service', type: 'service', layer: 2, status: 'medium', alertCount: 1, metrics: '15% timeout', details: ['Timeouts: 15%', 'Queue: 45'] },
        { id: 'order-svc', name: 'order-service', type: 'service', layer: 2, status: 'medium', alertCount: 1, metrics: 'stale reads', details: ['Stale reads: 45', 'p95: 890ms'] },
        { id: 'api-gw', name: 'api-gateway', type: 'gateway', layer: 3, status: 'medium', alertCount: 0, metrics: '+4.5s', details: ['Latency: +4.5s', 'Requests queued: 234'] },
      ],
      connections: [
        { from: 'reporting', to: 'db-us', type: 'query', status: 'critical' },
        { from: 'reporting', to: 'db-eu', type: 'query', status: 'critical' },
        { from: 'user-svc', to: 'db-us', type: 'dependency', status: 'impacted' },
        { from: 'user-svc', to: 'db-eu', type: 'dependency', status: 'impacted' },
        { from: 'order-svc', to: 'db-us', type: 'dependency', status: 'impacted' },
        { from: 'order-svc', to: 'db-eu', type: 'dependency', status: 'impacted' },
        { from: 'api-gw', to: 'user-svc', type: 'call', status: 'impacted' },
        { from: 'api-gw', to: 'order-svc', type: 'call', status: 'impacted' },
        { from: 'reporting', to: 'user-svc', type: 'dependency', status: 'normal' },
      ],
    },
    timeline: [
      { time: hoursAgo(1), event: 'Slow Query Detected', description: 'Complex analytics query taking 8+ seconds', source: 'reporting-worker', severity: 'medium' },
      { time: minutesAgo(55), event: 'Latency Increase', description: 'customer-db-us query latency p95 exceeded 500ms', source: 'customer-db-us', severity: 'high' },
      { time: minutesAgo(52), event: 'Latency Spread', description: 'customer-db-eu query latency p95 exceeded 450ms', source: 'customer-db-eu', severity: 'high' },
      { time: minutesAgo(50), event: 'Pool Exhaustion', description: 'Database connection pool reached maximum capacity', source: 'connection-pool', severity: 'critical' },
      { time: minutesAgo(48), event: 'Correlation Created', description: 'System correlated 3 database performance signals', source: 'correlation-engine', severity: 'medium' },
    ],
    relatedCluster: {
      name: 'Database Latency Cascade',
      alerts: 34,
      services: 6,
    },
  },
  'corr-3': {
    ...correlations[2],
    summary: 'Stripe\'s payment API is experiencing severe performance degradation, causing timeout spikes in our payment processing pipeline. This external dependency failure is impacting checkout completion rates.',
    topology: {
      nodes: [
        { id: 'stripe', name: 'Stripe API', type: 'external', layer: 0, status: 'critical', alertCount: 0, metrics: '3.4s ↑', details: ['Latency: 3400ms', 'Baseline: 250ms', 'Status: Degraded'] },
        { id: 'payment-gw', name: 'payment-gateway', type: 'gateway', layer: 1, status: 'critical', alertCount: 2, metrics: '14% timeout', details: ['Timeouts: 14.2%', 'Circuit: OPEN'] },
        { id: 'payment-worker', name: 'payment-worker', type: 'worker', layer: 1, status: 'high', alertCount: 1, metrics: '1.2K queue', details: ['Backlog: 1,247', 'Rate: 45/min'] },
        { id: 'stripe-int', name: 'stripe-integration', type: 'service', layer: 1, status: 'high', alertCount: 1, metrics: '18% fail', details: ['Failures: 18%', 'Retries: 234'] },
        { id: 'checkout-api', name: 'checkout-api', type: 'service', layer: 2, status: 'critical', alertCount: 1, metrics: '76% rate', details: ['Completion: 76%', 'Baseline: 98%'] },
        { id: 'customers', name: 'customer-impact', type: 'service', layer: 3, status: 'high', alertCount: 0, metrics: '+340% tickets', details: ['Support tickets: 67', 'Complaints: High'] },
      ],
      connections: [
        { from: 'payment-gw', to: 'stripe', type: 'call', status: 'critical' },
        { from: 'stripe-int', to: 'stripe', type: 'call', status: 'critical' },
        { from: 'payment-worker', to: 'stripe', type: 'call', status: 'critical' },
        { from: 'checkout-api', to: 'payment-gw', type: 'dependency', status: 'impacted' },
        { from: 'checkout-api', to: 'payment-worker', type: 'dependency', status: 'impacted' },
        { from: 'checkout-api', to: 'stripe-int', type: 'dependency', status: 'impacted' },
        { from: 'customers', to: 'checkout-api', type: 'dependency', status: 'impacted' },
        { from: 'payment-gw', to: 'stripe-int', type: 'dependency', status: 'normal' },
      ],
    },
    timeline: [
      { time: minutesAgo(52), event: 'External API Degradation', description: 'Stripe API latency increased from 180ms to 800ms', source: 'stripe-api', severity: 'medium' },
      { time: minutesAgo(45), event: 'Timeout Spike', description: 'payment-gateway timeout rate exceeded 10% threshold', source: 'payment-gateway', severity: 'critical' },
      { time: minutesAgo(40), event: 'Queue Backlog', description: 'payment-worker queue backlog growing rapidly', source: 'payment-worker', severity: 'high' },
      { time: minutesAgo(35), event: 'Customer Impact', description: 'Customer support receiving increased payment failure reports', source: 'customer-support', severity: 'high' },
      { time: minutesAgo(32), event: 'Correlation Created', description: 'System correlated 4 payment-related signals', source: 'correlation-engine', severity: 'medium' },
    ],
    relatedCluster: {
      name: 'Payment Gateway Timeout Cluster',
      alerts: 89,
      services: 5,
    },
  },
};

// Helper to get correlation detail by ID
export const getCorrelationDetail = (correlationId) => {
  return correlationDetails[correlationId] || null;
};

// Mock Correlation Rules
export const correlationRules = [
  {
    id: 'rule-1',
    name: 'Post-deployment error correlation',
    description: 'Correlates error spikes with recent deployment events within a 30-minute window',
    enabled: true,
    conditions: {
      timeWindow: '30 minutes',
      threshold: 5,
      pattern: 'Deployment event + error rate increase > 50%',
    },
    lastTriggered: minutesAgo(23),
    matchCount: 127,
    accuracy: 94,
    category: 'deployment',
  },
  {
    id: 'rule-2',
    name: 'Database performance correlation',
    description: 'Groups database latency alerts across regions when they occur within 10 minutes',
    enabled: true,
    conditions: {
      timeWindow: '10 minutes',
      threshold: 3,
      pattern: 'DB latency alerts from > 2 regions',
    },
    lastTriggered: minutesAgo(52),
    matchCount: 89,
    accuracy: 87,
    category: 'latency',
  },
  {
    id: 'rule-3',
    name: 'External dependency correlation',
    description: 'Correlates internal service issues with external API degradation signals',
    enabled: true,
    conditions: {
      timeWindow: '15 minutes',
      threshold: 2,
      pattern: 'Internal timeout + external API latency',
    },
    lastTriggered: minutesAgo(45),
    matchCount: 56,
    accuracy: 91,
    category: 'errors',
  },
  {
    id: 'rule-4',
    name: 'Resource exhaustion correlation',
    description: 'Identifies resource capacity issues that lead to service degradation',
    enabled: true,
    conditions: {
      timeWindow: '1 hour',
      threshold: 3,
      pattern: 'Resource usage > 85% + performance alerts',
    },
    lastTriggered: hoursAgo(2),
    matchCount: 34,
    accuracy: 78,
    category: 'infrastructure',
  },
  {
    id: 'rule-5',
    name: 'Infrastructure correlation',
    description: 'Groups infrastructure-level issues affecting multiple services',
    enabled: true,
    conditions: {
      timeWindow: '20 minutes',
      threshold: 4,
      pattern: 'Network/infrastructure alerts + service impacts',
    },
    lastTriggered: hoursAgo(1),
    matchCount: 67,
    accuracy: 83,
    category: 'infrastructure',
  },
  {
    id: 'rule-6',
    name: 'Service dependency correlation',
    description: 'Correlates failures across dependent services based on service mesh topology',
    enabled: true,
    conditions: {
      timeWindow: '5 minutes',
      threshold: 2,
      pattern: 'Failures in dependent service chain',
    },
    lastTriggered: minutesAgo(34),
    matchCount: 145,
    accuracy: 89,
    category: 'errors',
  },
  {
    id: 'rule-7',
    name: 'Cascading failure detection',
    description: 'Detects cascading failures propagating through service dependencies',
    enabled: false,
    conditions: {
      timeWindow: '15 minutes',
      threshold: 5,
      pattern: 'Sequential failures following service graph',
    },
    lastTriggered: hoursAgo(24),
    matchCount: 23,
    accuracy: 76,
    category: 'errors',
  },
];

// Rule version history
export const ruleVersionHistory = {
  'rule-1': [
    {
      version: 3,
      timestamp: minutesAgo(23),
      editor: 'Sarah Chen',
      changes: 'Current version - Adjusted threshold from 3 to 5 events to reduce false positives',
      config: {
        timeWindow: '30 minutes',
        threshold: 5,
        pattern: 'Deployment event + error rate increase > 50%',
      },
      metrics: {
        matchCount: 127,
        accuracy: 94,
        noiseReduction: 67,
      }
    },
    {
      version: 2,
      timestamp: daysAgo(12),
      editor: 'Mike Rodriguez',
      changes: 'Expanded time window from 15 to 30 minutes to catch delayed impacts',
      config: {
        timeWindow: '30 minutes',
        threshold: 3,
        pattern: 'Deployment event + error rate increase > 50%',
      },
      metrics: {
        matchCount: 198,
        accuracy: 89,
        noiseReduction: 58,
      }
    },
    {
      version: 1,
      timestamp: daysAgo(45),
      editor: 'Sarah Chen',
      changes: 'Initial version created from template',
      config: {
        timeWindow: '15 minutes',
        threshold: 3,
        pattern: 'Deployment event + error rate increase > 50%',
      },
      metrics: {
        matchCount: 156,
        accuracy: 91,
        noiseReduction: 54,
      }
    },
  ],
  'rule-2': [
    {
      version: 2,
      timestamp: minutesAgo(52),
      editor: 'Alex Kumar',
      changes: 'Current version - Reduced threshold from 4 to 3 regions for earlier detection',
      config: {
        timeWindow: '10 minutes',
        threshold: 3,
        pattern: 'DB latency alerts from > 2 regions',
      },
      metrics: {
        matchCount: 89,
        accuracy: 87,
        noiseReduction: 72,
      }
    },
    {
      version: 1,
      timestamp: daysAgo(28),
      editor: 'Alex Kumar',
      changes: 'Initial version - Database performance monitoring across regions',
      config: {
        timeWindow: '10 minutes',
        threshold: 4,
        pattern: 'DB latency alerts from > 2 regions',
      },
      metrics: {
        matchCount: 67,
        accuracy: 84,
        noiseReduction: 68,
      }
    },
  ],
};

// Helper function to get rule details with version history
export const getRuleDetail = (ruleId) => {
  const rule = correlationRules.find((r) => r.id === ruleId);
  if (!rule) return null;

  return {
    ...rule,
    versionHistory: ruleVersionHistory[ruleId] || [],
    metrics: {
      matchCount: rule.matchCount,
      accuracy: rule.accuracy,
      noiseReduction: Math.floor(Math.random() * 30) + 50, // 50-80%
      avgResolutionTime: Math.floor(Math.random() * 20) + 10, // 10-30 min
      confidenceScore: Math.floor(Math.random() * 15) + 85, // 85-100%
    }
  };
};

// Helper function to get correlations by cluster
export const getCorrelationsByCluster = (clusterId) => {
  return correlations.filter((corr) => corr.clusterId === clusterId);
};

// Helper function to format relative time
export const formatRelativeTime = (date) => {
  const seconds = Math.floor((new Date() - date) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

// Mock activity data for right panel
export const recentActivity = [
  {
    id: 'activity-1',
    type: 'correlation',
    message: 'New correlation detected: API Error Spike',
    timestamp: minutesAgo(2),
    severity: 'critical',
  },
  {
    id: 'activity-2',
    type: 'cluster',
    message: 'Impact cluster updated: Payment Gateway Timeout',
    timestamp: minutesAgo(8),
    severity: 'high',
  },
  {
    id: 'activity-3',
    type: 'rule',
    message: 'Rule triggered: Post-deployment error correlation',
    timestamp: minutesAgo(15),
    severity: 'info',
  },
  {
    id: 'activity-4',
    type: 'correlation',
    message: 'Correlation resolved: Database Latency Cascade',
    timestamp: minutesAgo(34),
    severity: 'success',
  },
];

export const topAffectedServices = [
  { name: 'payment-api', incidents: 23, status: 'critical' },
  { name: 'checkout-service', incidents: 18, status: 'high' },
  { name: 'customer-db-us', incidents: 15, status: 'high' },
  { name: 'api-gateway-1', incidents: 12, status: 'medium' },
  { name: 'billing-worker', incidents: 9, status: 'medium' },
];

// Detailed cluster data with timeline and signals
export const clusterDetails = {
  'cluster-1': {
    ...impactClusters[0],
    confidence: 94,
    affectedEntities: [
      { name: 'payment-api', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'checkout-service', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'billing-worker', type: 'worker', environment: 'production', region: 'us-east-1' },
      { name: 'order-processor', type: 'service', environment: 'production', region: 'us-east-1' },
    ],
    timeline: [
      { time: minutesAgo(23), type: 'event', source: 'deployment-pipeline', message: 'Deployed v2.3.1 to production', severity: 'info' },
      { time: minutesAgo(21), type: 'alert', source: 'payment-api', message: 'Error rate exceeded threshold (5%)', severity: 'critical' },
      { time: minutesAgo(20), type: 'alert', source: 'checkout-service', message: 'HTTP 500 errors increased by 300%', severity: 'critical' },
      { time: minutesAgo(18), type: 'issue', source: 'error-tracking', message: 'New error: NullPointerException in PaymentProcessor', severity: 'high' },
      { time: minutesAgo(15), type: 'alert', source: 'billing-worker', message: 'Queue processing failures increased', severity: 'high' },
      { time: minutesAgo(12), type: 'alert', source: 'order-processor', message: 'Timeout errors in payment validation', severity: 'high' },
      { time: minutesAgo(8), type: 'event', source: 'monitoring', message: 'Correlation cluster created', severity: 'info' },
      { time: minutesAgo(5), type: 'event', source: 'IRCA', message: 'Root cause analysis initiated', severity: 'info' },
    ],
    signalGroups: {
      deployment: [
        { time: minutesAgo(23), source: 'deployment-pipeline', message: 'Deployed v2.3.1 to production', metadata: { version: 'v2.3.1', deployedBy: 'jenkins-prod', commit: 'a3f4e8c' } },
      ],
      latency: [
        { time: minutesAgo(18), source: 'payment-api', message: 'P95 latency increased from 120ms to 450ms', metadata: { baseline: '120ms', current: '450ms' } },
        { time: minutesAgo(15), source: 'checkout-service', message: 'Response time degradation detected', metadata: { p50: '280ms', p95: '890ms' } },
      ],
      errors: [
        { time: minutesAgo(21), source: 'payment-api', message: 'Error rate exceeded threshold (5%)', metadata: { errorRate: '8.4%', threshold: '5%' } },
        { time: minutesAgo(20), source: 'checkout-service', message: 'HTTP 500 errors increased by 300%', metadata: { count: 342, increase: '+237%' } },
        { time: minutesAgo(18), source: 'error-tracking', message: 'NullPointerException in PaymentProcessor.processPayment()', metadata: { stackTrace: 'Available', occurrences: 127 } },
        { time: minutesAgo(15), source: 'billing-worker', message: 'Queue processing failures increased', metadata: { failureRate: '12%' } },
      ],
      infrastructure: [
        { time: minutesAgo(12), source: 'load-balancer', message: 'Connection pool utilization at 89%', metadata: { utilization: '89%', limit: '1000' } },
      ],
    },
    primaryDimensions: [
      { name: 'deployment', value: 'v2.3.1', confidence: 94 },
      { name: 'service', value: 'payment-api', confidence: 87 },
      { name: 'error-type', value: 'NullPointerException', confidence: 82 },
      { name: 'region', value: 'us-east-1', confidence: 78 },
    ],
    ircaContext: {
      status: 'in-progress',
      probableRootCause: 'Code defect introduced in v2.3.1 deployment',
      confidence: 89,
      relatedTraces: 23,
      analysisUrl: '#',
    },
  },
  'cluster-2': {
    ...impactClusters[1],
    confidence: 87,
    affectedEntities: [
      { name: 'customer-db-us', type: 'database', environment: 'production', region: 'us-east-1' },
      { name: 'customer-db-eu', type: 'database', environment: 'production', region: 'eu-west-1' },
      { name: 'orders-db-us', type: 'database', environment: 'production', region: 'us-east-1' },
      { name: 'orders-db-replica', type: 'database', environment: 'production', region: 'us-west-2' },
      { name: 'user-service', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'order-service', type: 'service', environment: 'production', region: 'us-east-1' },
    ],
    timeline: [
      { time: hoursAgo(1), type: 'alert', source: 'customer-db-us', message: 'Query latency p95 > 500ms', severity: 'high' },
      { time: minutesAgo(55), type: 'alert', source: 'customer-db-eu', message: 'Query latency p95 > 450ms', severity: 'high' },
      { time: minutesAgo(50), type: 'alert', source: 'connection-pool', message: 'Connection pool exhausted', severity: 'critical' },
      { time: minutesAgo(45), type: 'alert', source: 'orders-db-replica', message: 'Replication lag > 30 seconds', severity: 'high' },
      { time: minutesAgo(40), type: 'alert', source: 'user-service', message: 'Database query timeouts increased', severity: 'high' },
      { time: minutesAgo(35), type: 'event', source: 'network-monitor', message: 'High packet loss detected between regions', severity: 'medium' },
      { time: minutesAgo(30), type: 'alert', source: 'order-service', message: 'Stale read detected in order lookups', severity: 'medium' },
      { time: minutesAgo(25), type: 'event', source: 'monitoring', message: 'Correlation cluster created', severity: 'info' },
    ],
    signalGroups: {
      latency: [
        { time: hoursAgo(1), source: 'customer-db-us', message: 'Query latency p95 > 500ms', metadata: { p95: '523ms', threshold: '500ms' } },
        { time: minutesAgo(55), source: 'customer-db-eu', message: 'Query latency p95 > 450ms', metadata: { p95: '467ms', threshold: '450ms' } },
        { time: minutesAgo(40), source: 'user-service', message: 'Database query timeouts increased', metadata: { timeoutRate: '15%' } },
      ],
      infrastructure: [
        { time: minutesAgo(50), source: 'connection-pool', message: 'Connection pool exhausted', metadata: { activeConnections: 1000, limit: 1000 } },
        { time: minutesAgo(45), source: 'orders-db-replica', message: 'Replication lag > 30 seconds', metadata: { lag: '34s', threshold: '30s' } },
        { time: minutesAgo(35), source: 'network-monitor', message: 'High packet loss detected', metadata: { packetLoss: '8%', routes: ['us-east-1 → eu-west-1'] } },
      ],
      errors: [
        { time: minutesAgo(30), source: 'order-service', message: 'Stale read detected in order lookups', metadata: { occurrences: 45 } },
      ],
    },
    primaryDimensions: [
      { name: 'latency', value: 'database-queries', confidence: 91 },
      { name: 'infrastructure', value: 'connection-pool', confidence: 85 },
      { name: 'region', value: 'multi-region', confidence: 79 },
    ],
    ircaContext: {
      status: 'available',
      probableRootCause: 'Network congestion causing database replication lag',
      confidence: 83,
      relatedTraces: 67,
      analysisUrl: '#',
    },
  },
  'cluster-3': {
    ...impactClusters[2],
    confidence: 78,
    affectedEntities: [
      { name: 'app-server-01', type: 'server', environment: 'production', region: 'us-east-1' },
      { name: 'app-server-02', type: 'server', environment: 'production', region: 'us-east-1' },
      { name: 'app-server-03', type: 'server', environment: 'production', region: 'us-west-2' },
      { name: 'log-aggregator', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'metrics-collector', type: 'service', environment: 'production', region: 'us-east-1' },
    ],
    timeline: [
      { time: hoursAgo(72), type: 'event', source: 'cron', message: 'Logrotate job failed - permission denied', severity: 'medium' },
      { time: hoursAgo(48), type: 'alert', source: 'disk-monitor', message: 'Disk usage increasing above normal rate', severity: 'medium' },
      { time: hoursAgo(24), type: 'alert', source: 'app-server-01', message: '/var/log volume at 75% capacity', severity: 'high' },
      { time: hoursAgo(12), type: 'alert', source: 'app-server-02', message: '/var/log volume at 80% capacity', severity: 'high' },
      { time: hoursAgo(6), type: 'alert', source: 'app-server-03', message: 'Log files exceeding expected size', severity: 'high' },
      { time: hoursAgo(2), type: 'alert', source: 'infrastructure', message: 'Multiple servers approaching storage limits', severity: 'critical' },
      { time: minutesAgo(45), type: 'alert', source: 'app-server-01', message: '/var/log volume at 87% capacity', severity: 'critical' },
      { time: minutesAgo(30), type: 'event', source: 'monitoring', message: 'Correlation cluster created', severity: 'info' },
    ],
    signalGroups: {
      infrastructure: [
        { time: hoursAgo(72), source: 'cron', message: 'Logrotate job failed', metadata: { error: 'permission denied', service: 'logrotate' } },
        { time: hoursAgo(48), source: 'disk-monitor', message: 'Disk usage increasing', metadata: { growthRate: '2GB/hour' } },
        { time: hoursAgo(24), source: 'app-server-01', message: '/var/log at 75% capacity', metadata: { usage: '75%', available: '18GB' } },
        { time: hoursAgo(12), source: 'app-server-02', message: '/var/log at 80% capacity', metadata: { usage: '80%', available: '14GB' } },
        { time: hoursAgo(6), source: 'app-server-03', message: 'Log files exceeding size', metadata: { totalSize: '62GB', expected: '15GB' } },
        { time: minutesAgo(45), source: 'app-server-01', message: '/var/log at 87% capacity', metadata: { usage: '87%', available: '9GB' } },
      ],
      errors: [
        { time: hoursAgo(18), source: 'log-aggregator', message: 'Failed to ship logs due to local disk space', metadata: { failedShipments: 45 } },
      ],
      latency: [
        { time: hoursAgo(8), source: 'metrics-collector', message: 'Metrics collection latency increased', metadata: { latency: '+45ms', cause: 'disk I/O' } },
      ],
    },
    primaryDimensions: [
      { name: 'infrastructure', value: 'disk-capacity', confidence: 85 },
      { name: 'component', value: 'log-files', confidence: 82 },
      { name: 'region', value: 'multi-region', confidence: 71 },
    ],
    ircaContext: {
      status: 'available',
      probableRootCause: 'Log rotation failure causing uncontrolled disk growth',
      confidence: 78,
      relatedTraces: 12,
      analysisUrl: '#',
    },
  },
  'cluster-4': {
    ...impactClusters[3],
    confidence: 91,
    affectedEntities: [
      { name: 'payment-gateway', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'payment-worker', type: 'worker', environment: 'production', region: 'us-east-1' },
      { name: 'stripe-integration', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'payment-processor', type: 'service', environment: 'production', region: 'us-east-1' },
      { name: 'checkout-api', type: 'service', environment: 'production', region: 'us-east-1' },
    ],
    timeline: [
      { time: minutesAgo(45), type: 'event', source: 'stripe-api', message: 'Stripe API latency increased (external)', severity: 'high' },
      { time: minutesAgo(43), type: 'alert', source: 'payment-gateway', message: 'Timeout rate > 10%', severity: 'critical' },
      { time: minutesAgo(40), type: 'alert', source: 'payment-worker', message: 'Queue backlog growing', severity: 'high' },
      { time: minutesAgo(38), type: 'alert', source: 'stripe-integration', message: 'External API call failures increased', severity: 'high' },
      { time: minutesAgo(35), type: 'issue', source: 'customer-support', message: 'Increased payment failure tickets', severity: 'high' },
      { time: minutesAgo(30), type: 'alert', source: 'payment-processor', message: 'Circuit breaker opened for Stripe', severity: 'critical' },
      { time: minutesAgo(25), type: 'alert', source: 'checkout-api', message: 'Payment completion rate dropped to 76%', severity: 'critical' },
      { time: minutesAgo(20), type: 'event', source: 'monitoring', message: 'Correlation cluster created', severity: 'info' },
    ],
    signalGroups: {
      'external-dependency': [
        { time: minutesAgo(45), source: 'stripe-api', message: 'Stripe API latency increased', metadata: { latency: '3400ms', baseline: '250ms', status: 'degraded' } },
        { time: minutesAgo(38), source: 'stripe-integration', message: 'External API call failures increased', metadata: { failureRate: '18%' } },
      ],
      errors: [
        { time: minutesAgo(43), source: 'payment-gateway', message: 'Timeout rate > 10%', metadata: { rate: '14.2%', threshold: '10%' } },
        { time: minutesAgo(30), source: 'payment-processor', message: 'Circuit breaker opened for Stripe', metadata: { state: 'open', threshold: '50%' } },
        { time: minutesAgo(25), source: 'checkout-api', message: 'Payment completion rate dropped', metadata: { rate: '76%', baseline: '98%' } },
      ],
      latency: [
        { time: minutesAgo(40), source: 'payment-worker', message: 'Queue backlog growing', metadata: { queueSize: 1247, processingRate: '45/min' } },
      ],
      business: [
        { time: minutesAgo(35), source: 'customer-support', message: 'Increased payment failure tickets', metadata: { tickets: 67, increase: '+340%' } },
      ],
    },
    primaryDimensions: [
      { name: 'external-api', value: 'stripe', confidence: 94 },
      { name: 'error-type', value: 'timeout', confidence: 89 },
      { name: 'service', value: 'payment-gateway', confidence: 85 },
    ],
    ircaContext: {
      status: 'available',
      probableRootCause: 'External Stripe API degradation causing cascading timeouts',
      confidence: 91,
      relatedTraces: 89,
      analysisUrl: '#',
    },
  },
};

// Helper to get cluster detail by ID
export const getClusterDetail = (clusterId) => {
  return clusterDetails[clusterId] || null;
};

// Detailed dimension impact data with associated clusters
export const dimensionDetails = {
  'dimension-latency': {
    ...explanatoryDimensions[0],
    title: 'Latency explains 240 correlated issues',
    associatedClusters: ['cluster-2', 'cluster-4'],
    distribution: {
      byService: [
        { name: 'checkout-service', count: 87, percentage: 36 },
        { name: 'payment-api', count: 64, percentage: 27 },
        { name: 'customer-db', count: 52, percentage: 22 },
        { name: 'orders-db', count: 37, percentage: 15 },
      ],
      byEnvironment: [
        { name: 'production', count: 216, percentage: 90 },
        { name: 'staging', count: 24, percentage: 10 },
      ],
      byRegion: [
        { name: 'us-east-1', count: 132, percentage: 55 },
        { name: 'us-west-2', count: 72, percentage: 30 },
        { name: 'eu-west-1', count: 36, percentage: 15 },
      ],
    },
    trendData: [
      { date: '2026-02-11', count: 145, baseline: 52 },
      { date: '2026-02-12', count: 168, baseline: 48 },
      { date: '2026-02-13', count: 182, baseline: 51 },
      { date: '2026-02-14', count: 195, baseline: 49 },
      { date: '2026-02-15', count: 212, baseline: 50 },
      { date: '2026-02-16', count: 227, baseline: 52 },
      { date: '2026-02-17', count: 240, baseline: 48 },
    ],
    detectionHistory: [
      { time: minutesAgo(12), event: 'Latency dimension dominance detected', severity: 'critical', delta: '+24% WoW' },
      { time: minutesAgo(45), event: 'Checkout service latency spike correlation', severity: 'critical', delta: '+18%' },
      { time: hoursAgo(2), event: 'Coverage increased to 68%', severity: 'high', delta: '+12%' },
      { time: hoursAgo(4), event: 'Database query timeout pattern emerging', severity: 'high', delta: '+10%' },
      { time: hoursAgo(8), event: 'Latency correlation strengthening', severity: 'medium', delta: '+8%' },
      { time: hoursAgo(16), event: 'Multi-service latency correlation detected', severity: 'medium', delta: '+6%' },
      { time: daysAgo(1), event: 'Baseline pattern established', severity: 'info', delta: '0%' },
      { time: daysAgo(2), event: 'Initial latency dimension analysis started', severity: 'info', delta: 'N/A' },
      { time: daysAgo(3), event: 'Pattern threshold configuration updated', severity: 'info', delta: 'N/A' },
      { time: daysAgo(5), event: 'Historical baseline calculation completed', severity: 'info', delta: 'N/A' },
    ],
    correlatedIssues: {
      byService: [
        {
          service: 'checkout-service',
          count: 87,
          severity: 'critical',
          issues: [
            { id: 'issue-1', name: 'High response time on /checkout endpoint', timestamp: minutesAgo(15), severity: 'critical' },
            { id: 'issue-2', name: 'Database query timeout', timestamp: minutesAgo(12), severity: 'high' },
            { id: 'issue-3', name: 'API latency spike detected', timestamp: minutesAgo(10), severity: 'high' },
          ]
        },
        {
          service: 'payment-api',
          count: 64,
          severity: 'high',
          issues: [
            { id: 'issue-4', name: 'Payment processing delays', timestamp: minutesAgo(18), severity: 'high' },
            { id: 'issue-5', name: 'Timeout errors on payment gateway', timestamp: minutesAgo(14), severity: 'critical' },
            { id: 'issue-6', name: 'Slow transaction completion', timestamp: minutesAgo(8), severity: 'medium' },
          ]
        },
        {
          service: 'customer-db',
          count: 52,
          severity: 'high',
          issues: [
            { id: 'issue-7', name: 'Slow SELECT queries', timestamp: minutesAgo(20), severity: 'high' },
            { id: 'issue-8', name: 'Connection pool exhaustion', timestamp: minutesAgo(16), severity: 'critical' },
            { id: 'issue-9', name: 'Index scan performance degradation', timestamp: hoursAgo(1), severity: 'medium' },
          ]
        },
        {
          service: 'orders-db',
          count: 37,
          severity: 'medium',
          issues: [
            { id: 'issue-10', name: 'Write latency increased', timestamp: minutesAgo(25), severity: 'medium' },
            { id: 'issue-11', name: 'Lock wait timeouts', timestamp: minutesAgo(22), severity: 'high' },
            { id: 'issue-12', name: 'Replication lag detected', timestamp: hoursAgo(1), severity: 'medium' },
          ]
        },
      ]
    },
  },
  'dimension-deployment': {
    ...explanatoryDimensions[1],
    title: 'Deployment explains 187 correlated issues',
    associatedClusters: ['cluster-1'],
    distribution: {
      byService: [
        { name: 'api-gateway', count: 68, percentage: 36 },
        { name: 'payment-api', count: 54, percentage: 29 },
        { name: 'auth-service', count: 42, percentage: 22 },
        { name: 'notification-worker', count: 23, percentage: 12 },
      ],
      byEnvironment: [
        { name: 'production', count: 168, percentage: 90 },
        { name: 'staging', count: 19, percentage: 10 },
      ],
      byRegion: [
        { name: 'us-east-1', count: 103, percentage: 55 },
        { name: 'us-west-2', count: 56, percentage: 30 },
        { name: 'eu-west-1', count: 28, percentage: 15 },
      ],
    },
    trendData: [
      { date: '2026-02-11', count: 98, baseline: 42 },
      { date: '2026-02-12', count: 112, baseline: 38 },
      { date: '2026-02-13', count: 127, baseline: 41 },
      { date: '2026-02-14', count: 145, baseline: 39 },
      { date: '2026-02-15', count: 158, baseline: 40 },
      { date: '2026-02-16', count: 173, baseline: 42 },
      { date: '2026-02-17', count: 187, baseline: 38 },
    ],
    detectionHistory: [
      { time: minutesAgo(23), event: 'Deployment signal prominence increased', severity: 'high', delta: '+18% WoW' },
      { time: hoursAgo(1), event: 'API Gateway v2.3.1 deployment correlation spike', severity: 'high', delta: '+16%' },
      { time: hoursAgo(4), event: 'Post-deployment correlations detected', severity: 'high', delta: '+15%' },
      { time: hoursAgo(6), event: 'Configuration drift detected across 3 services', severity: 'medium', delta: '+11%' },
      { time: hoursAgo(12), event: 'Deployment dimension emerging', severity: 'medium', delta: '+8%' },
      { time: hoursAgo(18), event: 'Rollback pattern correlation identified', severity: 'medium', delta: '+5%' },
      { time: daysAgo(1), event: 'Deployment baseline recalculated', severity: 'info', delta: '0%' },
      { time: daysAgo(2), event: 'CI/CD pipeline integration enabled', severity: 'info', delta: 'N/A' },
      { time: daysAgo(4), event: 'Deployment event source configured', severity: 'info', delta: 'N/A' },
      { time: daysAgo(7), event: 'Historical deployment analysis completed', severity: 'info', delta: 'N/A' },
    ],
    correlatedIssues: {
      byService: [
        {
          service: 'api-gateway',
          count: 68,
          severity: 'critical',
          issues: [
            { id: 'issue-13', name: 'Post-deployment 502 errors', timestamp: minutesAgo(23), severity: 'critical' },
            { id: 'issue-14', name: 'Configuration mismatch after v2.3.1', timestamp: minutesAgo(20), severity: 'high' },
            { id: 'issue-15', name: 'Route handler failures', timestamp: minutesAgo(18), severity: 'high' },
          ]
        },
        {
          service: 'payment-api',
          count: 54,
          severity: 'high',
          issues: [
            { id: 'issue-16', name: 'New deployment causing payment failures', timestamp: minutesAgo(22), severity: 'critical' },
            { id: 'issue-17', name: 'API version incompatibility', timestamp: minutesAgo(19), severity: 'high' },
            { id: 'issue-18', name: 'Memory leak in new code', timestamp: minutesAgo(15), severity: 'medium' },
          ]
        },
        {
          service: 'auth-service',
          count: 42,
          severity: 'high',
          issues: [
            { id: 'issue-19', name: 'OAuth flow broken after update', timestamp: minutesAgo(24), severity: 'critical' },
            { id: 'issue-20', name: 'Token validation errors', timestamp: minutesAgo(21), severity: 'high' },
          ]
        },
        {
          service: 'notification-worker',
          count: 23,
          severity: 'medium',
          issues: [
            { id: 'issue-21', name: 'Queue processing errors', timestamp: minutesAgo(25), severity: 'medium' },
            { id: 'issue-22', name: 'Message format incompatibility', timestamp: minutesAgo(20), severity: 'medium' },
          ]
        },
      ]
    },
  },
  'dimension-errors': {
    ...explanatoryDimensions[2],
    title: 'Error Rate explains 156 correlated issues',
    associatedClusters: ['cluster-1', 'cluster-4'],
    distribution: {
      byService: [
        { name: 'payment-gateway', count: 67, percentage: 43 },
        { name: 'checkout-service', count: 52, percentage: 33 },
        { name: 'billing-worker', count: 37, percentage: 24 },
      ],
      byEnvironment: [
        { name: 'production', count: 156, percentage: 100 },
      ],
      byRegion: [
        { name: 'us-east-1', count: 93, percentage: 60 },
        { name: 'us-west-2', count: 47, percentage: 30 },
        { name: 'eu-west-1', count: 16, percentage: 10 },
      ],
    },
    trendData: [
      { date: '2026-02-11', count: 87, baseline: 32 },
      { date: '2026-02-12', count: 98, baseline: 29 },
      { date: '2026-02-13', count: 112, baseline: 31 },
      { date: '2026-02-14', count: 124, baseline: 30 },
      { date: '2026-02-15', count: 135, baseline: 32 },
      { date: '2026-02-16', count: 147, baseline: 28 },
      { date: '2026-02-17', count: 156, baseline: 31 },
    ],
    detectionHistory: [
      { time: minutesAgo(8), event: 'Error rate dimension dominance', severity: 'high', delta: '+32% WoW' },
      { time: minutesAgo(35), event: 'Payment service 5xx error surge detected', severity: 'high', delta: '+28%' },
      { time: hoursAgo(3), event: 'Error correlation clustering detected', severity: 'high', delta: '+20%' },
      { time: hoursAgo(5), event: 'Cascading error pattern across payment flow', severity: 'high', delta: '+17%' },
      { time: hoursAgo(10), event: 'Error pattern strengthening', severity: 'medium', delta: '+12%' },
      { time: hoursAgo(14), event: 'Timeout error correlation identified', severity: 'medium', delta: '+9%' },
      { time: daysAgo(1), event: 'Error rate baseline updated', severity: 'info', delta: '0%' },
      { time: daysAgo(2), event: 'Error categorization rules applied', severity: 'info', delta: 'N/A' },
      { time: daysAgo(3), event: 'Service error thresholds calibrated', severity: 'info', delta: 'N/A' },
      { time: daysAgo(6), event: 'Historical error pattern analysis complete', severity: 'info', delta: 'N/A' },
    ],
  },
  'dimension-infrastructure': {
    ...explanatoryDimensions[3],
    title: 'Resource Saturation explains 98 correlated issues',
    associatedClusters: ['cluster-3'],
    distribution: {
      byService: [
        { name: 'user-session-service', count: 48, percentage: 49 },
        { name: 'cache-cluster', count: 32, percentage: 33 },
        { name: 'worker-pool', count: 18, percentage: 18 },
      ],
      byEnvironment: [
        { name: 'production', count: 78, percentage: 80 },
        { name: 'staging', count: 20, percentage: 20 },
      ],
      byRegion: [
        { name: 'us-east-1', count: 59, percentage: 60 },
        { name: 'us-west-2', count: 29, percentage: 30 },
        { name: 'eu-west-1', count: 10, percentage: 10 },
      ],
    },
    trendData: [
      { date: '2026-02-11', count: 89, baseline: 86 },
      { date: '2026-02-12', count: 91, baseline: 87 },
      { date: '2026-02-13', count: 93, baseline: 88 },
      { date: '2026-02-14', count: 94, baseline: 89 },
      { date: '2026-02-15', count: 96, baseline: 90 },
      { date: '2026-02-16', count: 97, baseline: 91 },
      { date: '2026-02-17', count: 98, baseline: 92 },
    ],
    detectionHistory: [
      { time: hoursAgo(1), event: 'Resource saturation dimension stable', severity: 'medium', delta: '+2% WoW' },
      { time: hoursAgo(3), event: 'CPU throttling detected across worker pool', severity: 'medium', delta: '+4%' },
      { time: hoursAgo(8), event: 'Memory pressure correlation detected', severity: 'medium', delta: '+1%' },
      { time: hoursAgo(12), event: 'Cache cluster capacity threshold reached', severity: 'medium', delta: '+3%' },
      { time: daysAgo(1), event: 'Network latency pattern correlation identified', severity: 'low', delta: '+1%' },
      { time: daysAgo(2), event: 'Infrastructure baseline established', severity: 'info', delta: '0%' },
      { time: daysAgo(3), event: 'Resource monitoring thresholds updated', severity: 'info', delta: 'N/A' },
      { time: daysAgo(5), event: 'Infrastructure metrics aggregation configured', severity: 'info', delta: 'N/A' },
      { time: daysAgo(7), event: 'Capacity planning baseline calculated', severity: 'info', delta: 'N/A' },
      { time: daysAgo(10), event: 'Historical resource utilization analysis complete', severity: 'info', delta: 'N/A' },
    ],
  },
};

// Helper to get dimension detail by ID
export const getDimensionDetail = (dimensionId) => {
  return dimensionDetails[dimensionId] || null;
};

// Keep old function for backward compatibility during migration
export const getPatternDetail = (patternId) => {
  return getDimensionDetail(patternId);
};

// Detailed activity data
export const activityDetails = {
  'activity-1': {
    ...recentActivity[0],
    title: 'New Correlation Detected: API Error Spike',
    description: 'A sudden spike in API errors has been detected and automatically correlated across multiple services in the payment processing pipeline.',
    detectedAt: minutesAgo(2),
    status: 'active',
    correlationType: 'spike',
    relatedCluster: 'cluster-1',
    affectedServices: ['payment-api', 'checkout-service', 'billing-worker', 'order-processor'],
    triggerConditions: [
      { condition: 'Error rate > 5%', matched: true, value: '8.4%' },
      { condition: 'Affected services >= 3', matched: true, value: '4 services' },
      { condition: 'Time window <= 5 minutes', matched: true, value: '3 minutes' },
    ],
    timeline: [
      { time: minutesAgo(3), event: 'First error spike detected in payment-api', severity: 'high' },
      { time: minutesAgo(2.5), event: 'Correlation algorithm triggered', severity: 'info' },
      { time: minutesAgo(2), event: 'Correlation confirmed across 4 services', severity: 'critical' },
      { time: minutesAgo(1.5), event: 'Impact cluster created', severity: 'info' },
      { time: minutesAgo(1), event: 'Alert notification sent', severity: 'info' },
    ],
    correlatedSignals: [
      { source: 'payment-api', message: 'Error rate exceeded 8.4%', count: 127, severity: 'critical' },
      { source: 'checkout-service', message: 'HTTP 500 errors increased by 300%', count: 98, severity: 'critical' },
      { source: 'billing-worker', message: 'Queue processing failures', count: 73, severity: 'high' },
      { source: 'order-processor', message: 'Timeout errors in payment validation', count: 44, severity: 'high' },
    ],
    metrics: {
      totalSignals: 342,
      affectedServices: 4,
      correlationConfidence: 94,
      timeToDetect: '45 seconds',
    },
  },
  'activity-2': {
    ...recentActivity[1],
    title: 'Impact Cluster Updated: Payment Gateway Timeout',
    description: 'The Payment Gateway Timeout cluster has been updated with new correlated signals from external dependency monitoring.',
    detectedAt: minutesAgo(8),
    status: 'active',
    updateType: 'signals-added',
    relatedCluster: 'cluster-4',
    affectedServices: ['payment-gateway', 'stripe-integration', 'checkout-api'],
    changes: [
      { field: 'Signal Count', before: 89, after: 127, change: '+38' },
      { field: 'Affected Services', before: 3, after: 5, change: '+2' },
      { field: 'Severity', before: 'high', after: 'critical', change: 'Escalated' },
      { field: 'Confidence', before: 87, after: 91, change: '+4%' },
    ],
    newSignals: [
      { time: minutesAgo(8), source: 'stripe-api', message: 'External API latency spike detected', severity: 'critical' },
      { time: minutesAgo(7), source: 'payment-processor', message: 'Circuit breaker opened', severity: 'critical' },
      { time: minutesAgo(6), source: 'customer-support', message: 'Increased payment failure tickets', severity: 'high' },
    ],
    timeline: [
      { time: minutesAgo(45), event: 'Initial cluster created', severity: 'high' },
      { time: minutesAgo(30), event: 'First update: +12 signals', severity: 'high' },
      { time: minutesAgo(15), event: 'Severity escalated to critical', severity: 'critical' },
      { time: minutesAgo(8), event: 'Latest update: External dependency signals added', severity: 'critical' },
    ],
    metrics: {
      totalUpdates: 3,
      signalsAdded: 38,
      currentSeverity: 'critical',
      lastUpdated: minutesAgo(8),
    },
  },
  'activity-3': {
    ...recentActivity[2],
    title: 'Rule Triggered: Post-Deployment Error Correlation',
    description: 'Automated correlation rule detected a post-deployment error pattern matching the configured conditions for deployment-related incidents.',
    detectedAt: minutesAgo(15),
    status: 'triggered',
    ruleType: 'deployment-correlation',
    relatedCluster: 'cluster-1',
    affectedServices: ['payment-api', 'checkout-service'],
    ruleDefinition: {
      name: 'Post-Deployment Error Correlation',
      id: 'rule-deploy-001',
      description: 'Correlates errors occurring within 30 minutes of a production deployment',
      enabled: true,
      priority: 'high',
    },
    matchedConditions: [
      { condition: 'Deployment event detected', matched: true, value: 'v2.3.1 deployed' },
      { condition: 'Error rate increase > 200%', matched: true, value: '340% increase' },
      { condition: 'Time since deployment < 30 min', matched: true, value: '23 minutes' },
      { condition: 'Affected services >= 2', matched: true, value: '4 services' },
    ],
    actions: [
      { action: 'Create correlation cluster', status: 'completed', timestamp: minutesAgo(15) },
      { action: 'Send alert to #incidents channel', status: 'completed', timestamp: minutesAgo(15) },
      { action: 'Page on-call engineer', status: 'completed', timestamp: minutesAgo(14) },
      { action: 'Create incident ticket', status: 'completed', timestamp: minutesAgo(14), ticketId: 'INC-2401' },
    ],
    timeline: [
      { time: minutesAgo(23), event: 'Deployment v2.3.1 completed', severity: 'info' },
      { time: minutesAgo(21), event: 'Error rate spike detected', severity: 'critical' },
      { time: minutesAgo(15), event: 'Rule conditions matched', severity: 'high' },
      { time: minutesAgo(15), event: 'Automated actions executed', severity: 'info' },
    ],
    metrics: {
      ruleMatches: 1,
      actionsExecuted: 4,
      timeToTrigger: '6 minutes',
      confidence: 96,
    },
  },
  'activity-4': {
    ...recentActivity[3],
    title: 'Correlation Resolved: Database Latency Cascade',
    description: 'The database latency correlation cluster has been automatically resolved after all signals returned to normal baselines.',
    detectedAt: minutesAgo(34),
    status: 'resolved',
    resolvedAt: minutesAgo(34),
    duration: '2 hours 15 minutes',
    resolutionType: 'auto-resolved',
    relatedCluster: 'cluster-2',
    affectedServices: ['customer-db-us', 'customer-db-eu', 'orders-db-us', 'user-service'],
    resolutionSummary: {
      totalSignals: 156,
      peakSeverity: 'high',
      affectedServices: 6,
      rootCause: 'Network congestion between regions causing database replication lag',
      resolutionAction: 'Network issue resolved by infrastructure team',
    },
    timeline: [
      { time: hoursAgo(3), event: 'Initial correlation detected', severity: 'high' },
      { time: hoursAgo(2.5), event: 'Cluster severity escalated', severity: 'high' },
      { time: hoursAgo(2), event: 'Root cause identified', severity: 'medium' },
      { time: hoursAgo(1), event: 'Network team engaged', severity: 'info' },
      { time: minutesAgo(45), event: 'Network fix applied', severity: 'info' },
      { time: minutesAgo(34), event: 'All signals returned to baseline', severity: 'success' },
      { time: minutesAgo(34), event: 'Correlation auto-resolved', severity: 'success' },
    ],
    impactMetrics: {
      peakAffectedServices: 6,
      totalAlerts: 156,
      mttr: '2h 15m',
      usersImpacted: 'Minimal (EU region only)',
    },
    signals: [
      { source: 'customer-db-us', status: 'resolved', duration: '2h 20m' },
      { source: 'customer-db-eu', status: 'resolved', duration: '2h 15m' },
      { source: 'orders-db-us', status: 'resolved', duration: '2h 10m' },
      { source: 'user-service', status: 'resolved', duration: '1h 55m' },
    ],
  },
};

// Helper to get activity detail by ID
export const getActivityDetail = (activityId) => {
  return activityDetails[activityId] || null;
};

// Emerging Pattern Details (Zone 2 - What's New or Changing)
export const emergingPatternDetails = {
  'emerging-1': {
    ...emergingPatterns[0],
    confidence: 92,
    businessContext: 'A new correlation pattern has emerged linking deployment events specifically to checkout service failures. This represents a new failure mode not previously detected. The pattern strengthened from 5 correlated issues to 42 in just 7 days, suggesting a systemic problem introduced recently—likely through code changes or infrastructure updates affecting the deployment-to-checkout interaction.',
    estimatedImpact: [
      { label: 'Correlated Issues', value: '42' },
      { label: 'Mean Time to Detect', value: '-60%' },
      { label: 'Projected Weekly Growth', value: '+180%' },
      { label: 'Revenue at Risk', value: '$120K/week' },
    ],
    associatedClusters: ['cluster-1', 'cluster-2'],
    emergenceTimeline: [
      { date: daysAgo(7), value: 5 },
      { date: daysAgo(6), value: 8 },
      { date: daysAgo(5), value: 12 },
      { date: daysAgo(4), value: 18 },
      { date: daysAgo(3), value: 24 },
      { date: daysAgo(2), value: 32 },
      { date: daysAgo(1), value: 38 },
      { date: new Date(), value: 42 },
    ],
    detectionEvents: [
      { time: hoursAgo(2), event: 'Pattern emergence threshold exceeded (+740% from baseline)', severity: 'critical' },
      { time: hoursAgo(6), event: 'Correlation strengthening detected (32 → 42 issues)', severity: 'high' },
      { time: hoursAgo(18), event: 'New pattern classification confirmed', severity: 'high' },
      { time: daysAgo(2), event: 'Initial correlation pattern detected (18 issues)', severity: 'medium' },
      { time: daysAgo(5), event: 'Baseline deviation alert triggered', severity: 'info' },
    ],
    recommendedActions: [
      { priority: 'immediate', description: 'Review recent deployment changes to checkout-service and payment-api (last 7 days)' },
      { priority: 'immediate', description: 'Establish correlation rule to auto-detect this pattern going forward' },
      { priority: 'short-term', description: 'Implement pre-deployment integration tests between deployment events and checkout flows' },
      { priority: 'long-term', description: 'Analyze deployment process for gaps in staging environment coverage' },
    ],
  },
  'emerging-2': {
    ...emergingPatterns[1],
    confidence: 87,
    businessContext: 'The latency correlation pattern has expanded its coverage from 40% to 68% of all correlated issues week-over-week. This isn\'t more latency issues—it\'s that latency has become a more dominant explanatory signal. More issue types now share latency as a common factor, suggesting latency may be a leading indicator or root cause rather than a symptom. This could indicate infrastructure degradation or capacity constraints.',
    estimatedImpact: [
      { label: 'Coverage Increase', value: '+28%' },
      { label: 'Issues Now Correlated', value: '240' },
      { label: 'Services Affected', value: '4' },
      { label: 'Potential Capacity Issue', value: 'Yes' },
    ],
    associatedClusters: ['cluster-1', 'cluster-3'],
    emergenceTimeline: [
      { date: daysAgo(7), value: 40 },
      { date: daysAgo(6), value: 43 },
      { date: daysAgo(5), value: 48 },
      { date: daysAgo(4), value: 52 },
      { date: daysAgo(3), value: 57 },
      { date: daysAgo(2), value: 61 },
      { date: daysAgo(1), value: 65 },
      { date: new Date(), value: 68 },
    ],
    detectionEvents: [
      { time: hoursAgo(6), event: 'Coverage reached 68% (+28% WoW)', severity: 'medium' },
      { time: hoursAgo(24), event: 'Latency became dominant pattern (surpassed errors)', severity: 'high' },
      { time: daysAgo(2), event: 'Coverage increase trend confirmed', severity: 'info' },
      { time: daysAgo(4), event: 'Coverage exceeded 50% threshold', severity: 'medium' },
      { time: daysAgo(6), event: 'Coverage increase trend detected', severity: 'info' },
    ],
    recommendedActions: [
      { priority: 'immediate', description: 'Investigate infrastructure capacity metrics (CPU, memory, network) for trends' },
      { priority: 'short-term', description: 'Review database query performance and connection pool sizing' },
      { priority: 'short-term', description: 'Check for recent traffic increases or usage pattern changes' },
      { priority: 'long-term', description: 'Implement predictive capacity planning based on latency pattern trends' },
    ],
  },
  'emerging-3': {
    ...emergingPatterns[2],
    confidence: 89,
    businessContext: 'The dominant correlation signal has shifted from error rates (last week) to latency (this week). This represents a fundamental change in the system\'s failure mode. Previously, issues manifested as hard failures (errors); now they manifest as performance degradation (latency). This often indicates a shift from code defects to capacity or infrastructure problems. The root cause layer has changed.',
    estimatedImpact: [
      { label: 'Signal Shift Type', value: 'Errors → Latency' },
      { label: 'Affected Patterns', value: '3' },
      { label: 'Detection Lag Impact', value: '+25%' },
      { label: 'MTTD Change', value: '+12 min' },
    ],
    associatedClusters: ['cluster-1', 'cluster-2', 'cluster-3'],
    emergenceTimeline: [
      { date: daysAgo(7), value: 25 }, // Latency was only 25% of dominant signals
      { date: daysAgo(6), value: 32 },
      { date: daysAgo(5), value: 38 },
      { date: daysAgo(4), value: 45 },
      { date: daysAgo(3), value: 52 },
      { date: daysAgo(2), value: 60 },
      { date: daysAgo(1), value: 66 },
      { date: new Date(), value: 72 }, // Latency now 72% of dominant signals (vs errors at 28%)
    ],
    detectionEvents: [
      { time: hoursAgo(12), event: 'Dominant signal shift confirmed: Latency now primary (72% vs 28% errors)', severity: 'high' },
      { time: hoursAgo(36), event: 'Latency signals surpassed error signals for first time', severity: 'medium' },
      { time: daysAgo(3), event: 'Latency signal increase trend detected', severity: 'info' },
      { time: daysAgo(5), event: 'Error signal decrease trend detected', severity: 'info' },
      { time: daysAgo(7), event: 'Baseline captured: Errors dominant at 68%', severity: 'info' },
    ],
    recommendedActions: [
      { priority: 'immediate', description: 'Shift monitoring focus from error rate thresholds to latency thresholds' },
      { priority: 'immediate', description: 'Review alerting rules—may need to prioritize latency over error-based alerts' },
      { priority: 'short-term', description: 'Investigate what changed last week that reduced errors but increased latency' },
      { priority: 'long-term', description: 'Update runbooks to treat latency as primary signal for this service group' },
    ],
  },
};

// Helper to get emerging pattern detail by ID
export const getEmergingPatternDetail = (patternId) => {
  return emergingPatternDetails[patternId] || null;
};

// Insights data - context-aware actionable intelligence
export const insights = {
  // Dashboard-level insight - Overall health and trends
  dashboard: {
    severity: 'critical',
    confidence: 92,
    title: 'Deployment-Related Incidents Spiking',
    summary: 'Multiple recent deployments are introducing critical errors affecting payment processing and customer experience. Revenue impact is estimated at $45K/hour.',
    technicalSummary: 'Post-deployment error correlation detected across payment-api v2.3.1, checkout-service v1.8.2',
    rootCause: {
      business: 'Recent production deployments are introducing code defects that weren\'t caught in pre-production testing',
      technical: 'NullPointerException in PaymentProcessor.processPayment() introduced in v2.3.1, missing integration tests',
      evidence: ['4 deployments in last 2 hours', '340% error rate increase', 'Payment completion rate: 76%'],
    },
    impact: {
      business: 'Payment processing is severely degraded, resulting in lost revenue and customer complaints',
      metrics: [
        { label: 'Revenue Impact', value: '$45K/hr', critical: true },
        { label: 'Failed Transactions', value: '3,400', critical: true },
        { label: 'Services Affected', value: '8', critical: false },
      ],
    },
    actions: [
      {
        id: 'rollback-payment-api',
        priority: 'immediate',
        description: 'Rollback payment-api to previous stable version v2.3.0',
        command: 'kubectl rollout undo deployment/payment-api -n production',
        actionable: true,
        buttonText: 'Rollback Now',
        estimatedTime: '2 min',
      },
      {
        id: 'rollback-checkout',
        priority: 'immediate',
        description: 'Rollback checkout-service to v1.8.1',
        command: 'kubectl rollout undo deployment/checkout-service -n production',
        actionable: true,
        buttonText: 'Rollback',
        estimatedTime: '2 min',
      },
      {
        id: 'add-tests',
        priority: 'short-term',
        description: 'Add integration tests for payment validation workflow',
        command: 'Review PR: tests/integration/payment-validation.spec.js',
        actionable: false,
        estimatedTime: '1 day',
      },
      {
        id: 'deployment-gate',
        priority: 'long-term',
        description: 'Implement deployment gating based on error rate thresholds',
        actionable: false,
        estimatedTime: '1 week',
      },
    ],
    additionalContext: 'Similar patterns detected in the last 30 days. Consider implementing automated rollback triggers.',
  },

  // Pattern-specific insights
  'pattern-1': {
    severity: 'critical',
    confidence: 94,
    title: 'Deployment Errors Cascading Across Services',
    summary: 'This spike pattern indicates a recent deployment introduced breaking changes that are propagating through dependent services.',
    technicalSummary: 'Deployment v2.3.1 → NullPointerException → cascading failures across 4 services',
    rootCause: {
      business: 'A code change in the payment service is causing failures in all downstream services that depend on it',
      technical: 'payment-api v2.3.1 introduced null check failure in PaymentProcessor.processPayment() line 247',
      evidence: ['Spike started 2 min after deployment', '4 services affected in sequence', 'Error signature matches across services'],
    },
    impact: {
      business: 'Complete payment processing outage affecting all transaction types',
      metrics: [
        { label: 'Spike Magnitude', value: '+237%', critical: true },
        { label: 'Time Since Start', value: '23 min', critical: true },
        { label: 'Issue Count', value: '342', critical: false },
      ],
    },
    actions: [
      {
        id: 'rollback-deployment',
        priority: 'immediate',
        description: 'Rollback to previous stable deployment v2.3.0',
        command: 'kubectl rollout undo deployment/payment-api -n production',
        actionable: true,
        buttonText: 'Rollback Now',
        estimatedTime: '2 min',
      },
      {
        id: 'hotfix',
        priority: 'short-term',
        description: 'Apply hotfix for null pointer check in PaymentProcessor',
        command: 'git cherry-pick hotfix/null-check-payment-processor',
        actionable: false,
        estimatedTime: '30 min',
      },
    ],
    additionalContext: 'This pattern matches 3 previous deployment-related incidents. Consider adding canary deployment for payment-api.',
  },

  'pattern-2': {
    severity: 'high',
    confidence: 87,
    title: 'Cross-Region Database Performance Degradation',
    summary: 'Database query latency is increasing across multiple regions, indicating potential network or replication issues that will worsen if not addressed.',
    technicalSummary: 'Multi-region DB replication lag causing read latency spikes: us-east-1 ↔ eu-west-1',
    rootCause: {
      business: 'Network connectivity between data centers is degraded, causing database synchronization delays',
      technical: 'Replication lag between us-east-1 and eu-west-1 exceeds 30s threshold, packet loss at 8%',
      evidence: ['Cross-region latency +89%', 'Replication lag: 34 seconds', 'Packet loss: 8%'],
    },
    impact: {
      business: 'European customers experiencing slow page loads and stale data, risking customer churn',
      metrics: [
        { label: 'EU User Impact', value: '12K users', critical: true },
        { label: 'Query Latency', value: '+156ms', critical: true },
        { label: 'Replication Lag', value: '34s', critical: true },
      ],
    },
    actions: [
      {
        id: 'engage-network',
        priority: 'immediate',
        description: 'Engage network team to investigate cross-region connectivity',
        actionable: true,
        buttonText: 'Page Network Team',
        estimatedTime: '5 min',
      },
      {
        id: 'failover-eu',
        priority: 'short-term',
        description: 'Consider failing over EU traffic to local read replicas',
        command: 'kubectl apply -f configs/db-failover-eu.yaml',
        actionable: true,
        buttonText: 'Failover EU',
        estimatedTime: '5 min',
      },
    ],
    additionalContext: 'Network monitoring shows increased latency on AWS inter-region link. ISP may have routing issues.',
  },

  // Cluster-specific insights
  'cluster-1': {
    severity: 'critical',
    confidence: 94,
    title: 'Code Defect Causing Payment System Outage',
    summary: 'A recently deployed code change introduced a critical bug that\'s preventing all payment transactions from completing successfully.',
    technicalSummary: 'NullPointerException in PaymentProcessor.processPayment() line 247, v2.3.1',
    rootCause: {
      business: 'The latest deployment to production included untested code that crashes when processing payments',
      technical: 'Missing null check for paymentMethod.getToken() in PaymentProcessor.processPayment(), causing NPE',
      evidence: ['Deployment timestamp: 23 min ago', 'Error signature: NPE line 247', 'Occurs in 100% of payment attempts'],
    },
    impact: {
      business: 'Zero successful payment transactions, complete revenue stoppage, customer support tickets spiking',
      metrics: [
        { label: 'Failed Transactions', value: '3,400', critical: true },
        { label: 'Revenue Loss', value: '$45K/hr', critical: true },
        { label: 'Success Rate', value: '0%', critical: true },
      ],
    },
    actions: [
      {
        id: 'emergency-rollback',
        priority: 'immediate',
        description: 'Emergency rollback to last stable version (v2.3.0)',
        command: 'kubectl rollout undo deployment/payment-api -n production',
        actionable: true,
        buttonText: 'Emergency Rollback',
        estimatedTime: '2 min',
      },
      {
        id: 'verify-rollback',
        priority: 'immediate',
        description: 'Verify payment processing resumes after rollback',
        command: 'curl https://api.example.com/health/payment',
        actionable: false,
        estimatedTime: '5 min',
      },
      {
        id: 'create-hotfix',
        priority: 'short-term',
        description: 'Create and test hotfix branch with null check',
        command: 'git checkout -b hotfix/payment-null-check',
        actionable: false,
        estimatedTime: '1 hour',
      },
      {
        id: 'add-integration-test',
        priority: 'long-term',
        description: 'Add integration test for payment flows to prevent recurrence',
        actionable: false,
        estimatedTime: '1 day',
      },
    ],
    additionalContext: 'Root cause analysis shows this code path wasn\'t covered by unit tests. Pre-deployment testing should include integration tests.',
  },

  'cluster-2': {
    severity: 'high',
    confidence: 87,
    title: 'Network Issues Degrading Database Performance',
    summary: 'Network connectivity problems between data centers are causing database queries to slow down significantly.',
    technicalSummary: 'Inter-region network latency causing DB replication lag: 34s lag, 8% packet loss',
    rootCause: {
      business: 'The network connection between US and European data centers has degraded, causing data sync delays',
      technical: 'AWS inter-region link us-east-1 ↔ eu-west-1 showing 8% packet loss, causing DB replication lag',
      evidence: ['Packet loss: 8%', 'Replication lag: 34s', 'Connection pool saturation'],
    },
    impact: {
      business: 'European customers seeing outdated data and slow response times, potential for data inconsistency issues',
      metrics: [
        { label: 'Affected Users', value: '~12K', critical: true },
        { label: 'Query Latency', value: '+523ms', critical: true },
        { label: 'Replication Lag', value: '34s', critical: true },
      ],
    },
    actions: [
      {
        id: 'network-investigation',
        priority: 'immediate',
        description: 'Open ticket with AWS support for inter-region link investigation',
        actionable: true,
        buttonText: 'Open AWS Ticket',
        estimatedTime: '5 min',
      },
      {
        id: 'increase-connection-pool',
        priority: 'immediate',
        description: 'Increase database connection pool size to handle retries',
        command: 'kubectl set env deployment/db-proxy MAX_CONNECTIONS=2000',
        actionable: true,
        buttonText: 'Increase Pool',
        estimatedTime: '2 min',
      },
      {
        id: 'local-read-replicas',
        priority: 'short-term',
        description: 'Route EU reads to local replicas to reduce cross-region traffic',
        command: 'kubectl apply -f configs/eu-local-reads.yaml',
        actionable: false,
        estimatedTime: '15 min',
      },
    ],
    additionalContext: 'Consider implementing a multi-region database architecture to reduce cross-region dependencies.',
  },

  'cluster-4': {
    severity: 'critical',
    confidence: 91,
    title: 'Third-Party Payment Gateway Outage',
    summary: 'Stripe\'s API is experiencing degraded performance, causing all payment transactions to timeout and fail.',
    technicalSummary: 'Stripe API latency: 3400ms (baseline: 250ms), timeout rate: 14.2%, circuit breaker: open',
    rootCause: {
      business: 'Our payment provider (Stripe) is having technical issues on their end, which is blocking all customer payments',
      technical: 'Stripe API response time increased from 250ms to 3400ms, causing timeouts and circuit breaker activation',
      evidence: ['Stripe status page: degraded', 'API latency: 1360% increase', 'Timeout rate: 14.2%'],
    },
    impact: {
      business: 'Customers unable to complete purchases, checkout abandonment rate spiking, revenue impact ongoing',
      metrics: [
        { label: 'Payment Success', value: '76%', critical: true },
        { label: 'Timeout Rate', value: '14.2%', critical: true },
        { label: 'Queue Backlog', value: '1,247', critical: true },
      ],
    },
    actions: [
      {
        id: 'increase-timeout',
        priority: 'immediate',
        description: 'Increase API timeout threshold to accommodate Stripe latency',
        command: 'kubectl set env deployment/payment-gateway STRIPE_TIMEOUT=10s',
        actionable: true,
        buttonText: 'Increase Timeout',
        estimatedTime: '1 min',
      },
      {
        id: 'enable-retry',
        priority: 'immediate',
        description: 'Enable exponential backoff retry for failed Stripe calls',
        command: 'kubectl set env deployment/payment-gateway STRIPE_RETRY=true',
        actionable: true,
        buttonText: 'Enable Retries',
        estimatedTime: '1 min',
      },
      {
        id: 'customer-comms',
        priority: 'short-term',
        description: 'Post customer notification about payment processing delays',
        actionable: true,
        buttonText: 'Notify Customers',
        estimatedTime: '10 min',
      },
      {
        id: 'backup-provider',
        priority: 'long-term',
        description: 'Implement backup payment provider (e.g., PayPal) for failover',
        actionable: false,
        estimatedTime: '2 weeks',
      },
    ],
    additionalContext: 'Check Stripe status page: https://status.stripe.com - This is a known issue on their end.',
  },

  // Activity-specific insights - lighter, more informational
  'activity-1': {
    severity: 'critical',
    confidence: 94,
    title: 'New Correlation Requires Immediate Investigation',
    summary: 'A new error spike pattern has been automatically detected and grouped. This correlation is actively impacting payment processing.',
    technicalSummary: 'Auto-correlation detected 342 signals across 4 services within 3-minute window',
    rootCause: {
      business: 'The correlation algorithm detected a sudden spike in related errors across multiple payment services',
      technical: 'Pattern matching identified common error signatures and temporal proximity across services',
      evidence: ['4 services correlated', '342 total signals', 'Detection time: 45 seconds'],
    },
    impact: {
      business: 'Payment processing is degraded, customer transactions are failing at elevated rates',
      metrics: [
        { label: 'Services', value: '4', critical: true },
        { label: 'Signals', value: '342', critical: true },
        { label: 'Confidence', value: '94%', critical: false },
      ],
    },
    actions: [
      {
        id: 'view-cluster',
        priority: 'immediate',
        description: 'View the full impact cluster to understand scope and take action',
        actionable: false,
      },
      {
        id: 'investigate',
        priority: 'immediate',
        description: 'Investigate the root cause - likely related to recent deployment',
        actionable: false,
      },
    ],
    additionalContext: 'New correlations indicate emerging issues. Quick action can prevent escalation.',
  },

  'activity-2': {
    severity: 'high',
    confidence: 91,
    title: 'Cluster Escalation - New Signals Added',
    summary: 'The Payment Gateway cluster severity has escalated from high to critical as external dependency issues were detected.',
    technicalSummary: 'Cluster updated: +38 signals, severity: high → critical, confidence: 87% → 91%',
    rootCause: {
      business: 'Additional monitoring data revealed that the issue extends to external payment provider',
      technical: 'Stripe API monitoring signals added to cluster, circuit breaker status changed',
      evidence: ['38 new signals added', 'Severity escalated', 'External dependency confirmed'],
    },
    impact: {
      business: 'The scope of the payment issue is broader than initially detected',
      metrics: [
        { label: 'Signal Change', value: '+38', critical: true },
        { label: 'Severity', value: 'Critical', critical: true },
        { label: 'Confidence', value: '91%', critical: false },
      ],
    },
    actions: [
      {
        id: 'view-updated-cluster',
        priority: 'immediate',
        description: 'Review updated cluster for new signals and revised recommendations',
        actionable: false,
      },
      {
        id: 'check-external',
        priority: 'short-term',
        description: 'Check external service status pages (Stripe) for ongoing incidents',
        actionable: false,
      },
    ],
    additionalContext: 'Cluster updates often reveal the full scope of issues. Re-evaluate your response plan.',
  },
};

// Helper to get insight by key
export const getInsight = (key) => {
  return insights[key] || null;
};

// IRCA (Intelligent Root Cause Analysis) Full Analysis Data
export const ircaAnalysis = {
  'cluster-1': {
    confidence: 87,
    summary: {
      title: 'Code Defect in Payment Processor',
      business: 'A recently deployed code change (v2.3.1) introduced a critical null pointer exception in the payment processing logic, causing complete failure of all payment transactions across the platform.',
      technical: 'NullPointerException in PaymentProcessor.processPayment() at line 247. The deployment introduced a regression where the payment validation step fails to handle null customer payment methods, causing immediate service failure.',
    },
    investigationFlow: {
      alertSource: 'Payment Service Monitor',
      investigationTypes: ['Executing Runbook', 'Pulling Context', 'Replaying Memories'],
      hypotheses: [
        {
          id: 'h1',
          hypothesis: 'Recent Deployment Introduced Bug',
          status: 'validated',
          confidence: 94,
          subInvestigations: [
            { id: 'h1-1', investigation: 'Deployment timeline analysis', status: 'validated' },
            { id: 'h1-2', investigation: 'Code diff review (v2.3.0 → v2.3.1)', status: 'validated' },
            { id: 'h1-3', investigation: 'Error signature correlation', status: 'validated' },
          ],
        },
        {
          id: 'h2',
          hypothesis: 'Database Connection Pool Exhausted',
          status: 'invalidated',
          confidence: 12,
          subInvestigations: [
            { id: 'h2-1', investigation: 'Connection pool metrics', status: 'invalidated' },
            { id: 'h2-2', investigation: 'Database query latency', status: 'invalidated' },
          ],
        },
        {
          id: 'h3',
          hypothesis: 'External API Timeout (Stripe)',
          status: 'inconclusive',
          confidence: 34,
          subInvestigations: [
            { id: 'h3-1', investigation: 'Stripe API latency check', status: 'inconclusive' },
            { id: 'h3-2', investigation: 'Circuit breaker status', status: 'validated' },
            { id: 'h3-3', investigation: 'Retry pattern analysis', status: 'invalidated' },
          ],
        },
        {
          id: 'h4',
          hypothesis: 'Memory Leak in Payment Service',
          status: 'invalidated',
          confidence: 8,
          subInvestigations: [
            { id: 'h4-1', investigation: 'Heap memory analysis', status: 'invalidated' },
            { id: 'h4-2', investigation: 'GC activity patterns', status: 'invalidated' },
          ],
        },
      ],
    },
    causalChain: [
      {
        event: 'Deployment Initiated',
        description: 'Version v2.3.1 deployed to production environment',
        source: 'deployment-service',
        time: minutesAgo(28),
        severity: 'info',
      },
      {
        event: 'Code Change Activated',
        description: 'New payment validation logic activated in payment-api',
        source: 'payment-api',
        time: minutesAgo(25),
        severity: 'medium',
      },
      {
        event: 'Null Pointer Exception',
        description: 'Exception thrown when processing payment with null payment method',
        source: 'payment-api',
        time: minutesAgo(23),
        severity: 'high',
      },
      {
        event: 'Service Cascade Failure',
        description: 'Checkout and billing services began failing due to payment-api errors',
        source: 'checkout-service, billing-worker',
        time: minutesAgo(20),
        severity: 'critical',
      },
      {
        event: 'Complete Payment Outage',
        description: 'All payment transactions failing, revenue impact detected',
        source: 'monitoring-system',
        time: minutesAgo(18),
        severity: 'critical',
      },
    ],
    traces: [
      {
        traceId: '7a9f2c3d-e1b4-4567-89ab-cdef01234567',
        operation: 'POST /api/v1/payments/process',
        timestamp: minutesAgo(23),
        duration: '1.2s',
        spanCount: 47,
        service: 'payment-api',
        isKeyTrace: true,
      },
      {
        traceId: '8b1e3f4g-h2c5-5678-90bc-def123456789',
        operation: 'POST /api/v1/checkout/complete',
        timestamp: minutesAgo(22),
        duration: '850ms',
        spanCount: 32,
        service: 'checkout-service',
        isKeyTrace: true,
      },
      {
        traceId: '9c2f4g5h-i3d6-6789-01cd-ef2345678901',
        operation: 'PUT /api/v1/payments/validate',
        timestamp: minutesAgo(21),
        duration: '2.1s',
        spanCount: 28,
        service: 'payment-api',
        isKeyTrace: false,
      },
      {
        traceId: 'ad3g5h6i-j4e7-7890-12de-f34567890123',
        operation: 'POST /api/v1/billing/invoice',
        timestamp: minutesAgo(20),
        duration: '1.5s',
        spanCount: 41,
        service: 'billing-worker',
        isKeyTrace: true,
      },
      {
        traceId: 'be4h6i7j-k5f8-8901-23ef-456789012345',
        operation: 'GET /api/v1/payments/status',
        timestamp: minutesAgo(19),
        duration: '450ms',
        spanCount: 15,
        service: 'payment-api',
        isKeyTrace: false,
      },
      {
        traceId: 'cf5i7j8k-l6g9-9012-34fg-567890123456',
        operation: 'POST /api/v1/payments/refund',
        timestamp: minutesAgo(18),
        duration: '980ms',
        spanCount: 22,
        service: 'payment-api',
        isKeyTrace: false,
      },
    ],
    evidence: [
      {
        factor: 'Error Pattern Matching',
        contribution: 35,
        description: 'Identical stack traces across all 3,400 failed payment transactions point to single code defect at PaymentProcessor.java:247',
      },
      {
        factor: 'Temporal Correlation',
        contribution: 28,
        description: 'Error onset correlates precisely (within 2 minutes) with deployment completion timestamp',
      },
      {
        factor: 'Service Dependency Analysis',
        contribution: 15,
        description: 'Downstream failures in checkout and billing services match expected cascade pattern from payment-api failure',
      },
      {
        factor: 'Code Change Analysis',
        contribution: 9,
        description: 'Git diff shows 23 line change in payment validation logic introduced in v2.3.1 commit 4a7c9e2',
      },
    ],
    actions: [
      {
        priority: 'immediate',
        description: 'Emergency rollback to version v2.3.0 (last known good version)',
        estimatedTime: '5 min',
        command: 'kubectl rollout undo deployment/payment-api -n production',
        actionable: true,
      },
      {
        priority: 'short-term',
        description: 'Apply hotfix patch that adds null-safety check to payment method validation',
        estimatedTime: '30 min',
        command: 'git cherry-pick hotfix/payment-null-check && deploy --fast-track',
        actionable: true,
      },
      {
        priority: 'long-term',
        description: 'Implement comprehensive pre-deployment testing for payment critical path including null scenario coverage',
        estimatedTime: '2-3 days',
        actionable: false,
      },
    ],
    additionalContext: 'This analysis was generated using distributed tracing data from 42 correlated traces, error logs from 4 affected services, and deployment metadata. Confidence score reflects the strength of temporal, spatial, and logical correlations between the deployment event and observed failures.',
  },
  'cluster-2': {
    confidence: 82,
    summary: {
      title: 'Database Connection Pool Exhaustion',
      business: 'Database connection pool reached maximum capacity due to slow queries, causing cascading latency across all database-dependent services. Customer-facing features experiencing 3-5 second delays.',
      technical: 'PostgreSQL connection pool maxed at 100 connections. Slow queries (>5s) from reporting-worker not releasing connections properly, starving other services.',
    },
    investigationFlow: {
      alertSource: 'Database Performance Monitor',
      investigationTypes: ['Executing Runbook', 'Pulling Context', 'Replaying Memories'],
      hypotheses: [
        {
          id: 'h1',
          hypothesis: 'Slow Query Holding Connections',
          status: 'validated',
          confidence: 89,
          subInvestigations: [
            { id: 'h1-1', investigation: 'Query execution time analysis', status: 'validated' },
            { id: 'h1-2', investigation: 'Connection hold duration', status: 'validated' },
            { id: 'h1-3', investigation: 'Lock contention check', status: 'validated' },
          ],
        },
        {
          id: 'h2',
          hypothesis: 'Network Latency Between Regions',
          status: 'inconclusive',
          confidence: 45,
          subInvestigations: [
            { id: 'h2-1', investigation: 'Inter-region packet loss', status: 'validated' },
            { id: 'h2-2', investigation: 'Replication lag metrics', status: 'inconclusive' },
          ],
        },
        {
          id: 'h3',
          hypothesis: 'Database Hardware Degradation',
          status: 'invalidated',
          confidence: 15,
          subInvestigations: [
            { id: 'h3-1', investigation: 'Disk I/O performance', status: 'invalidated' },
            { id: 'h3-2', investigation: 'CPU utilization', status: 'invalidated' },
            { id: 'h3-3', investigation: 'Memory pressure', status: 'invalidated' },
          ],
        },
      ],
    },
    causalChain: [
      {
        event: 'Slow Query Detected',
        description: 'Complex analytics query taking 8+ seconds to complete',
        source: 'reporting-worker',
        time: hoursAgo(1),
        severity: 'medium',
      },
      {
        event: 'Connection Pool Saturation',
        description: 'Database connection pool reached 95% capacity',
        source: 'customer-db',
        time: minutesAgo(45),
        severity: 'high',
      },
      {
        event: 'Service Latency Spike',
        description: 'API services waiting for database connections',
        source: 'api-gateway',
        time: minutesAgo(40),
        severity: 'high',
      },
      {
        event: 'Customer Impact',
        description: 'User-facing pages showing significant load delays',
        source: 'frontend-monitoring',
        time: minutesAgo(35),
        severity: 'critical',
      },
    ],
    traces: [
      {
        traceId: 'f1a2b3c4-d5e6-7f8g-9h0i-1j2k3l4m5n6o',
        operation: 'SELECT * FROM orders JOIN customers...',
        timestamp: hoursAgo(1),
        duration: '8.2s',
        spanCount: 12,
        service: 'reporting-worker',
        isKeyTrace: true,
      },
      {
        traceId: 'g2b3c4d5-e6f7-8g9h-0i1j-2k3l4m5n6o7p',
        operation: 'GET /api/v1/dashboard',
        timestamp: minutesAgo(42),
        duration: '4.5s',
        spanCount: 34,
        service: 'api-gateway',
        isKeyTrace: true,
      },
      {
        traceId: 'h3c4d5e6-f7g8-9h0i-1j2k-3l4m5n6o7p8q',
        operation: 'GET /api/v1/orders/recent',
        timestamp: minutesAgo(38),
        duration: '5.1s',
        spanCount: 28,
        service: 'orders-api',
        isKeyTrace: false,
      },
    ],
    evidence: [
      {
        factor: 'Connection Pool Metrics',
        contribution: 40,
        description: 'Database metrics show sustained 98-100% connection pool utilization for past 45 minutes',
      },
      {
        factor: 'Query Performance Analysis',
        contribution: 30,
        description: 'Slow query log identifies reporting queries holding connections 5-8x longer than normal',
      },
      {
        factor: 'Service Latency Correlation',
        contribution: 20,
        description: 'Latency spikes across 7 services correlate with database connection wait times',
      },
      {
        factor: 'Thread Dump Analysis',
        contribution: 12,
        description: 'Thread dumps show multiple services blocked waiting for database connections',
      },
    ],
    actions: [
      {
        priority: 'immediate',
        description: 'Kill long-running reporting queries and scale up connection pool temporarily',
        estimatedTime: '2 min',
        command: 'pg_terminate_backend() && kubectl scale --replicas=150 statefulset/customer-db-pool',
        actionable: true,
      },
      {
        priority: 'short-term',
        description: 'Optimize slow reporting queries and implement query timeout limits',
        estimatedTime: '1 hour',
        actionable: false,
      },
      {
        priority: 'long-term',
        description: 'Implement separate read replica for reporting workloads to isolate from transactional queries',
        estimatedTime: '1 week',
        actionable: false,
      },
    ],
    additionalContext: 'Analysis based on database performance metrics, connection pool telemetry, and distributed trace data showing connection acquisition delays.',
  },
  'cluster-3': {
    confidence: 78,
    summary: {
      title: 'Storage Capacity Nearing Critical Threshold',
      business: 'Application storage volumes are approaching maximum capacity across multiple services, risking service disruption if file systems fill completely. Log accumulation is the primary driver.',
      technical: 'Disk usage at 87% on /var/log volume. Log rotation policies not executing properly, causing unbounded growth of application logs at ~2GB/hour.',
    },
    investigationFlow: {
      alertSource: 'Infrastructure Monitoring',
      investigationTypes: ['Executing Runbook', 'Pulling Context', 'Replaying Memories'],
      hypotheses: [
        {
          id: 'h1',
          hypothesis: 'Log Rotation Failure',
          status: 'validated',
          confidence: 82,
          subInvestigations: [
            { id: 'h1-1', investigation: 'Logrotate cron job status', status: 'validated' },
            { id: 'h1-2', investigation: 'Log file size growth analysis', status: 'validated' },
            { id: 'h1-3', investigation: 'Disk usage trend correlation', status: 'validated' },
          ],
        },
        {
          id: 'h2',
          hypothesis: 'Database Backup Accumulation',
          status: 'inconclusive',
          confidence: 38,
          subInvestigations: [
            { id: 'h2-1', investigation: 'Backup retention policy check', status: 'validated' },
            { id: 'h2-2', investigation: 'Backup storage consumption', status: 'inconclusive' },
          ],
        },
        {
          id: 'h3',
          hypothesis: 'Application Cache Growth',
          status: 'invalidated',
          confidence: 18,
          subInvestigations: [
            { id: 'h3-1', investigation: 'Cache directory size', status: 'invalidated' },
            { id: 'h3-2', investigation: 'Cache eviction policies', status: 'invalidated' },
          ],
        },
      ],
    },
    causalChain: [
      {
        event: 'Logrotate Script Failed',
        description: 'Scheduled log rotation job failed due to permission error',
        source: 'log-management',
        time: hoursAgo(72),
        severity: 'medium',
      },
      {
        event: 'Log Files Growing Unchecked',
        description: 'Application logs accumulating without rotation or cleanup',
        source: 'storage-monitor',
        time: hoursAgo(48),
        severity: 'medium',
      },
      {
        event: 'Disk Usage Warning Threshold',
        description: 'Storage volume crossed 80% capacity threshold',
        source: 'infrastructure-alerts',
        time: hoursAgo(12),
        severity: 'high',
      },
      {
        event: 'Critical Capacity Alert',
        description: 'Disk usage reached 87%, approaching critical threshold',
        source: 'infrastructure-alerts',
        time: minutesAgo(15),
        severity: 'critical',
      },
    ],
    traces: [
      {
        traceId: 'i4d5e6f7-g8h9-0i1j-2k3l-4m5n6o7p8q9r',
        operation: 'logrotate execution attempt',
        timestamp: hoursAgo(72),
        duration: '120ms',
        spanCount: 5,
        service: 'log-management',
        isKeyTrace: true,
      },
      {
        traceId: 'j5e6f7g8-h9i0-1j2k-3l4m-5n6o7p8q9r0s',
        operation: 'disk space monitoring check',
        timestamp: hoursAgo(12),
        duration: '85ms',
        spanCount: 3,
        service: 'infrastructure-monitor',
        isKeyTrace: false,
      },
      {
        traceId: 'k6f7g8h9-i0j1-2k3l-4m5n-6o7p8q9r0s1t',
        operation: 'storage capacity alert trigger',
        timestamp: minutesAgo(15),
        duration: '45ms',
        spanCount: 2,
        service: 'alerting-service',
        isKeyTrace: true,
      },
    ],
    evidence: [
      {
        factor: 'Log File Size Analysis',
        contribution: 45,
        description: 'Application log files in /var/log grew from 15GB to 87GB over 72 hours without rotation',
      },
      {
        factor: 'Cron Job Failure Logs',
        contribution: 25,
        description: 'System logs show repeated logrotate failures with permission denied errors',
      },
      {
        factor: 'Disk Growth Rate',
        contribution: 18,
        description: 'Linear growth pattern at ~2GB/hour matches expected log accumulation rate',
      },
      {
        factor: 'Inode Utilization',
        contribution: 12,
        description: 'Inode usage at 34% indicates large files rather than many small files',
      },
    ],
    actions: [
      {
        priority: 'immediate',
        description: 'Manually compress and archive old log files to free up space',
        estimatedTime: '10 min',
        command: 'find /var/log -name "*.log" -mtime +7 -exec gzip {} \\;',
        actionable: true,
      },
      {
        priority: 'immediate',
        description: 'Fix logrotate permissions and execute rotation immediately',
        estimatedTime: '5 min',
        command: 'chmod +x /etc/cron.daily/logrotate && /usr/sbin/logrotate -f /etc/logrotate.conf',
        actionable: true,
      },
      {
        priority: 'short-term',
        description: 'Implement automated log shipping to centralized logging system',
        estimatedTime: '2 hours',
        actionable: false,
      },
    ],
    additionalContext: 'Storage capacity incidents can escalate quickly. Consider implementing proactive log shipping to prevent local disk accumulation.',
  },
  'cluster-4': {
    confidence: 91,
    summary: {
      title: 'Third-Party Payment Gateway Performance Degradation',
      business: 'Stripe\'s payment processing API is experiencing severe performance issues, causing transaction timeouts and failures. This is impacting checkout completion rates and revenue.',
      technical: 'Stripe API response times degraded from 180ms baseline to 3200ms average. Circuit breaker triggered after 14% timeout rate exceeded threshold.',
    },
    investigationFlow: {
      alertSource: 'Payment Gateway Monitor',
      investigationTypes: ['Executing Runbook', 'Pulling Context', 'Replaying Memories'],
      hypotheses: [
        {
          id: 'h1',
          hypothesis: 'Stripe Service Degradation',
          status: 'validated',
          confidence: 93,
          subInvestigations: [
            { id: 'h1-1', investigation: 'Stripe status page check', status: 'validated' },
            { id: 'h1-2', investigation: 'API latency monitoring', status: 'validated' },
            { id: 'h1-3', investigation: 'Timeout pattern analysis', status: 'validated' },
          ],
        },
        {
          id: 'h2',
          hypothesis: 'Network Path Congestion',
          status: 'inconclusive',
          confidence: 42,
          subInvestigations: [
            { id: 'h2-1', investigation: 'CDN route analysis', status: 'inconclusive' },
            { id: 'h2-2', investigation: 'Egress bandwidth utilization', status: 'invalidated' },
          ],
        },
        {
          id: 'h3',
          hypothesis: 'API Key Rate Limiting',
          status: 'invalidated',
          confidence: 11,
          subInvestigations: [
            { id: 'h3-1', investigation: 'Rate limit header inspection', status: 'invalidated' },
            { id: 'h3-2', investigation: 'Request volume comparison', status: 'invalidated' },
          ],
        },
        {
          id: 'h4',
          hypothesis: 'Invalid API Request Format',
          status: 'invalidated',
          confidence: 6,
          subInvestigations: [
            { id: 'h4-1', investigation: 'Request payload validation', status: 'invalidated' },
            { id: 'h4-2', investigation: 'Error response code analysis', status: 'invalidated' },
          ],
        },
      ],
    },
    causalChain: [
      {
        event: 'Stripe Latency Increase Detected',
        description: 'Payment API response times increased from 180ms to 800ms',
        source: 'payment-gateway',
        time: minutesAgo(52),
        severity: 'medium',
      },
      {
        event: 'Timeout Rate Escalation',
        description: 'Timeout rate increased from 0.8% to 6.2%',
        source: 'payment-gateway',
        time: minutesAgo(45),
        severity: 'high',
      },
      {
        event: 'Circuit Breaker Triggered',
        description: 'Payment service circuit breaker opened after 14% timeout rate',
        source: 'payment-service',
        time: minutesAgo(38),
        severity: 'critical',
      },
      {
        event: 'Checkout Flow Degradation',
        description: 'Checkout completion rate dropped from 94% to 76%',
        source: 'checkout-analytics',
        time: minutesAgo(30),
        severity: 'critical',
      },
    ],
    traces: [
      {
        traceId: 'l7g8h9i0-j1k2-3l4m-5n6o-7p8q9r0s1t2u',
        operation: 'POST /v1/payment_intents',
        timestamp: minutesAgo(50),
        duration: '3.2s',
        spanCount: 18,
        service: 'stripe-api',
        isKeyTrace: true,
      },
      {
        traceId: 'm8h9i0j1-k2l3-4m5n-6o7p-8q9r0s1t2u3v',
        operation: 'POST /api/v1/checkout/pay',
        timestamp: minutesAgo(48),
        duration: '4.1s',
        spanCount: 25,
        service: 'payment-gateway',
        isKeyTrace: true,
      },
      {
        traceId: 'n9i0j1k2-l3m4-5n6o-7p8q-9r0s1t2u3v4w',
        operation: 'GET /v1/customers',
        timestamp: minutesAgo(42),
        duration: '2.8s',
        spanCount: 12,
        service: 'stripe-api',
        isKeyTrace: false,
      },
      {
        traceId: 'o0j1k2l3-m4n5-6o7p-8q9r-0s1t2u3v4w5x',
        operation: 'POST /v1/charges',
        timestamp: minutesAgo(35),
        duration: '5.5s',
        spanCount: 22,
        service: 'stripe-api',
        isKeyTrace: true,
      },
    ],
    evidence: [
      {
        factor: 'External Status Page Confirmation',
        contribution: 38,
        description: 'Stripe status page reporting "Degraded Performance" for Payment Intents API',
      },
      {
        factor: 'Latency Pattern Matching',
        contribution: 32,
        description: 'All Stripe API calls showing consistent 15-18x latency increase across all endpoints',
      },
      {
        factor: 'Temporal Correlation',
        contribution: 20,
        description: 'Internal service metrics healthy; degradation isolated to Stripe API interactions',
      },
      {
        factor: 'Geographic Distribution',
        contribution: 10,
        description: 'Issue affects all regions uniformly, ruling out regional network problems',
      },
    ],
    actions: [
      {
        priority: 'immediate',
        description: 'Increase API timeout threshold to 8 seconds to reduce timeout failures',
        estimatedTime: '1 min',
        command: 'kubectl set env deployment/payment-gateway STRIPE_TIMEOUT=8000',
        actionable: true,
      },
      {
        priority: 'immediate',
        description: 'Enable aggressive retry logic with exponential backoff',
        estimatedTime: '1 min',
        command: 'kubectl set env deployment/payment-gateway STRIPE_RETRY_STRATEGY=exponential',
        actionable: true,
      },
      {
        priority: 'short-term',
        description: 'Display customer-facing notice about payment processing delays',
        estimatedTime: '10 min',
        actionable: true,
      },
      {
        priority: 'long-term',
        description: 'Implement multi-provider payment failover (add PayPal, Braintree)',
        estimatedTime: '2 weeks',
        actionable: false,
      },
    ],
    additionalContext: 'Third-party service degradation is outside our control. Focus on graceful degradation and customer communication. Monitor Stripe status: https://status.stripe.com',
  },
};

// Helper to get IRCA analysis by cluster ID
export const getIRCAAnalysis = (clusterId) => {
  return ircaAnalysis[clusterId] || null;
};

// Time series data for Impact Clusters trend (individual cluster trends)
export const impactClustersTrend = [
  {
    time: '08:00',
    'Post-Deployment API': 8,
    'Database Latency': 15,
    'Storage Capacity': 5,
    'Payment Gateway': 12
  },
  {
    time: '09:00',
    'Post-Deployment API': 12,
    'Database Latency': 18,
    'Storage Capacity': 7,
    'Payment Gateway': 18
  },
  {
    time: '10:00',
    'Post-Deployment API': 25,
    'Database Latency': 22,
    'Storage Capacity': 9,
    'Payment Gateway': 28
  },
  {
    time: '11:00',
    'Post-Deployment API': 38,
    'Database Latency': 28,
    'Storage Capacity': 12,
    'Payment Gateway': 45
  },
  {
    time: '12:00',
    'Post-Deployment API': 53,
    'Database Latency': 34,
    'Storage Capacity': 18,
    'Payment Gateway': 67
  },
  {
    time: '13:00',
    'Post-Deployment API': 62,
    'Database Latency': 40,
    'Storage Capacity': 22,
    'Payment Gateway': 89
  },
  {
    time: '14:00',
    'Post-Deployment API': 58,
    'Database Latency': 38,
    'Storage Capacity': 24,
    'Payment Gateway': 95
  },
  {
    time: '15:00',
    'Post-Deployment API': 53,
    'Database Latency': 34,
    'Storage Capacity': 26,
    'Payment Gateway': 98
  },
];

// Rule Templates
export const ruleTemplates = [
  {
    id: 'template-latency',
    name: 'Latency Spike Correlation',
    description: 'Detects and correlates latency spikes across services, databases, and dependencies to identify cascading performance issues',
    category: 'latency',
    icon: 'Activity',
    popularity: 'Most Popular',
    useCase: 'Ideal for identifying performance bottlenecks and cascading latency issues',
    preConfigured: {
      sources: ['newrelic', 'servicenow'],
      dataTypes: ['distributed-tracing', 'issues', 'logs'],
      conditions: [
        { metric: 'response_time', operator: '>', threshold: '500ms', timeWindow: '5m' },
        { metric: 'error_rate', operator: '>', threshold: '5%', timeWindow: '5m' }
      ]
    },
    stats: {
      avgAccuracy: 94,
      avgMatches: 45,
      users: 127
    }
  },
  {
    id: 'template-deployment',
    name: 'Post-Deployment Error Tracking',
    description: 'Correlates deployment events with error spikes, failed transactions, and service degradation to catch deployment-related issues',
    category: 'deployment',
    icon: 'GitBranch',
    popularity: 'Recommended',
    useCase: 'Perfect for CI/CD pipelines to detect problematic deployments early',
    preConfigured: {
      sources: ['newrelic', 'github', 'servicenow'],
      dataTypes: ['deployments', 'issues', 'logs'],
      conditions: [
        { metric: 'deployment_time', operator: 'within', threshold: '15m' },
        { metric: 'error_count', operator: 'increase', threshold: '50%' }
      ]
    },
    stats: {
      avgAccuracy: 91,
      avgMatches: 32,
      users: 98
    }
  },
  {
    id: 'template-infrastructure',
    name: 'Infrastructure Anomaly Detection',
    description: 'Monitors CPU, memory, disk I/O, and network metrics to correlate infrastructure issues with application performance',
    category: 'infrastructure',
    icon: 'Server',
    popularity: null,
    useCase: 'Essential for infrastructure teams managing cloud and on-prem resources',
    preConfigured: {
      sources: ['newrelic', 'datadog'],
      dataTypes: ['infrastructure', 'logs'],
      conditions: [
        { metric: 'cpu_usage', operator: '>', threshold: '85%', timeWindow: '10m' },
        { metric: 'memory_usage', operator: '>', threshold: '90%', timeWindow: '10m' }
      ]
    },
    stats: {
      avgAccuracy: 88,
      avgMatches: 28,
      users: 76
    }
  },
  {
    id: 'template-errors',
    name: 'Error Cascade Pattern Detection',
    description: 'Identifies cascading error patterns across microservices and tracks error propagation through service dependencies',
    category: 'errors',
    icon: 'AlertCircle',
    popularity: null,
    useCase: 'Best for microservice architectures with complex dependencies',
    preConfigured: {
      sources: ['newrelic', 'servicenow'],
      dataTypes: ['issues', 'distributed-tracing', 'logs'],
      conditions: [
        { metric: 'error_rate', operator: '>', threshold: '10%', timeWindow: '5m' },
        { metric: 'failed_requests', operator: 'increase', threshold: '100' }
      ]
    },
    stats: {
      avgAccuracy: 92,
      avgMatches: 56,
      users: 112
    }
  },
  {
    id: 'template-security',
    name: 'Security Event Correlation',
    description: 'Correlates security events, failed authentication attempts, and suspicious activity patterns across services',
    category: 'security',
    icon: 'Shield',
    popularity: null,
    useCase: 'Critical for security teams monitoring threat patterns',
    preConfigured: {
      sources: ['servicenow', 'splunk'],
      dataTypes: ['security-events', 'logs'],
      conditions: [
        { metric: 'failed_auth_attempts', operator: '>', threshold: '10', timeWindow: '5m' },
        { metric: 'suspicious_ips', operator: 'detected' }
      ]
    },
    stats: {
      avgAccuracy: 89,
      avgMatches: 18,
      users: 54
    }
  }
];

// Data Sources for Rule Creation (Simple structure)
export const ruleDataSources = [
  {
    id: 'newrelic',
    name: 'New Relic',
    type: 'apm',
    icon: 'Activity',
    description: 'Application performance monitoring and observability',
    connected: true,
    dataTypes: ['issues', 'distributed-tracing', 'logs', 'infrastructure', 'deployments']
  },
  {
    id: 'servicenow',
    name: 'ServiceNow',
    type: 'itsm',
    icon: 'Ticket',
    description: 'IT service management and incident tracking',
    connected: true,
    dataTypes: ['issues', 'incidents', 'changes']
  },
  {
    id: 'datadog',
    name: 'Datadog',
    type: 'monitoring',
    icon: 'Activity',
    description: 'Infrastructure and application monitoring',
    connected: false,
    dataTypes: ['infrastructure', 'logs', 'distributed-tracing']
  },
  {
    id: 'splunk',
    name: 'Splunk',
    type: 'logs',
    icon: 'FileText',
    description: 'Log aggregation and security information',
    connected: false,
    dataTypes: ['logs', 'security-events']
  },
  {
    id: 'github',
    name: 'GitHub',
    type: 'vcs',
    icon: 'GitBranch',
    description: 'Version control and deployment tracking',
    connected: true,
    dataTypes: ['deployments', 'commits']
  }
];

// Data Types
export const dataTypeOptions = [
  {
    id: 'issues',
    name: 'Issues & Alerts',
    description: 'Service issues, alerts, and error notifications',
    icon: 'AlertCircle',
    sources: ['newrelic', 'servicenow']
  },
  {
    id: 'distributed-tracing',
    name: 'Distributed Tracing',
    description: 'Request traces across microservices',
    icon: 'GitBranch',
    sources: ['newrelic', 'datadog']
  },
  {
    id: 'logs',
    name: 'Application Logs',
    description: 'Application and service log data',
    icon: 'FileText',
    sources: ['newrelic', 'datadog', 'splunk']
  },
  {
    id: 'deployments',
    name: 'Deployments',
    description: 'Deployment events and release tracking',
    icon: 'Rocket',
    sources: ['newrelic', 'github']
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure Metrics',
    description: 'CPU, memory, disk, and network metrics',
    icon: 'Server',
    sources: ['newrelic', 'datadog']
  },
  {
    id: 'security-events',
    name: 'Security Events',
    description: 'Authentication and security incidents',
    icon: 'Shield',
    sources: ['servicenow', 'splunk']
  }
];

// Metric Options for Condition Builder
export const metricOptions = {
  'issues': [
    { id: 'issue_name', label: 'Issue Name', type: 'string' },
    { id: 'issue_severity', label: 'Severity', type: 'enum' },
    { id: 'error_rate', label: 'Error Rate (%)', type: 'number' },
    { id: 'affected_service', label: 'Affected Service', type: 'string' },
    { id: 'error_count', label: 'Error Count', type: 'number' }
  ],
  'distributed-tracing': [
    { id: 'trace_duration', label: 'Trace Duration (ms)', type: 'number' },
    { id: 'span_count', label: 'Span Count', type: 'number' },
    { id: 'service_name', label: 'Service Name', type: 'string' },
    { id: 'error_trace', label: 'Has Error', type: 'boolean' }
  ],
  'logs': [
    { id: 'log_level', label: 'Log Level', type: 'enum' },
    { id: 'log_message', label: 'Message', type: 'string' },
    { id: 'service_name', label: 'Service Name', type: 'string' },
    { id: 'timestamp', label: 'Timestamp', type: 'datetime' }
  ],
  'deployments': [
    { id: 'deployment_id', label: 'Deployment ID', type: 'string' },
    { id: 'deployment_time', label: 'Deployment Time', type: 'datetime' },
    { id: 'version', label: 'Version', type: 'string' },
    { id: 'service_name', label: 'Service Name', type: 'string' },
    { id: 'environment', label: 'Environment', type: 'string' }
  ],
  'infrastructure': [
    { id: 'cpu_usage', label: 'CPU Usage (%)', type: 'number' },
    { id: 'memory_usage', label: 'Memory Usage (%)', type: 'number' },
    { id: 'disk_io', label: 'Disk I/O', type: 'number' },
    { id: 'host_name', label: 'Host Name', type: 'string' }
  ],
  'security-events': [
    { id: 'event_type', label: 'Event Type', type: 'string' },
    { id: 'source_ip', label: 'Source IP', type: 'string' },
    { id: 'user_id', label: 'User ID', type: 'string' },
    { id: 'failed_attempts', label: 'Failed Attempts', type: 'number' }
  ]
};

// Operators for different metric types
export const operatorsByType = {
  string: [
    { value: 'equals', label: 'equals' },
    { value: 'not_equals', label: 'does not equal' },
    { value: 'contains', label: 'contains' },
    { value: 'starts_with', label: 'starts with' },
    { value: 'ends_with', label: 'ends with' },
    { value: 'matches_regex', label: 'matches pattern' }
  ],
  number: [
    { value: 'equals', label: 'equals' },
    { value: 'not_equals', label: 'does not equal' },
    { value: 'greater_than', label: 'is greater than' },
    { value: 'less_than', label: 'is less than' },
    { value: 'greater_or_equal', label: 'is greater than or equal to' },
    { value: 'less_or_equal', label: 'is less than or equal to' }
  ],
  enum: [
    { value: 'equals', label: 'equals' },
    { value: 'not_equals', label: 'does not equal' },
    { value: 'in', label: 'is one of' },
    { value: 'not_in', label: 'is not one of' }
  ],
  boolean: [
    { value: 'equals', label: 'is' },
    { value: 'not_equals', label: 'is not' }
  ],
  datetime: [
    { value: 'within', label: 'occurred within' },
    { value: 'before', label: 'occurred before' },
    { value: 'after', label: 'occurred after' }
  ]
};

// Mock Data Sources
export const dataSources = [
  {
    id: 'source-1',
    name: 'AWS CloudWatch',
    type: 'cloud',
    description: 'Monitors AWS infrastructure metrics, logs, and events across all regions',
    status: 'connected',
    region: 'us-east-1',
    color: '#FF9900',
    lastSync: '2 minutes ago',
    metrics: {
      eventsPerHour: '12.4K',
      dataTypes: 8,
      correlations: 156,
      apiHealth: '100%',
    },
    dataTypes: ['Metrics', 'Logs', 'Events', 'Alarms', 'Traces', 'Container Insights', 'Lambda Logs', 'RDS Metrics'],
  },
  {
    id: 'source-2',
    name: 'ServiceNow',
    type: 'ticketing',
    description: 'Incident management and change request tracking for IT operations',
    status: 'connected',
    region: 'global',
    color: '#81B441',
    lastSync: '5 minutes ago',
    metrics: {
      eventsPerHour: '1.2K',
      dataTypes: 4,
      correlations: 89,
      apiHealth: '100%',
    },
    dataTypes: ['Incidents', 'Change Requests', 'Problem Records', 'Configuration Items'],
  },
  {
    id: 'source-3',
    name: 'Datadog APM',
    type: 'monitoring',
    description: 'Application performance monitoring with distributed tracing and metrics',
    status: 'syncing',
    region: 'us-west-2',
    color: '#632CA6',
    lastSync: 'syncing now',
    metrics: {
      eventsPerHour: '45.8K',
      dataTypes: 6,
      correlations: 342,
      apiHealth: '100%',
    },
    dataTypes: ['APM Traces', 'Custom Metrics', 'Service Checks', 'Events', 'Logs', 'Profiling Data'],
  },
  {
    id: 'source-4',
    name: 'PagerDuty',
    type: 'ticketing',
    description: 'On-call scheduling and incident response management platform',
    status: 'connected',
    region: 'global',
    color: '#06AC38',
    lastSync: '1 minute ago',
    metrics: {
      eventsPerHour: '856',
      dataTypes: 3,
      correlations: 67,
      apiHealth: '100%',
    },
    dataTypes: ['Incidents', 'Alerts', 'On-Call Schedules'],
  },
  {
    id: 'source-5',
    name: 'Kubernetes Events',
    type: 'infrastructure',
    description: 'Cluster events, pod lifecycle, and resource monitoring across K8s clusters',
    status: 'connected',
    region: 'us-east-1, eu-west-1',
    color: '#326CE5',
    lastSync: '30 seconds ago',
    metrics: {
      eventsPerHour: '28.3K',
      dataTypes: 7,
      correlations: 234,
      apiHealth: '98%',
    },
    dataTypes: ['Pod Events', 'Node Metrics', 'Deployments', 'Services', 'ConfigMaps', 'Resource Quotas', 'Network Policies'],
  },
  {
    id: 'source-6',
    name: 'Splunk Enterprise',
    type: 'monitoring',
    description: 'Log aggregation and analysis from on-premise infrastructure',
    status: 'connected',
    region: 'on-premise',
    color: '#000000',
    lastSync: '8 minutes ago',
    metrics: {
      eventsPerHour: '67.2K',
      dataTypes: 5,
      correlations: 412,
      apiHealth: '100%',
    },
    dataTypes: ['Application Logs', 'Security Events', 'Infrastructure Logs', 'Custom Searches', 'Alerts'],
  },
  {
    id: 'source-7',
    name: 'GitHub Actions',
    type: 'infrastructure',
    description: 'CI/CD pipeline events, deployment tracking, and workflow monitoring',
    status: 'connected',
    region: 'global',
    color: '#2088FF',
    lastSync: '3 minutes ago',
    metrics: {
      eventsPerHour: '340',
      dataTypes: 4,
      correlations: 45,
      apiHealth: '100%',
    },
    dataTypes: ['Workflow Runs', 'Deployments', 'Pull Requests', 'Repository Events'],
  },
  {
    id: 'source-8',
    name: 'Azure Monitor',
    type: 'cloud',
    description: 'Azure infrastructure metrics, application insights, and log analytics',
    status: 'disconnected',
    region: 'eastus',
    color: '#0078D4',
    lastSync: '2 hours ago',
    metrics: {
      eventsPerHour: '0',
      dataTypes: 0,
      correlations: 0,
      apiHealth: '0%',
    },
    dataTypes: ['Metrics', 'Logs', 'Application Insights', 'Activity Logs', 'Alerts'],
  },
  {
    id: 'source-9',
    name: 'PostgreSQL Database',
    type: 'database',
    description: 'Database query logs, slow query analysis, and connection pool metrics',
    status: 'connected',
    region: 'us-west-1',
    color: '#336791',
    lastSync: '1 minute ago',
    metrics: {
      eventsPerHour: '5.6K',
      dataTypes: 4,
      correlations: 78,
      apiHealth: '100%',
    },
    dataTypes: ['Query Logs', 'Slow Queries', 'Connection Metrics', 'Replication Status'],
  },
  {
    id: 'source-10',
    name: 'Jira Software',
    type: 'ticketing',
    description: 'Project tracking, sprint metrics, and release management data',
    status: 'pending',
    region: 'global',
    color: '#0052CC',
    lastSync: 'never',
    metrics: {
      eventsPerHour: '0',
      dataTypes: 0,
      correlations: 0,
      apiHealth: 'N/A',
    },
    dataTypes: ['Issues', 'Sprints', 'Releases', 'Board Events'],
  },
];

// Helper function to get data source statistics
export const getDataSourceStats = () => {
  return {
    total: dataSources.length,
    connected: dataSources.filter(s => s.status === 'connected').length,
    eventsPerDay: '3.2M',
    needsAttention: dataSources.filter(s => s.status === 'disconnected' || s.status === 'pending').length,
  };
};
