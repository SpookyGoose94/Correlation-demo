import { Database, Server, Cloud, Activity, Zap, Circle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const nodeTypeConfig = {
  service: {
    icon: Server,
    baseColor: '#22d3ee',
    shape: 'rounded-xl',
  },
  database: {
    icon: Database,
    baseColor: '#8b5cf6',
    shape: 'rounded-xl',
  },
  external: {
    icon: Cloud,
    baseColor: '#3b82f6',
    shape: 'rounded-xl',
  },
  worker: {
    icon: Activity,
    baseColor: '#22d3ee',
    shape: 'rounded-xl',
  },
  gateway: {
    icon: Zap,
    baseColor: '#22d3ee',
    shape: 'rounded-xl',
  },
};

const severityColors = {
  critical: '#f87171',
  high: '#fb923c',
  medium: '#fbbf24',
  low: '#34d399',
  healthy: '#9ca3af',
};

export default function ServiceTopology({ nodes, connections }) {
  if (!nodes || nodes.length === 0) return null;

  // Calculate positions based on layers (vertical layout)
  const layerMap = {};
  nodes.forEach((node) => {
    if (!layerMap[node.layer]) {
      layerMap[node.layer] = [];
    }
    layerMap[node.layer].push(node);
  });

  const layers = Object.keys(layerMap).sort((a, b) => parseInt(a) - parseInt(b));
  // Fixed height for the topology visualization area (excludes legend)
  const containerHeight = 450;
  const layerHeight = containerHeight / (layers.length + 1);

  // Position nodes vertically
  const positionedNodes = nodes.map((node) => {
    const layerIndex = layers.indexOf(String(node.layer));
    const nodesInLayer = layerMap[node.layer];
    const nodeIndex = nodesInLayer.indexOf(node);

    // Increase horizontal spacing - use more of the available width
    const margin = 15; // 15% margin on each side for better spacing
    const availableWidth = 100 - (2 * margin);
    const horizontalSpacing = availableWidth / (nodesInLayer.length + 1);

    return {
      ...node,
      x: margin + horizontalSpacing * (nodeIndex + 1),
      y: (layerHeight * (layerIndex + 1.2) / containerHeight) * 100,
    };
  });

  // Helper function to calculate edge point of box
  const getEdgePoint = (fromX, fromY, toX, toY, containerWidth, containerHeight) => {
    const nodeSize = 56; // Match the node size (w-14 h-14 = 56px)
    const padding = 12; // Extra padding to ensure clean connections
    const radius = (nodeSize / 2) + padding;

    // Convert percentages to pixels
    const x1 = (fromX / 100) * containerWidth;
    const y1 = (fromY / 100) * containerHeight;
    const x2 = (toX / 100) * containerWidth;
    const y2 = (toY / 100) * containerHeight;

    // Calculate angle
    const dx = x2 - x1;
    const dy = y2 - y1;
    const angle = Math.atan2(dy, dx);
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Calculate edge points
    const fromEdgeX = x1 + Math.cos(angle) * radius;
    const fromEdgeY = y1 + Math.sin(angle) * radius;
    const toEdgeX = x2 - Math.cos(angle) * radius;
    const toEdgeY = y2 - Math.sin(angle) * radius;

    return {
      x1: (fromEdgeX / containerWidth) * 100,
      y1: (fromEdgeY / containerHeight) * 100,
      x2: (toEdgeX / containerWidth) * 100,
      y2: (toEdgeY / containerHeight) * 100,
    };
  };

  return (
    <Card className="bg-background-primary h-full overflow-hidden flex flex-col">
      <CardContent className="p-4 flex-1 flex flex-col">
        <div className="relative w-full flex-1 min-h-0">
          {/* SVG for connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            <defs>
              {/* Arrowhead markers */}
              <marker
                id="arrow-normal"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="5"
                orient="auto"
              >
                <path d="M 0 0 L 10 5 L 0 10 Z" fill="#64748b" />
              </marker>
              <marker
                id="arrow-critical"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="5"
                orient="auto"
              >
                <path d="M 0 0 L 10 5 L 0 10 Z" fill="#f87171" />
              </marker>
              <marker
                id="arrow-impacted"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="5"
                orient="auto"
              >
                <path d="M 0 0 L 10 5 L 0 10 Z" fill="#fb923c" />
              </marker>
            </defs>

            {connections.map((conn, index) => {
              const fromNode = positionedNodes.find((n) => n.id === conn.from);
              const toNode = positionedNodes.find((n) => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              // Get the SVG element dimensions for accurate calculations
              const svgElement = typeof document !== 'undefined' ? document.querySelector('svg') : null;
              const svgWidth = svgElement?.clientWidth || 1000;
              const svgHeight = svgElement?.clientHeight || containerHeight;

              // Calculate edge points
              const edgePoints = getEdgePoint(
                fromNode.x,
                fromNode.y,
                toNode.x,
                toNode.y,
                svgWidth,
                svgHeight
              );

              const x1 = `${edgePoints.x1}%`;
              const y1 = `${edgePoints.y1}%`;
              const x2 = `${edgePoints.x2}%`;
              const y2 = `${edgePoints.y2}%`;

              const isCritical = conn.status === 'critical';
              const isImpacted = conn.status === 'impacted';

              let strokeColor = '#64748b';
              let strokeOpacity = 0.4;
              let marker = 'url(#arrow-normal)';
              let strokeWidth = 1.5;

              if (isCritical) {
                strokeColor = '#f87171';
                strokeOpacity = 0.9;
                marker = 'url(#arrow-critical)';
                strokeWidth = 2.5;
              } else if (isImpacted) {
                strokeColor = '#fb923c';
                strokeOpacity = 0.7;
                marker = 'url(#arrow-impacted)';
                strokeWidth = 2;
              }

              const isDashed = conn.type === 'dependency';

              return (
                <g key={index}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={strokeColor}
                    strokeOpacity={strokeOpacity}
                    strokeWidth={strokeWidth}
                    markerEnd={marker}
                    strokeDasharray={isDashed ? '6,4' : '0'}
                  />
                </g>
              );
            })}
          </svg>

          {/* Nodes */}
          {positionedNodes.map((node) => {
            const typeConfig = nodeTypeConfig[node.type] || nodeTypeConfig.service;
            const Icon = typeConfig.icon;
            const statusColor = severityColors[node.status] || severityColors.healthy;
            const isImpacted = node.status === 'critical' || node.status === 'high';
            const isHealthy = node.status === 'healthy';

            return (
              <div
                key={node.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  zIndex: 10,
                }}
              >
                <div className="flex flex-col items-center gap-2">
                  {/* 3D Isometric Node */}
                  <div className="relative">
                    {/* Shadow/base layer */}
                    <div
                      className={`absolute inset-0 ${typeConfig.shape} blur-md`}
                      style={{
                        backgroundColor: isImpacted ? statusColor : typeConfig.baseColor,
                        opacity: isImpacted ? 0.35 : 0.2,
                        transform: 'translateY(2px)',
                      }}
                    />

                    {/* Main node */}
                    <div
                      className={`relative w-14 h-14 ${typeConfig.shape} border-[2.5px] flex items-center justify-center transition-all backdrop-blur-sm ${
                        isImpacted ? 'animate-pulse' : ''
                      } ${isHealthy ? 'opacity-50' : ''}`}
                      style={{
                        backgroundColor: isImpacted
                          ? `${statusColor}25`
                          : `${typeConfig.baseColor}15`,
                        borderColor: isImpacted ? statusColor : typeConfig.baseColor,
                        boxShadow: isImpacted
                          ? `0 4px 24px ${statusColor}40, inset 0 1px 2px rgba(255,255,255,0.1)`
                          : `0 2px 12px ${typeConfig.baseColor}30, inset 0 1px 2px rgba(255,255,255,0.1)`,
                      }}
                    >
                      <Icon
                        className="w-6 h-6 drop-shadow-sm"
                        style={{ color: isImpacted ? statusColor : typeConfig.baseColor }}
                        strokeWidth={1.5}
                      />

                      {/* Alert badge */}
                      {node.alertCount > 0 && (
                        <div
                          className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white shadow-lg border-2 border-zinc-900"
                          style={{ backgroundColor: statusColor }}
                        >
                          {node.alertCount}
                        </div>
                      )}

                      {/* Plus icon for expandable nodes */}
                      {node.alertCount === 0 && !isHealthy && (
                        <div
                          className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center border-2 border-background-primary"
                          style={{
                            backgroundColor: typeConfig.baseColor,
                            opacity: 0.8,
                          }}
                        >
                          <Circle className="w-2.5 h-2.5 text-white" fill="currentColor" strokeWidth={0} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Node Label */}
                  <div className="flex flex-col items-center gap-0.5 min-w-[90px] max-w-[120px]">
                    <span className={`text-[11px] font-bold whitespace-nowrap ${isHealthy ? 'text-text-muted' : 'text-text-primary'}`}>
                      {node.name}
                    </span>
                    {node.metrics && !isHealthy && (
                      <Badge
                        variant="outline"
                        className="text-[9px] font-mono px-1 py-0"
                        style={{
                          borderColor: `${statusColor}90`,
                          color: statusColor,
                          backgroundColor: `${statusColor}20`,
                        }}
                      >
                        {node.metrics}
                      </Badge>
                    )}
                  </div>

                  {/* Tooltip on Hover */}
                  <div
                    className="absolute left-full ml-4 top-1/2 -translate-y-1/2 hidden group-hover:block pointer-events-none"
                    style={{ zIndex: 9999 }}
                  >
                    <div className="bg-background-secondary border border-border rounded-lg p-3 shadow-2xl min-w-[220px] whitespace-nowrap">
                      <div className="text-sm font-bold text-text-primary mb-1">
                        {node.name}
                      </div>
                      <div className="text-xs text-accent-cyan mb-2 capitalize font-medium">
                        {node.type}
                      </div>
                      {node.details && node.details.length > 0 && (
                        <div className="space-y-1.5 pt-2 border-t border-zinc-700">
                          {node.details.map((detail, idx) => (
                            <div key={idx} className="text-xs text-text-primary flex items-start gap-2">
                              <span className="text-accent-cyan font-bold">•</span>
                              <span className="font-medium">{detail}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend - Compact */}
        <div className="mt-3 pt-2.5 border-t border-border/50 flex-shrink-0">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {[
              { label: 'Critical', color: severityColors.critical },
              { label: 'High', color: severityColors.high },
              { label: 'Healthy', color: severityColors.healthy },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ backgroundColor: color }}
                />
                <span className="text-[11px] text-text-muted">{label}</span>
              </div>
            ))}
            <div className="h-3 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-px bg-red-400" />
              <span className="text-[11px] text-text-muted">Impacted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="24" height="2">
                <line x1="0" y1="1" x2="24" y2="1" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.4" />
              </svg>
              <span className="text-[11px] text-text-muted">Dependency</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
