import { X, MessageSquare, SlidersHorizontal, Info, Share2, AlertTriangle, ChevronRight, ChevronDown, Clock, Copy, MoreVertical } from 'lucide-react';

const severityColors = {
  critical: '#ef4444',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#6b7280',
};

export default function IssueDetailModal({ issue, onClose }) {
  if (!issue) return null;

  // Mock data for the issue detail - matching screenshot exactly
  const alertEvents = [
    {
      time: '9:46am',
      message: 'New Relic One - Production query result is > 40.0 for 20 minutes on \'JS errors in Issue page\'',
      severity: 'high',
      dot: '🟠',
    },
    {
      time: '10:47am',
      message: 'New Relic One - Production query result is >= 60.0 for 20 minutes on \'JS errors in Issue page\'',
      severity: 'critical',
      dot: '🔴',
    },
  ];

  const impactedEntities = [
    'production_primary-Charts [TF]',
    'Workflow Au...Ull production [TF]',
    'staging-test...labo test-suite-01',
    'staging-incr...labo test-suite-01',
    'Node in Use ... (JS Production)',
    'Marketplace... nstallation (Prod)',
    'Hercules Ap...tion Trace redirect',
    'Distributed...PM insights (Prod)',
    'Aaa Dow Monitor (production)',
    'production_webdata Summary [TF]',
    'production_clones-charts [TF]',
    'production_primary-Charts [TF]',
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 z-[60]"
        onClick={onClose}
      />

      {/* Side Modal - 90vw from right */}
      <div className="fixed inset-y-0 right-0 w-[90vw] bg-background-sidebar z-[70] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">
            {issue.name}
          </h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* OVERVIEW SECTION - NEW FIRST SECTION */}
            <section>
              {/* Active Issue Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Active Issue</h3>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-xs bg-background-tertiary hover:bg-background-secondary text-text-primary rounded transition-colors">
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </button>
                  <button className="px-3 py-1.5 text-xs bg-red-600 hover:bg-red-700 text-white rounded transition-colors">
                    Declare an incident
                  </button>
                </div>
              </div>

              {/* Issue Metadata */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded">
                    Critical
                  </div>
                  <span className="text-xs text-text-muted">Activated on Feb 18, 2026 10:47am</span>
                  <span className="text-xs text-text-muted">Duration: 5m</span>
                  <span className="text-xs text-text-muted">Last updated: Feb 18, 2026 10:47am</span>
                </div>
                <span className="text-xs text-text-muted">Current state: Issue created</span>
              </div>

              {/* Issue Title */}
              <div className="mb-4">
                <h4 className="text-sm text-text-primary mb-2">
                  New Relic One - Production query result is &gt;= 60.0 for 20 minutes on 'JS errors in Issue page' triggered by FACET Issue wasn't found
                </h4>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-text-muted" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                  </svg>
                  <button className="text-xs text-blue-400 hover:text-blue-300">Issue payload</button>
                </div>
              </div>

              {/* Acknowledge Button */}
              <div className="flex items-center gap-2 mb-6">
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition-colors">
                  Acknowledge
                </button>
                <button className="p-2 bg-background-tertiary hover:bg-background-secondary text-text-secondary rounded transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-6 mb-6 border-b border-border">
                <button className="text-sm font-medium text-text-primary pb-3 border-b-2 border-blue-500">
                  Overview
                </button>
                <button className="text-sm text-text-muted hover:text-text-secondary pb-3">
                  Root cause analysis
                </button>
              </div>

              {/* AI Summary - Collapsible */}
              <div className="bg-background-tertiary border border-border rounded-lg mb-6">
                <button className="flex items-center justify-between w-full px-4 py-3 hover:bg-background-secondary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <ChevronRight className="w-4 h-4 text-text-muted" />
                    <span className="text-sm font-medium text-text-primary">AI summary</span>
                    <span className="px-2 py-0.5 bg-purple-600/20 text-purple-400 text-[10px] font-semibold rounded">
                      PREVIEW
                    </span>
                  </div>
                </button>
              </div>

              {/* Alert Events Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-text-primary">Alert events (2)</h4>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 text-xs text-text-muted cursor-pointer">
                      <input type="checkbox" className="rounded bg-background-tertiary border-border" defaultChecked />
                      Show open only
                    </label>
                    <select className="text-xs bg-background-tertiary border border-border rounded px-2 py-1 text-text-secondary">
                      <option>Sort by: Newest to oldest</option>
                      <option>Sort by: Oldest to newest</option>
                    </select>
                  </div>
                </div>

                {/* Alert Cards - Side by Side */}
                <div className="grid grid-cols-[300px_1fr] gap-4">
                  {/* Left: Alert List */}
                  <div className="space-y-2">
                    {/* High Alert */}
                    <div className="bg-background-tertiary border-l-2 border-orange-500 rounded p-3 cursor-pointer hover:bg-background-secondary transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="px-2 py-0.5 bg-orange-500/20 text-orange-500 text-xs font-semibold rounded">
                          High
                        </div>
                      </div>
                      <p className="text-xs text-text-secondary mb-2">
                        New Relic One - Production query result is &gt; 40.0 for 20 minutes on 'JS errors in Issue page'
                      </p>
                      <div className="text-xs text-text-muted">
                        Opened: Today 10:47am · 5m
                      </div>
                    </div>

                    {/* Critical Alert - Selected */}
                    <div className="bg-background-tertiary border-l-2 border-red-500 rounded p-3 ring-2 ring-blue-500">
                      <div className="flex items-start justify-between mb-2">
                        <div className="px-2 py-0.5 bg-red-500/20 text-red-500 text-xs font-semibold rounded">
                          Critical
                        </div>
                      </div>
                      <p className="text-xs text-text-secondary mb-2">
                        New Relic One - Production query result is &gt;= 60.0 for 20 minutes on 'JS errors in Issue page'
                      </p>
                      <div className="text-xs text-text-muted">
                        Opened: Today 10:47am · 5m
                      </div>
                    </div>
                  </div>

                  {/* Right: Alert Detail */}
                  <div className="bg-background-tertiary border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="px-2 py-0.5 bg-red-500/20 text-red-500 text-xs font-semibold rounded">
                          Critical
                        </div>
                        <h5 className="text-sm font-medium text-text-primary">
                          New Relic One - Production query result is &gt;= 60.0...
                        </h5>
                      </div>
                    </div>

                    <div className="mb-3">
                      <button className="text-xs text-blue-400 hover:text-blue-300">+ Add description</button>
                    </div>

                    <div className="space-y-2 mb-4 text-xs">
                      <div>
                        <span className="text-text-muted">Alert Policy: </span>
                        <button className="text-blue-400 hover:text-blue-300">Unified APM Production Critical</button>
                      </div>
                      <div>
                        <span className="text-text-muted">Alert Condition: </span>
                        <button className="text-blue-400 hover:text-blue-300">JS errors in Issue page</button>
                      </div>
                    </div>

                    {/* NRQL Query */}
                    <div className="bg-background-primary rounded p-3 mb-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-text-muted">NRQL</span>
                        <button className="text-text-muted hover:text-text-secondary">
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                      <pre className="text-xs text-text-secondary font-mono overflow-x-auto">
                        <code><span className="text-purple-400">SELECT</span> <span className="text-blue-400">count</span>(*) <span className="text-purple-400">FROM</span> <span className="text-green-400">PageView</span> <span className="text-purple-400">WHERE</span> appName = <span className="text-yellow-400">'New Relic One'</span></code>
                      </pre>
                    </div>

                    {/* Chart Placeholder */}
                    <div className="bg-background-primary rounded p-3 mb-3 h-32 flex items-center justify-center">
                      <div className="text-xs text-text-muted">Chart visualization</div>
                    </div>

                    {/* Entity Info */}
                    <div className="flex items-center gap-2 mb-3">
                      <svg className="w-4 h-4 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2L2 6v8c0 4.42 3.07 8.55 8 9.5 4.93-.95 8-5.08 8-9.5V6l-8-4z" />
                      </svg>
                      <span className="text-xs text-text-secondary">New Relic One - Production</span>
                    </div>

                    {/* Tags */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-text-muted">Tags (28)</span>
                        <ChevronDown className="w-3 h-3 text-text-muted" />
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] rounded">account:3833642</span>
                        <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] rounded">accountId:3833642</span>
                        <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] rounded">action:GET</span>
                        <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] rounded">appName:New Relic One</span>
                        <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] rounded">entity.guid:...</span>
                        <span className="text-xs text-text-muted">+23 more</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Issue timeline & event log */}
            <section>
              <h3 className="text-base font-semibold text-text-primary mb-4">
                Issue timeline &amp; event log
              </h3>

              {/* Tabs */}
              <div className="flex items-center gap-6 mb-6 border-b border-border">
                <button className="text-sm font-medium text-text-primary pb-3 border-b-2 border-blue-500">
                  Timeline
                </button>
                <button className="text-sm text-text-muted hover:text-text-secondary pb-3">
                  Events
                </button>
                <button className="text-sm text-text-muted hover:text-text-secondary pb-3">
                  Notifications
                </button>
              </div>

              {/* Alert Events Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-text-primary">
                    2 ALERT EVENTS
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-xs text-text-muted">2 Active</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500" />
                    <span className="text-xs text-text-muted">Critical</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500" />
                    <span className="text-xs text-text-muted">High</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500" />
                    <span className="text-xs text-text-muted">Medium</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-600" />
                    <span className="text-xs text-text-muted">Low</span>
                  </div>
                </div>
              </div>

              {/* Timeline Visualization */}
              <div className="relative h-16 bg-background-tertiary rounded mb-6">
                {/* Orange bar (high severity) */}
                <div
                  className="absolute top-2 left-[16%] h-5 rounded-sm"
                  style={{
                    width: '67%',
                    backgroundColor: '#fb923c',
                  }}
                />
                {/* Red bar (critical severity) on top */}
                <div
                  className="absolute top-2 left-[50%] h-5 rounded-sm"
                  style={{
                    width: '33%',
                    backgroundColor: '#ef4444',
                  }}
                />

                {/* Time markers */}
                <div className="absolute inset-x-0 bottom-1 flex justify-between px-4 text-[10px] text-text-muted">
                  <span>9:46am</span>
                  <span>10:47am</span>
                  <span>10:48am</span>
                  <span>10:49am</span>
                  <span>10:50am</span>
                  <span>10:51am</span>
                  <span>10:52am</span>
                  <span>10:53am</span>
                </div>
              </div>

              {/* Event Messages */}
              <div className="space-y-2 text-xs text-text-secondary">
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 flex-shrink-0">●</span>
                  <span>New Relic One - Production query result is &gt; 40.0 for 20 minutes on 'JS errors in Issue page'</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500 flex-shrink-0">●</span>
                  <span>New Relic One - Production query result is &gt;= 60.0 for 20 minutes on 'JS errors in Issue page'</span>
                </div>
              </div>
            </section>

            {/* Feedback Banner */}
            <div className="flex items-center justify-between bg-background-tertiary border border-border rounded-lg px-4 py-3">
              <div className="flex items-center gap-3">
                <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span className="text-sm text-text-secondary">
                  Need something from your old map experience?
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-3 py-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors">
                  <MessageSquare className="w-3.5 h-3.5" />
                  Send us feedback
                </button>
                <button className="px-3 py-1.5 text-xs bg-background-secondary hover:bg-background-primary text-text-primary rounded transition-colors">
                  Switch back for now
                </button>
              </div>
            </div>

            {/* Impacted entities */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-base font-semibold text-text-primary">
                  Impacted entities (1)
                </h3>
              </div>

              {/* Service Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm font-medium text-text-primary">Service</div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-muted">Group by</span>
                  <select className="text-xs bg-background-tertiary border border-border rounded px-2 py-1 text-text-secondary">
                    <option>None</option>
                    <option>Service</option>
                    <option>Environment</option>
                  </select>
                  <button className="p-1 text-text-muted hover:text-text-secondary">
                    <SlidersHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Entity Flow Diagram */}
              <div className="bg-background-tertiary rounded-lg p-8 overflow-x-auto">
                <div className="flex flex-col items-center gap-6">
                  {/* Top Row - 12 Services in a line */}
                  <div className="flex items-start justify-center gap-3">
                    {impactedEntities.map((entity, index) => (
                      <div key={index} className="relative flex flex-col items-center">
                        <div className="relative w-20 h-16 bg-background-sidebar border border-border rounded-lg flex flex-col items-center justify-center p-2">
                          {/* Alert dot */}
                          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background-tertiary" />
                          {/* Service icon */}
                          <div className="w-6 h-6 mb-1.5">
                            <svg viewBox="0 0 24 24" className="text-cyan-400">
                              <path
                                fill="currentColor"
                                d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"
                              />
                            </svg>
                          </div>
                          <div className="text-[9px] text-text-muted text-center leading-tight line-clamp-2">
                            {entity}
                          </div>
                        </div>
                        {/* Connection line going down */}
                        {index < 12 && (
                          <svg
                            className="absolute -bottom-6 left-1/2 -translate-x-1/2"
                            width="2"
                            height="24"
                            style={{ zIndex: 0 }}
                          >
                            <line
                              x1="1"
                              y1="0"
                              x2="1"
                              y2="24"
                              stroke="#3f3f46"
                              strokeWidth="1"
                            />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Curved connection lines converging */}
                  <div className="relative w-full h-24">
                    <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
                      {impactedEntities.map((_, index) => {
                        const startX = ((index + 0.5) / impactedEntities.length) * 100;
                        const endX = 50;
                        return (
                          <path
                            key={index}
                            d={`M ${startX}% 0 Q ${startX}% 50, ${endX}% 100`}
                            fill="none"
                            stroke="#3f3f46"
                            strokeWidth="1"
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* Bottom Service */}
                  <div className="relative w-48 h-20 bg-background-sidebar border-2 border-cyan-500 rounded-lg flex flex-col items-center justify-center p-3">
                    <div className="w-10 h-10 mb-2">
                      <svg viewBox="0 0 24 24" className="text-cyan-400">
                        <path
                          fill="currentColor"
                          d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"
                        />
                      </svg>
                    </div>
                    <div className="text-xs text-text-primary font-medium text-center">
                      New Relic One - Production
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
