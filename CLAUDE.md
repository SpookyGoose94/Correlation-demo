# Claude Context - Alert Correlation Prototype

## Project Overview

This is a **demo/prototype application** built to pitch New Relic's vision of redefining alert correlation as a "sense-making layer" rather than pure automation. The goal is to show insights first, earn user trust, and enable progressive automation.

**Status**: ✅ Complete and functional (with recent updates - see below)
**Location**: `/Users/dpulikken/alert-correlation-demo/`
**Dev Server**: Running at `http://localhost:5174/` (port may vary)
**GitHub Repository**: https://github.com/SpookyGoose94/Correlation-demo.git
**Deployment**: Deployed to Vercel (connect GitHub repo for automatic deployments)

## Recent Updates (Mar 31, 2026 - Session 13)

**Major Features Added:**

### 1. Emerging Pattern Drill-Down Pages ✨
Implemented dedicated detail pages for Zone 2 emerging patterns with baseline comparison focus.

**EmergingPatternDetail Page** (`/emerging-patterns/:id`) (NEW):
- **Prominent Baseline Comparison Card**: Shows before/after metrics with visual change indicators
  - Previous period value (7-day baseline)
  - Current period value (last 24 hours)
  - Change magnitude with severity-coded styling
  - Threshold indicator (±20% meaningful change)
- **Pattern Emergence Timeline**: Area chart showing pattern evolution vs baseline over 7 days
- **Key Metrics Grid**: Confidence, impacted services, correlated clusters, pattern stability
- **Business Context & Impact**: Detailed explanation of what the pattern means and estimated impact
- **Recommended Actions**: Priority-coded actions (immediate, short-term, long-term)
- **Correlated Clusters**: Clickable list of impact clusters affected by this pattern
- **Detection Events Timeline**: Chronological history of pattern detection milestones
- **Impacted Services**: Badge list of all affected services

**Key Differences from Zone 1 Pattern Detail**:
- **Zone 1 (ImpactDetail)**: Shows WHY issues are correlated (explanatory dimensions, dominance)
- **Zone 2 (EmergingPatternDetail)**: Shows WHAT CHANGED (baseline comparison, temporal evolution)

**Pattern Types Supported**:
1. **New Pattern**: New correlation pattern emerged (e.g., deployment → checkout correlation)
2. **Coverage Increase**: Existing pattern coverage expanded significantly (e.g., latency 40% → 68%)
3. **Signal Shift**: Dominant signal changed (e.g., errors → latency as primary indicator)

**Mock Data Added**:
- `emergingPatternDetails` object with comprehensive data for all 3 emerging patterns
- Each pattern includes:
  - Business context explanation
  - Estimated impact metrics (4 key metrics)
  - Associated cluster IDs
  - Emergence timeline (8 data points over 7 days)
  - Detection events (5 chronological milestones)
  - Recommended actions (4 priority-coded actions)
- Helper function: `getEmergingPatternDetail(patternId)`

**Files Created**:
- `src/pages/EmergingPatternDetail.jsx` (NEW) - Zone 2 emerging pattern drill-down

**Files Modified**:
- `src/components/EmergingPatternCard.jsx` - Made clickable, added navigation on click
- `src/App.jsx` - Added `/emerging-patterns/:id` route
- `src/data/mockData.js` - Added emergingPatternDetails object and getEmergingPatternDetail() helper

**Navigation Flow**:
Dashboard → Click Emerging Pattern Card → EmergingPatternDetail → Click Cluster → ClusterDetail

**Key Design Principles Applied**:
- **Baseline comparison is central**: Shows before/after prominently to emphasize change
- **Temporal storytelling**: Timeline shows pattern evolution from detection to current state
- **Change significance**: Threshold indicators explain why change qualified as meaningful
- **Actionable guidance**: Priority-coded recommendations for immediate/short/long-term actions
- **Context first**: Business explanation before technical details
- **Cross-linking**: Easy navigation to related clusters and services

---

## Previous Updates (Mar 9, 2026 - Session 11)

**Major Features Added:**

### 1. Updated PRD Implementation - 4-Zone Landing Page Structure ✨
Implemented the complete 4-zone landing page structure from the updated PRD with team-centric scope.

**Team-Centric Scope**:
- Added `TeamSelector` component at top of dashboard
- 4 teams: Platform Team (default), Payments Team, Checkout Team, Infrastructure Team
- User can switch between teams to scope all insights

**Zone 1 - Patterns That Matter** (Existing - Retained):
- 4 explanatory dimension cards showing dominant signals
- Count, coverage %, trend indicators
- Already implemented from previous sessions

**Zone 2 - What's New or Changing** (NEW):
- 3 emerging pattern cards with baseline comparison
- Pattern types: New Pattern, Coverage Increase, Signal Shift
- Change percentages (e.g., +180%, +42%, +85%)
- 7-day baseline comparison with trend indicators
- Shows meaningful changes vs baseline (±20% threshold detection)

**Zone 3 - Where to Act** (Enhanced):
- 4 impact cluster cards with major enhancements:
  - **Blast radius indicators**: Services count, environments, regions, affected teams
  - **Persistence signals**: Human-readable duration ("Active for 23 minutes")
  - **Confidence scores**: Color-coded by threshold (≥85% green, 70-84% yellow, <70% orange)
  - **Primary explanatory dimensions**: Shows top 2 dimensions as badges

**Zone 4 - Correlation Health & Trust** (NEW):
- Comprehensive health metrics panel with 4-metric grid:
  - **Noise Reduction**: -40% (32,400 alerts vs 54,000 previous month)
  - **Correlation Coverage**: 74% (1,480/2,000 issues correlated)
  - **Human Intervention**: 12 manual edits this week (-25% vs last week)
  - **Rule Performance**: 89% average accuracy (124 high confidence rules)
- Detailed breakdowns:
  - Alert consolidation metrics (21,600 suppressed, 3:1 ratio)
  - Top performing rule display with accuracy and match count
- Data quality status indicator (Good/Moderate/Poor)

**Files Created**:
- `src/components/EmergingPatternCard.jsx` (NEW) - Zone 2 pattern cards
- `src/components/CorrelationHealthPanel.jsx` (NEW) - Zone 4 health panel
- `src/components/TeamSelector.jsx` (NEW) - Team selection dropdown

**Files Modified**:
- `src/data/mockData.js` - Added teams, emergingPatterns, correlationHealth objects; enhanced all impactClusters
- `src/components/ClusterCard.jsx` - Added Zone 3 enhancement section
- `src/pages/Home.jsx` - Complete reorganization into 4-zone structure

### 2. UI Refinements - Clean Section Headings ✨
Removed "Zone" prefixes from all section headings for cleaner, more professional UI.

**Before**: "Zone 1: Patterns That Matter"
**After**: "Patterns That Matter"

All zones now have clean headings while maintaining clear visual hierarchy and descriptive subtitles.

### 3. Consolidated Correlation Health Section ✨
Combined Zone 2 (What's New or Changing) and Zone 4 (Correlation Health & Trust) into a unified section.

**New Structure**:
- **Section 1**: Patterns That Matter
- **Section 2**: Where to Act
- **Section 3**: Correlation Health & Trust (Combined)
  - **Subsection 3a**: What's New or Changing (emerging patterns)
  - **Subsection 3b**: System Performance (health metrics)

**Design Rationale**:
- Both sections relate to system health and trustworthiness
- Emerging patterns = leading indicators (what's changing)
- Health metrics = lagging indicators (how system is performing)
- Creates cohesive trust and transparency section

### 4. Drill-Down Pages Verification ✅
Verified all drill-down pages align with updated PRD requirements.

**Cluster Detail Page** ✅:
- ✅ Unified timeline (alerts, issues, changes)
- ✅ Grouped signal inventory (by type)
- ✅ IRCA context with full analysis modal
- ✅ User actions (Unlink, Refine Rule, Mark Noisy)

**Pattern Detail Page** ✅:
- ✅ Impact summary
- ✅ Distribution by service/environment/region (donut charts)
- ✅ List of correlated clusters (clickable)

**Result**: All drill-down pages already implement PRD requirements. No changes needed.

**Key PRD Alignment**:
- Insight-first, configuration-optional approach ✅
- Team-centric scope with team selector ✅
- 4-zone landing page structure ✅
- Baseline comparison for emerging patterns ✅
- Blast radius, confidence, persistence in clusters ✅
- Comprehensive health & trust metrics ✅

**Mock Data Enhancements**:
- Added 4 teams with default selection
- Added 3 emerging patterns (new_pattern, coverage_increase, signal_shift)
- Added complete correlationHealth object with all metrics
- Enhanced all 4 impactClusters with blastRadius, persistenceSignal, confidence, primaryExplanatoryDimensions

**Files Modified**:
- `src/pages/Home.jsx` - Removed "Zone" prefixes, combined sections
- `src/data/mockData.js` - Complete data model updates

### 5. Expanded Detection History in Pattern Detail Pages ✨
Significantly enhanced the detection history timeline for all 4 explanatory dimension patterns.

**Before**: 3-4 entries per pattern (limited visibility into pattern evolution)
**After**: 10 entries per pattern (comprehensive timeline showing full pattern lifecycle)

**Pattern Detail Detection History Enhancements**:

**Latency Pattern** (dimension-latency):
- Added 6 new historical entries
- Timeline now spans: 5 days ago → 12 minutes ago
- New events include:
  - Checkout service latency spike correlation
  - Database query timeout pattern emerging
  - Multi-service latency correlation detected
  - Pattern threshold configuration updates
  - Initial dimension analysis startup
  - Historical baseline calculation completion

**Deployment Pattern** (dimension-deployment):
- Added 7 new historical entries
- Timeline now spans: 7 days ago → 23 minutes ago
- New events include:
  - API Gateway v2.3.1 deployment correlation spike
  - Configuration drift detected across 3 services
  - Rollback pattern correlation identified
  - CI/CD pipeline integration enabled
  - Deployment event source configured
  - Historical deployment analysis completion

**Error Rate Pattern** (dimension-error-rate):
- Added 7 new historical entries
- Timeline now spans: 6 days ago → 8 minutes ago
- New events include:
  - Payment service 5xx error surge detected
  - Cascading error pattern across payment flow
  - Timeout error correlation identified
  - Error categorization rules applied
  - Service error thresholds calibrated
  - Historical error pattern analysis completion

**Infrastructure Pattern** (dimension-infrastructure):
- Added 7 new historical entries
- Timeline now spans: 10 days ago → 1 hour ago
- New events include:
  - CPU throttling detected across worker pool
  - Cache cluster capacity threshold reached
  - Network latency pattern correlation identified
  - Resource monitoring thresholds updated
  - Infrastructure metrics aggregation configured
  - Capacity planning baseline calculated
  - Historical resource utilization analysis completion

**Timeline Structure**:
Each detection history now follows a clear lifecycle pattern:
1. **Initial Setup** (7-10 days ago): Historical analysis, configuration, baseline calculation
2. **Pattern Establishment** (2-5 days ago): Baseline updates, threshold calibration, rule application
3. **Pattern Emergence** (12-18 hours ago): First significant correlations detected, patterns strengthening
4. **Pattern Evolution** (2-8 hours ago): Coverage increases, multi-service correlations, clustering detected
5. **Current State** (8-45 minutes ago): Latest events, dominance detected, recent spikes/surges

**Visual Improvements**:
- More comprehensive timeline visualization in Pattern Detail pages
- Better storytelling: shows how patterns evolved from setup → detection → current state
- Severity-coded events (critical, high, medium, info, low)
- Delta percentages showing week-over-week changes
- Relative timestamps for easy scanning

**Files Modified**:
- `src/data/mockData.js` - Expanded detectionHistory arrays for all 4 dimension patterns (latency, deployment, error-rate, infrastructure)

**Key Benefits**:
- Users can now understand the full lifecycle of each correlation pattern
- Shows system's learning and evolution over time
- Demonstrates how baseline establishment leads to accurate detection
- Provides audit trail for pattern detection improvements
- Builds trust through transparency of system behavior

---

## Previous Updates (Feb 19, 2026 - Session 10)

**Major Features Added:**

### 1. Complete User Flows to Issue Detail Modal ✨
Implemented end-to-end navigation from all three entry points to the comprehensive Issue Detail Modal.

**Flow 1: Pattern Card → Pattern Detail → Issue Detail** ✓
- Dashboard → Click Pattern Card → Pattern Detail Page
- See "Correlated Issues" grouped by service (already working from previous session)
- Click any issue → Opens Issue Detail Modal

**Flow 2: Impact Card (Cluster) → Cluster Detail → Issue Detail** ✅ NEW
- Dashboard → Click Impact Cluster Card → Cluster Detail Page
- See "Grouped Signal Inventory" (signals organized by deployment, latency, errors, infrastructure)
- Click any signal → Opens Issue Detail Modal with signal details
- **ClusterDetail.jsx** changes:
  - Imported `IssueDetailModal` component
  - Added `selectedIssue` state
  - Made signals in "Grouped Signal Inventory" clickable with cursor-pointer
  - Rendered `IssueDetailModal` when signal is clicked

**Flow 3: Correlation → Correlation Detail → Issue Detail** ✅ NEW
- Correlations Page → Click correlation row → Correlation Detail Page
- See "Correlated Signals" section (grid of all correlated signals)
- Click any signal → Opens Issue Detail Modal with signal details
- **CorrelationDetail.jsx** changes:
  - Imported `useState` and `IssueDetailModal` component
  - Added `selectedIssue` state
  - Made signals in "Correlated Signals" clickable with hover effects
  - Rendered `IssueDetailModal` when signal is clicked

**Key Design Decisions**:
- All three major entry points now lead to consistent Issue Detail Modal experience
- Click handlers create issue objects with relevant context (id, name, timestamp, severity, source)
- Hover states with `border-border-hover` provide visual feedback
- Modal opens consistently across all pages

### 2. Issue Detail Modal Layout Refinement ✨
Adjusted alert events section for better information density and readability.

**IssueDetailModal.jsx** (`src/components/IssueDetailModal.jsx`):
- Changed alert events grid from equal columns (`grid-cols-2`) to asymmetric layout (`grid-cols-[300px_1fr]`)
- **Left column (Alert List)**: Fixed at 300px width, shows High and Critical alerts
- **Right column (Alert Detail)**: Uses remaining modal width (`1fr`) for NRQL query, chart, entity info, and tags
- Better visual balance with more space for graph and query visualization

### 3. ServiceTopology Component Cleanup & Enhancement ✨
Completely overhauled the topology visualization for better spacing, cleaner rendering, and complex dependency visualization.

**Spacing & Layout Improvements** (`src/components/ServiceTopology.jsx`):
- ✅ Increased container height from 350px → 450px (more vertical space)
- ✅ Increased horizontal margins from 10% → 15% on each side for better breathing room
- ✅ Improved vertical spacing with 1.2x multiplier for better layer separation
- ✅ Increased connection padding from 4px → 8px → 12px for cleaner line routing

**Node Size Reduction**:
- ✅ Reduced node boxes from w-16 h-16 (64px) → w-14 h-14 (56px)
- ✅ Reduced icons from w-7 h-7 → w-6 h-6 to maintain proportions
- ✅ Reduced alert badges from w-4.5 h-4.5 → w-4 h-4
- ✅ Repositioned badges slightly (from -top-1 -right-1 to -top-0.5 -right-0.5)

**Labels & Text Optimization**:
- ✅ **Removed all connection labels entirely** (no more "timeout", "deploy" text overlapping nodes)
- ✅ Reduced node label font from text-xs → text-[11px]
- ✅ Reduced metrics badge font from text-[10px] → text-[9px]
- ✅ Reduced label max-width from 140px → 120px, min-width from 100px → 90px
- ✅ Reduced gap between label and badge from gap-1 → gap-0.5

**Arrow Rendering Fixes**:
- ✅ **Fixed broken arrow markers completely**
- ✅ Increased arrow marker size from 6-7 units → 10 units for better visibility
- ✅ Fixed arrow positioning with proper refX/refY values (9, 5)
- ✅ Removed problematic markerUnits attribute
- ✅ Improved stroke widths:
  - Critical: 2.5px (up from 2px)
  - Impacted: 2px
  - Normal: 1.5px
- ✅ Enhanced opacity for better visibility:
  - Critical: 0.9 (up from 0.8)
  - Impacted: 0.7 (up from 0.6)
  - Normal: 0.4 (up from 0.3)

**Criss-Cross Connection Pattern** (Mock Data Updates):
Added complex dependency mesh visualization showing how issues propagate through multiple paths:

**Correlation 1 (Payment Deployment)** - `mockData.js`:
- ✅ Added cross-layer connection: `deploy → checkout` (dependency)
- ✅ Added horizontal connection: `checkout → billing` (dependency)
- ✅ Added third convergence path: `orders → customers` (dependency)
- ✅ Removed connection labels for cleaner visual

**Correlation 2 (Database Latency)** - `mockData.js`:
- ✅ Added dual database dependencies: both user-svc and order-svc connect to BOTH db-us AND db-eu
- ✅ Added cross-layer: `reporting → user-svc` (dependency)
- ✅ Creates realistic multi-region database dependency mesh
- ✅ Removed connection labels

**Correlation 3 (External API)** - `mockData.js`:
- ✅ Added triple convergence: all 3 layer-1 services (payment-gw, stripe-int, payment-worker) connect to Stripe
- ✅ Added: `checkout-api → stripe-int` (dependency)
- ✅ Added: `payment-gw → stripe-int` (dependency)
- ✅ Shows realistic external dependency failure impact
- ✅ Removed connection labels

**Visual Results**:
- Clean, readable topology with no overlapping elements
- Proper arrow rendering at line endpoints
- Complex dependency relationships visible through criss-cross pattern
- Better visual hierarchy with improved colors and sizing
- Professional, production-ready appearance

**Files Modified**:
- `src/components/IssueDetailModal.jsx` - Alert events layout adjustment
- `src/components/ServiceTopology.jsx` - Complete visual overhaul with spacing, sizing, and arrow fixes
- `src/pages/ClusterDetail.jsx` - Added IssueDetailModal integration
- `src/pages/CorrelationDetail.jsx` - Added IssueDetailModal integration
- `src/data/mockData.js` - Added complex connection patterns for all three correlations

**Key Technical Learnings**:
- Arrow markers need proper refX/refY positioning relative to marker size
- markerUnits="strokeWidth" can cause rendering issues - better to use default userSpaceOnUse
- Connection labels create visual clutter at scale - better to show details in tooltips
- Complex dependency meshes communicate system architecture better than simple parent-child trees
- Edge point calculations need sufficient padding (12px+) to avoid arrows overlapping nodes

---

## Previous Updates (Feb 12, 2026 - Session 9)

**Major Features Added:**

### 1. Dark/Light Mode Toggle System ✨
Implemented a fully functional theme switching system with localStorage persistence.

**ThemeContext** (`src/contexts/ThemeContext.jsx`) (NEW):
- React Context for managing theme state across the app
- `useTheme()` hook provides `theme` and `toggleTheme()` to all components
- Persists theme preference in localStorage
- Automatically applies 'dark' or 'light' class to HTML root element
- Defaults to dark mode on first visit

**Sidebar Theme Toggle** (`src/components/Sidebar.jsx`):
- Added toggle button at bottom of sidebar (above user section)
- Animated toggle switch with Moon/Sun icons
- Shows "Dark Mode" or "Light Mode" label
- Smooth transitions with hover effects
- Visual feedback on toggle state

**CSS Variables System** (`src/index.css`):
- Added CSS custom properties for theme-aware colors
- **Light mode colors**: White backgrounds (#fff), dark text (#111)
- **Dark mode colors**: Dark backgrounds (#0a0a0a), light text (#f3f4f6)
- Scrollbar styling for both themes (gray-700 dark, gray-300 light)
- Variables cover: backgrounds (primary/secondary/tertiary/sidebar), text (primary/secondary/muted), borders

**Tailwind Config Update** (`tailwind.config.js`):
- Converted all color definitions to use CSS variables with `rgb(var(--color) / <alpha-value>)` syntax
- Enables dynamic theme switching without recompilation
- Maintains all accent colors (blue, cyan, green, yellow, orange, red, purple)
- Added `background-tertiary` color for additional layering

**Component Updates for Light Mode**:
Fixed all hardcoded dark-mode colors to use theme-aware variables:
- **Badge** (`src/components/ui/badge.jsx`): Changed `bg-zinc-800` → `bg-background-secondary/tertiary`
- **InsightPanel** (`src/components/InsightPanel.jsx`): Fixed card and badge backgrounds
- **Rules Page** (`src/pages/Rules.jsx`): Fixed toggle switch disabled state
- **ServiceTopology** (`src/components/ServiceTopology.jsx`): Fixed tooltips and legend
- **CorrelationDetail** (`src/pages/CorrelationDetail.jsx`): Fixed all badge backgrounds
- **IRCAModal** (`src/components/IRCAModal.jsx`): Fixed summary section and badges

**HTML Default** (`index.html`):
- Added `class="dark"` to HTML element
- Prevents flash of unstyled content on initial load
- Ensures consistent dark mode default

**Key Design Decisions**:
- Theme toggle placed at bottom left of sidebar for easy access
- Moon icon for dark mode, Sun icon for light mode (intuitive)
- Toggle switch animates smoothly with 200ms transition
- All colors now adapt automatically using CSS variables
- LocalStorage persistence ensures preference survives page reloads
- Dark mode remains the default for observability tools (industry standard)

---

## Previous Updates (Feb 12, 2026 - Session 8)

**Major Features Added:**

### 1. Rule Detail Modal with Version History ✨
Created comprehensive rule detail view with nested modal support for editing rules.

**RuleDetail Component** (`src/pages/RuleDetail.jsx`) (NEW):
- Header with rule name, category badge, enabled/disabled status
- Performance metrics cards (Total Matches, Accuracy, Noise Reduction, Avg Resolution Time)
- Impact summary card showing noise reduction, resolution time, confidence score
- Data sources and data types configuration display
- Correlation conditions summary (time window, threshold, pattern)
- **Version History** section:
  - Collapsible list of all rule versions
  - Shows version number, timestamp, editor name, changes description
  - Metrics for each version (matches, accuracy, noise reduction)
  - "Current" badge on latest version
  - "Restore" button for previous versions
- Sticky footer with Close and Edit buttons
- **Edit button** opens RuleCreate in nested 85vw modal with pre-filled data

**Modal Behavior System**:
- **Base modals**: 90vw width, z-index 40 (backdrop) / 50 (content)
- **Nested modals**: 85vw width, z-index 60 (backdrop) / 70 (content)
- Nested modals maintain context by showing previous modal behind
- All modals flush from top to bottom of screen
- Sticky footers for CTAs

**Dialog Component Updates** (`src/components/ui/dialog.jsx`):
- Added `nested` prop for z-index management
- Backdrop z-index: 60 for nested, 40 for base
- Container z-index: 70 for nested, 50 for base
- DialogContent accepts `nested` prop and `width` prop

**RuleCreate Component Updates** (`src/pages/RuleCreate.jsx`):
- Added `existingRule` prop for edit mode
- Pre-fills all form data when existingRule is provided
- Skips step 1 (template selection) when editing
- Pre-selects sources, data types, and conditions from existing rule
- Works in both standalone page and modal contexts

**Rules Page Updates** (`src/pages/Rules.jsx`):
- Rule cards now clickable (opens detail modal)
- Added state management for detail modal
- Toggle and edit buttons use stopPropagation to prevent card click
- Detail modal opens at 90vw width

**Mock Data Extensions** (`src/data/mockData.js`):
- Added `ruleVersionHistory` object with version data for rule-1 and rule-2
- Each version includes:
  - Version number, timestamp, editor name
  - Changes description
  - Configuration snapshot (timeWindow, threshold, pattern)
  - Performance metrics (matchCount, accuracy, noiseReduction)
- Helper function: `getRuleDetail(ruleId)` returns rule with version history
- **Bug fix**: Added missing `daysAgo()` helper function (was causing blank screen)

**Key Design Decisions**:
- Nested modals at 85% width prevent loss of context
- Version history collapsed by default to reduce visual clutter
- Current version highlighted with blue accent
- Edit flow preserves all rule data for seamless updates
- Modal z-index system ensures proper stacking

**Critical Bug Fix**:
- Initial implementation caused blank screen due to missing `daysAgo()` helper
- Added `const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);`
- Bug prevented entire app from loading (ReferenceError in mockData.js)

---

## Previous Updates (Feb 12, 2026 - Session 7)

**Major Features Added:**

### 1. Correlation Drill-Down with Topological Map ✨
Created comprehensive drill-down pages for correlations with visual service dependency mapping.

**CorrelationDetail Page** (`src/pages/CorrelationDetail.jsx`) (NEW):
- Header with severity, confidence, and back navigation
- Correlation summary card
- **Impact Topology** section with ServiceTopology component
- Timeline & Signals side-by-side layout
- Related cluster quick-link
- Breadcrumbs showing navigation trail

**ServiceTopology Component** (`src/components/ServiceTopology.jsx`) (NEW):
- 3D isometric node design with shadows and glassmorphism
- Type-based node styling (service=cyan, database=purple, external=blue, worker=cyan, gateway=cyan)
- Status-based coloring (critical, high, medium, healthy)
- Layer-based vertical layout with dynamic spacing
- SVG connections with arrows and labels
- Edge point calculation to prevent arrow overlap
- Interactive tooltips on hover (solid background, grey border)
- Alert count badges on nodes
- Metrics display under each node
- Legend showing status colors and connection types

**Navigation Changes**:
- Correlations page now navigates to detail pages (removed inline expansion)
- Click any correlation row → `/correlations/:id`

**Mock Data Extensions**:
- Added `correlationDetails` object with topology data for corr-1, corr-2, corr-3
- Each correlation includes:
  - Nodes array with layers, status, alert counts, metrics
  - Connections array with types (trigger, flow, dependency), status (critical, impacted, normal)
  - Full timeline of events
  - Detailed signal information with metadata
  - Related cluster information
- Helper function: `getCorrelationDetail(id)`

### 2. Topology Map Visual Design 🎨
Implemented modern 3D isometric design with extensive UI/UX refinements:

**Visual Features**:
- **3D Isometric Nodes**: Rounded squares (72px) with shadow layers for depth
- **Glassmorphism**: Backdrop blur effect on node backgrounds
- **Type-Based Colors**: Database=purple, Services=cyan, External=blue
- **Status-Based Styling**: Critical nodes pulse with red glow, healthy nodes at 50% opacity
- **Connection Styling**: Thinner lines (1.5-2px), smaller arrows, dashed for dependencies
- **Tooltips**: Solid dark background, grey border, positioned to the right of nodes
- **Badge Design**: Smaller alert badges (w-5 h-5), improved metrics badges with better contrast

**Layout & Spacing**:
- Vertical layer-based positioning (200px per layer)
- 10% horizontal margins with better node distribution
- Increased vertical spacing from 150px to 200px
- Reduced node size from 80px to 72px for more room
- Gap of 3 between node and label
- Dynamic container height based on layer count

**Technical Improvements**:
- **Edge Point Calculation**: Arrows connect at box edges, not centers
  - Uses trigonometry (atan2, cos, sin) to calculate angles
  - Accounts for node size (72px) + padding (4px)
  - Prevents arrow overlap with nodes
- **Z-Index Management**: SVG at 1, nodes at 10, tooltips at 9999
- **Responsive Positioning**: Percentage-based layout adapts to container width
- **Connection Labels**: Only shown on critical connections to reduce clutter

**File Updates**:
- `src/components/ServiceTopology.jsx` (NEW) - Topological map component
- `src/pages/CorrelationDetail.jsx` (NEW) - Correlation drill-down page
- `src/pages/Correlations.jsx` - Changed to navigation instead of inline expansion
- `src/data/mockData.js` - Added correlationDetails with topology data
- `src/App.jsx` - Added `/correlations/:id` route

**Key Design Decisions**:
- Tooltips appear to the right (not below) to prevent overlap with other elements
- Solid backgrounds (not semi-transparent) for better contrast
- Grey borders instead of accent colors for calmer UI
- Only critical connections show labels to reduce visual noise
- Layer-based vertical layout for clear dependency flow

---

## Previous Updates (Feb 11, 2026 - Session 4)

**Major Features Added:**

### 1. Actionable Insights System ✨
Created a comprehensive insight panel component that provides "heatwave warning" level intelligence - not just symptoms but root cause, impact, and recommended actions.

**InsightPanel Component** (`src/components/InsightPanel.jsx`):
- Dual-tone messaging: Business explanation + technical details
- Three-level intelligence:
  - **Root Cause** (The "Why"): Business explanation, technical details, supporting evidence
  - **Impact Assessment** (The "So What"): Business impact + shock-value metrics
  - **Recommended Actions** (The "Now What"): Priority-coded actions (🔴 immediate, 🟡 short-term, 🟢 long-term)
- Expandable/collapsible (collapsed by default)
- Interactive action buttons for immediate remediation
- Severity-coded styling (critical=red, high=orange, medium=yellow)
- **Dashboard-specific behavior**: Clickable insight card that navigates to detailed cluster

**Insight Placement**:
- **Dashboard**: Clickable insight at top, shows impact metrics immediately, clicking navigates to cluster-1
- **Cluster Detail Pages**: Expandable insight with full root cause analysis and actions
- **Pattern Detail Pages**: Expandable insight with pattern-specific guidance
- **Activity Detail Pages**: Expandable insight for critical/high severity only (not info/success)

**Key Design Decision**: Only show insights for errors and warnings (critical, high, medium) - NOT for info or success events. This keeps focus on problems that need attention.

**Example Insights**:
```javascript
{
  severity: 'critical',
  confidence: 94,
  title: 'Code Defect Causing Payment System Outage',
  summary: 'A recently deployed code change introduced a critical bug...',
  technicalSummary: 'NullPointerException in PaymentProcessor.processPayment() line 247',
  impact: {
    business: 'Zero successful payment transactions, complete revenue stoppage',
    metrics: [
      { label: 'Failed Transactions', value: '3,400', critical: true },
      { label: 'Revenue Loss', value: '$45K/hr', critical: true },
      { label: 'Success Rate', value: '0%', critical: true }
    ]
  },
  actions: [
    { priority: 'immediate', description: 'Emergency rollback to v2.3.0', actionable: true }
  ]
}
```

### 2. Activity Detail Pages ✨
Added drill-down views for Recent Activity items (`/activity/:id`):
- **ActivityDetail Page** with context-aware content for each activity type
- Shows timeline, correlated signals, matched conditions, executed actions
- Type-specific layouts:
  - **Correlation detected**: Shows correlated signals, trigger conditions
  - **Cluster updated**: Shows what changed, new signals added
  - **Rule triggered**: Shows rule definition, matched conditions, actions executed
  - **Correlation resolved**: Shows resolution summary, impact metrics, duration
- Full metrics dashboard with 4 key metric cards
- Related cluster quick-link button

### 3. Context-Aware Breadcrumb Navigation ✨
Implemented smart breadcrumbs that show full navigation trail:
- **TopBar Component** enhanced with clickable breadcrumbs
- Supports both strings and `{ label, path }` objects
- **Context-aware trail**: Pattern → Cluster shows "Alert Correlation > Dashboard > Pattern: Spike > Cluster: Deployment"
- Uses React Router's `location.state` to pass navigation context
- 30-character truncation for long labels
- Hover effects and visual hierarchy

**Navigation Patterns**:
```javascript
// Pattern Detail passes context when navigating to cluster
navigate(`/clusters/${cluster.id}`, {
  state: {
    fromPattern: {
      id: pattern.id,
      type: pattern.type,
      label: `Pattern: ${patternTypeLabels[pattern.type]}`
    }
  }
});

// Cluster Detail checks for context and builds appropriate breadcrumbs
const fromPattern = location.state?.fromPattern;
const breadcrumbs = fromPattern ? [
  { label: 'Alert Correlation', path: '/' },
  { label: 'Dashboard', path: '/' },
  { label: fromPattern.label, path: `/patterns/${fromPattern.id}` },
  { label: `Cluster: ${categoryLabels[cluster.category]}`, path: null }
] : [...default breadcrumbs];
```

### 4. Enhanced Mock Data
Extended `src/data/mockData.js` with:
- **Insight data** for dashboard, 2 patterns, 4 clusters, 2 activities (critical/high only)
- **Activity details** with type-specific information
- **Helper function**: `getInsight(key)` to retrieve insights by page/entity ID

**File Updates**:
- `src/components/InsightPanel.jsx` (NEW) - Reusable insight component
- `src/pages/ActivityDetail.jsx` (NEW) - Activity drill-down page
- `src/pages/Home.jsx` - Added clickable dashboard insight
- `src/pages/ClusterDetail.jsx` - Added expandable insight panel
- `src/pages/PatternDetail.jsx` - Added expandable insight panel
- `src/components/TopBar.jsx` - Enhanced with clickable breadcrumbs
- `src/data/mockData.js` - Added insights and activity details
- `src/App.jsx` - Added `/activity/:id` route

---

## Previous Updates (Feb 11, 2026 - Session 3)

**New Detail Pages Added:**
1. **Cluster Detail Page** (`/clusters/:id`) ✅
   - Unified timeline showing alerts, issues, events chronologically
   - Grouped signal inventory by type (deployment, latency, errors, infrastructure)
   - Primary explanatory dimensions with confidence scores
   - IRCA root cause analysis context
   - Affected entities list with environment and region
   - User actions (Unlink, Refine Rule, Mark as Noisy)

2. **Pattern Detail Page** (`/patterns/:id`) ✅
   - 7-day trend chart showing pattern evolution vs baseline
   - Distribution breakdown (by service, environment, region)
   - Associated impact clusters (clickable to drill deeper)
   - Detection history timeline
   - Coverage metrics and week-over-week changes
   - Pattern type explanations

**Navigation Updates:**
- ClusterCard now clickable → navigates to `/clusters/:id`
- PatternCard now clickable → navigates to `/patterns/:id`
- Both detail pages have "Back to Dashboard" navigation
- Cluster cards within Pattern Detail are clickable

**Mock Data Extensions:**
- Added `clusterDetails` with timeline, signal groups, dimensions, IRCA context
- Added `patternDetails` with trends, distributions, associated clusters
- Helper functions: `getClusterDetail()`, `getPatternDetail()`

## Previous Updates (Feb 10, 2026 - Session 2)

**Layout Changes:**
1. **Correlation Patterns**: Changed from 2-column to **4-column single row** layout
2. **Recent Activity**: Moved from right panel to **main body** (positioned between Correlation Patterns and Impact Clusters)
3. **Card Cleanup**: Fixed all card spacing and overflow issues
   - Removed fixed heights that caused content overlap
   - Natural spacing with consistent `mb-3` margins
   - Service tags limited to 2 max to prevent overflow
   - Chart heights reduced to 60px for better proportions
   - All content stays within card boundaries with proper flex constraints

**Homepage Section Order (Updated):**
1. Correlation Patterns (4 cards in single row)
2. Recent Activity (full-width card in main body) ← **Moved from right panel**
3. Impact Clusters (2-column grid)

**Right Panel Now Contains:**
- Top Affected Services
- Quick Stats
- (Recent Activity removed from here)

## Problem Statement

Modern production systems emit alerts, issues, and events from multiple sources (applications, infrastructure, cloud services, CI/CD, third-party tools). A single failure generates dozens of signals across different domains, forcing engineers to manually reconstruct what's related.

**Current Industry Approaches (Both Fail):**
1. Manual configuration: "Tell us how to correlate"
2. Black-box automation: "Trust us, we'll suppress things"

**New Relic's Solution:**
A sense-making layer that shows insight first, earns trust, and progressively enables automation.

## Architecture & Design Decisions

### Information Architecture (9 Routes + 2 Modal Views)

1. **Homepage/Dashboard** (`/`)
   - **Team Selector**: Dropdown at top to switch between teams (Platform, Payments, Checkout, Infrastructure)
   - **Section 1 - Patterns That Matter**: 4 explanatory dimension cards showing dominant signals (Zone 1)
   - **Section 2 - Where to Act**: 2-column grid of 4 impact clusters with blast radius, confidence, persistence (Zone 3)
   - **Section 3 - Correlation Health & Trust** (Combined):
     - **Subsection 3a - What's New or Changing**: 3 emerging pattern cards with baseline comparison (Zone 2)
     - **Subsection 3b - System Performance**: Health metrics panel (noise reduction, coverage, manual edits, rule accuracy) (Zone 4)
   - **Recent Activity**: Moved to bottom as reference section
   - **Right panel**: Top affected services and quick stats
   - Purpose: Insight-first correlation dashboard with team-centric scope

2. **Correlations Page** (`/correlations`)
   - Full list of all correlations with filtering
   - Table view with severity, signals, confidence, rule, timestamp
   - Click any row to navigate to detail page
   - Purpose: Detailed inspection and trust-building

3. **Correlation Detail Page** (`/correlations/:id`)
   - Header with severity, confidence, back navigation
   - Correlation summary card
   - **Impact Topology** section showing service dependency map with:
     - 3D isometric nodes (services, databases, external systems)
     - Status-based coloring (critical, high, medium, healthy)
     - Alert count badges on affected nodes
     - SVG connections showing impact flow
     - Interactive tooltips with node details
   - Timeline & Signals side-by-side view
   - Related cluster quick-link
   - Purpose: Visualize how issues propagate through service dependencies

4. **Rules Page** (`/rules`)
   - List of active correlation rules with clickable cards
   - Enable/disable toggles (user control)
   - Performance metrics (accuracy, match count)
   - Click rule card → Opens detail modal (90vw side-sliding)
   - Purpose: Show users HOW correlation works and give them control

5. **Rule Detail Modal** (Modal, not route)
   - Side-sliding modal (90vw width)
   - Performance metrics (matches, accuracy, noise reduction, resolution time)
   - Impact summary with confidence scores
   - Data sources and data types configuration
   - Correlation conditions display
   - **Version History**: Collapsible list with restore functionality
   - Edit button opens RuleCreate in nested modal (85vw)
   - Purpose: Inspect rule configuration and track changes over time

6. **Cluster Detail Page** (`/clusters/:id`)
   - Header with severity, status, confidence
   - Key metrics: issues, alerts, services, confidence %
   - Unified timeline (visual chronological view of all events)
   - Grouped signal inventory (organized by type)
   - Primary explanatory dimensions with confidence bars
   - IRCA root cause analysis context
   - Affected entities list
   - User actions panel
   - Purpose: Deep dive into a specific impact cluster

7. **Pattern Detail Page (Zone 1)** (`/dimensions/:id`)
   - Header with pattern type, severity
   - Actionable insight panel (expandable, shows root cause + actions)
   - Key metrics: count, coverage %, affected services, WoW change
   - 7-day trend chart (pattern vs baseline)
   - Distribution breakdown (service, environment, region)
   - Associated impact clusters (clickable)
   - Detection history timeline
   - Affected services list
   - Purpose: Understand explanatory dimension patterns and related clusters
   - **Note**: Shows WHY issues are correlated (dominance, coverage)

8. **Emerging Pattern Detail Page (Zone 2)** (`/emerging-patterns/:id`) ✨ NEW
   - Header with pattern type, severity, change magnitude badge
   - **Prominent Baseline Comparison**: Before/after metrics with visual change indicator
   - Key metrics: confidence, impacted services, correlated clusters, stability trend
   - Pattern Emergence Timeline: Area chart showing evolution vs baseline over 7 days
   - Business Context & Impact Assessment with estimated impact metrics
   - Recommended Actions: Priority-coded (immediate, short-term, long-term)
   - Correlated Clusters list (clickable to drill into clusters)
   - Detection Events timeline showing pattern detection milestones
   - Impacted Services badge list
   - Purpose: Understand WHAT CHANGED and temporal pattern evolution
   - **Note**: Shows baseline comparison, change significance, emergence story

9. **Activity Detail Page** (`/activity/:id`)
   - Header with status, severity, type badges
   - Actionable insight panel (for critical/high severity only)
   - Key metrics: detected time, affected services, type-specific metrics
   - Full timeline of activity events
   - Type-specific content:
     - Correlation: Correlated signals, trigger conditions
     - Cluster update: Changes made, new signals added
     - Rule trigger: Rule definition, matched conditions, actions executed
     - Resolved: Resolution summary, impact metrics, resolved signals
   - Related cluster quick-link
   - Affected services and context
   - Purpose: Deep dive into specific activity events

10. **Context-Aware Breadcrumbs** (All Pages)
   - Intelligent breadcrumb trails that adapt to navigation path
   - Clickable breadcrumbs to jump back to any level
   - Pattern → Cluster shows full trail
   - 30-character truncation for long labels
   - Purpose: Never lose context, always know where you are

### Tech Stack Choices

- **React 18 + Vite**: Fast modern setup, good DX
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first styling matching New Relic design system
- **Recharts**: Data visualization (area charts, sparklines)
- **Lucide React**: Icon library
- **Mock data in frontend**: No backend needed for demo/pitch

### Design System (New Relic-Inspired)

**Colors** (from reference screenshots):
```js
background: {
  primary: '#0a0a0a',    // Main background
  secondary: '#111111',  // Card backgrounds
  sidebar: '#1a1a1a',    // Sidebar background
}
accent: {
  blue: '#2563eb',       // Active states, links
  cyan: '#06b6d4',       // Charts
  teal: '#14b8a6',       // Charts
  green: '#10b981',      // Success
  yellow: '#eab308',     // Warning
  orange: '#f97316',     // Warning/error
  red: '#ef4444',        // Critical
}
```

**Layout**:
- Left sidebar: 220px fixed width
- Top bar: 60px height with breadcrumbs and actions
- Right panel: 320px fixed width (contextual)
- Dark theme throughout

**Typography**: Inter font (Google Fonts)

## Data Models

### Team (NEW)
```js
{
  id, name, isDefault
}
```
Teams: platform, payments, checkout, infrastructure

### Explanatory Dimension (Zone 1)
```js
{
  id, name, type, count, coverage, trend, change,
  severity, description, chartData: []
}
```
Types: deployment, latency, error-rate, service

### Emerging Pattern (Zone 2 - NEW)
```js
{
  id, type, title, description, severity, change,
  timestamp, trend, baseline: { period, value }
}
```
Types: new_pattern, coverage_increase, signal_shift

### Impact Cluster (Zone 3 - Enhanced)
```js
{
  id, name, category, issues, alerts, services,
  severity, startTime, status, description,
  chartData: [],
  blastRadius: { services, environments[], regions[], teams[] },
  persistenceSignal: "23 minutes",
  confidence: 94,
  primaryExplanatoryDimensions: ["Deployment", "Error Rate"]
}
```
Categories: deployment, latency, errors, infrastructure

### Correlation Health (Zone 4 - NEW)
```js
{
  noiseReduction: {
    reduction: "-40%",
    currentPeriod: { alertVolume, period },
    previousPeriod: { alertVolume, period },
    suppressedAlerts, consolidationRatio
  },
  correlationCoverage: {
    percentageCorrelated: 74,
    correlatedIssues, totalIssues,
    trend, trendLabel
  },
  humanInterventionSignals: {
    manualEditsThisWeek: 12,
    trend, trendLabel
  },
  rulePerformance: {
    averageAccuracy: 89,
    rulesWithHighConfidence, totalActiveRules,
    topPerformingRule: { name, accuracy, matchCount }
  },
  dataQualityStatus: "good" | "moderate" | "poor"
}
```

### Correlation
```js
{
  id, clusterId, title,
  signals: [{ type, source, message }],
  confidence, rule, timestamp, severity
}
```

### Rule
```js
{
  id, name, description, enabled,
  conditions: { timeWindow, threshold, pattern },
  lastTriggered, matchCount, accuracy, category
}
```

## File Structure

```
src/
├── components/
│   ├── ui/                     # Base UI components
│   │   ├── card.jsx
│   │   ├── badge.jsx
│   │   ├── button.jsx
│   │   ├── input.jsx
│   │   └── dialog.jsx          # Side-sliding modal (80% width, anchored right)
│   ├── Layout.jsx              # Main layout wrapper (3-column: sidebar + main + right panel)
│   ├── Sidebar.jsx             # Left nav (220px) with theme toggle
│   ├── TopBar.jsx              # Breadcrumbs & actions (enhanced with clickable breadcrumbs)
│   ├── RightPanel.jsx          # Top affected services & quick stats
│   ├── TeamSelector.jsx        # ✨ NEW: Team selection dropdown for team-centric scope
│   ├── InsightPanel.jsx        # Actionable insight component (dual-tone, expandable)
│   ├── IRCAModal.jsx           # IRCA full analysis modal (causal chain, traces, evidence)
│   ├── IssueDetailModal.jsx    # Issue detail modal with alert events, NRQL, charts
│   ├── ServiceTopology.jsx     # Topological map visualization (3D isometric nodes, connections)
│   ├── DimensionCard.jsx       # Explanatory dimension card (Zone 1)
│   ├── EmergingPatternCard.jsx # ✨ NEW: Emerging pattern card with baseline comparison (Zone 2)
│   ├── ClusterCard.jsx         # Enhanced cluster card with blast radius, confidence (Zone 3)
│   ├── CorrelationHealthPanel.jsx # ✨ NEW: Health metrics panel (Zone 4)
│   ├── TrendChart.jsx          # Area chart for cards (60px height)
│   ├── SparklineChart.jsx      # Mini line chart for rules
│   └── TimeSeriesChart.jsx     # Line chart component (not currently used on dashboard)
├── pages/
│   ├── Home.jsx                # Dashboard with clickable insight panel
│   ├── Correlations.jsx        # Correlations list (navigates to detail pages)
│   ├── CorrelationDetail.jsx   # Correlation drill-down with topology map
│   ├── Rules.jsx               # Rules management with toggles & clickable cards
│   ├── RuleDetail.jsx          # ✨ NEW: Rule detail modal with version history & edit
│   ├── RuleCreate.jsx          # Rule creation/editing wizard (page or modal mode)
│   ├── ClusterDetail.jsx       # Cluster drill-down with insight panel
│   ├── PatternDetail.jsx       # Pattern drill-down with insight panel
│   └── ActivityDetail.jsx      # Activity drill-down with type-specific content
├── contexts/
│   └── ThemeContext.jsx        # ✨ NEW: Theme management context (dark/light mode toggle)
├── data/
│   └── mockData.js             # All mock data + insights + helper functions
└── lib/
    └── utils.js                # cn() utility for className merging
```

## Key Implementation Notes

### Mock Data Location
All mock data is in `src/data/mockData.js`:
- **4 teams** (Platform, Payments, Checkout, Infrastructure) with default selection
- 4 explanatory dimensions (correlation patterns)
- **3 emerging patterns** (new_pattern, coverage_increase, signal_shift) with baseline comparison
- **4 impact clusters** (enhanced with blastRadius, persistenceSignal, confidence, primaryExplanatoryDimensions)
- Detailed cluster data (timelines, signal groups, dimensions, IRCA context)
- 6 detailed correlations
- **Correlation details** with topology data for corr-1, corr-2, corr-3 (nodes, connections, timelines)
- 7 correlation rules
- **Rule version history** for rule-1 and rule-2 (version number, timestamp, editor, changes, metrics)
- 4 recent activity items (with detailed activity data)
- Top affected services
- **correlationHealth** object with complete metrics (noiseReduction, correlationCoverage, humanInterventionSignals, rulePerformance, dataQualityStatus)
- **Insights data** for dashboard, patterns, clusters, activities
- **IRCA analysis data** for cluster-1 and cluster-2 (causal chains, traces, evidence, actions)
- Helper functions: `getClusterDetail()`, `getPatternDetail()`, `getActivityDetail()`, `getCorrelationDetail()`, `getRuleDetail()`, `getInsight()`, `getIRCAAnalysis()`
- Time helper functions: `hoursAgo()`, `minutesAgo()`, `daysAgo()`, `formatRelativeTime()`

### Tailwind Configuration
Custom colors defined in `tailwind.config.js` under `theme.extend.colors`.
Dark mode is set as default (class-based).

### Router Setup
React Router configured in `App.jsx` with 9 routes:
- `/` - Dashboard (Home)
- `/correlations` - Correlations list
- `/correlations/:id` - Correlation detail with topology map
- `/rules` - Rules management (opens detail modals)
- `/rules/create` - Rule creation wizard
- `/clusters/:id` - Cluster detail
- `/dimensions/:id` - Pattern detail (Zone 1 - Explanatory Dimensions)
- `/emerging-patterns/:id` - Emerging pattern detail (Zone 2 - What's New or Changing) ✨ NEW
- `/activity/:id` - Activity detail

**Notes**:
- Rule detail view is modal-based (not a route), triggered by clicking rule cards on `/rules` page
- Zone 1 patterns (`/dimensions/:id`) focus on WHY issues are correlated (dominance, coverage)
- Zone 2 patterns (`/emerging-patterns/:id`) focus on WHAT CHANGED (baseline comparison, temporal evolution)

### Charts
- **TrendChart.jsx**: Area charts with gradient fills, used in PatternCard and ClusterCard (60px height)
- **SparklineChart.jsx**: Tiny line charts for inline metrics on Rules page
- **TimeSeriesChart.jsx**: Multi-line chart component (created but not currently used on dashboard)
- All use Recharts library

### Card Layout Best Practices
**Important: Avoid fixed heights on cards to prevent overflow issues**

**PatternCard:**
- Natural spacing with `mb-3` between sections
- Service badges limited to 2 max (`slice(0, 2)`) to prevent wrapping
- Chart height: 60px
- Footer uses `gap-3` and proper flex constraints (`min-w-0`, `flex-shrink-0`)
- Text truncation: `line-clamp-1` for title, `line-clamp-2` for description

**ClusterCard:**
- Consistent `mb-3` spacing throughout
- Large metric numbers with `leading-none` for proper alignment
- Chart height: 60px
- Footer button uses `flex-shrink-0` to prevent text wrapping
- All content stays within card boundaries

### State Management
- Rules page: Local state for enable/disable toggles
- Correlations page: Local state for search and row expansion
- No global state management needed (all data is static mock data)

## Visual Features & Interactions

### Implemented
- ✅ Severity dots (red/orange/yellow/green)
- ✅ Status badges with colored backgrounds
- ✅ Animated pulse on "active" status
- ✅ Hover effects on cards (border color change)
- ✅ Expandable table rows on Correlations page
- ✅ Toggle switches for rules
- ✅ Search filtering on Correlations page
- ✅ Mini charts in cards (area charts with gradient fills)
- ✅ Confidence score bars with percentage display
- ✅ Relative time formatting ("23m ago")
- ✅ Recent Activity section with severity-coded icons
- ✅ 4-column single-row layout for Correlation Patterns
- ✅ Clean card layouts with no overflow or spacing issues
- ✅ **Actionable insights with dual-tone messaging** (business + technical)
- ✅ **Impact metrics with "shock value"** (revenue loss, failed transactions)
- ✅ **Interactive action buttons** (rollback, failover, escalate)
- ✅ **Context-aware breadcrumbs** showing full navigation trail
- ✅ **Clickable drill-down navigation** (cards → detail pages → related entities)
- ✅ **Three-level intelligence** (Why, So What, Now What)
- ✅ **Priority-coded actions** (🔴 immediate, 🟡 short-term, 🟢 long-term)
- ✅ **Accessible text colors** (improved contrast throughout)
- ✅ **Softer accent colors** (reduced visual intensity)
- ✅ **Filled badge design system** (consistent across all pages)
- ✅ **Calm insight card styling** (neutral backgrounds, severity via icons)
- ✅ **IRCA Full Analysis Modal** (side-sliding 80% width, comprehensive root cause details)
- ✅ **Donut chart visualizations** (Pattern Distribution Breakdown, 3 categories side-by-side)
- ✅ **Topological map visualization** (3D isometric nodes, service dependencies, impact flow)
- ✅ **Edge-precise arrow connections** (trigonometry-based calculations for clean connections)
- ✅ **Interactive node tooltips** (solid background, positioned to side to prevent overlap)
- ✅ **Rule detail modal with version history** (90vw side-sliding, collapsible history, restore functionality)
- ✅ **Nested modal system** (85vw for edit modal, maintains context with z-index management)
- ✅ **Rule editing flow** (RuleCreate component works in both page and modal contexts)
- ✅ **Dark/Light mode toggle** (theme switcher in sidebar, CSS variables, localStorage persistence)
- ✅ **Theme-aware components** (all components work in both light and dark modes)
- ✅ **4-Zone Landing Page Structure** (PRD-aligned insight-first dashboard)
- ✅ **Team-centric scope** (team selector dropdown for scoping insights by team)
- ✅ **Emerging patterns with baseline comparison** (7-day rolling baseline, ±20% threshold detection)
- ✅ **Enhanced cluster cards** (blast radius, persistence signals, confidence scores, key dimensions)
- ✅ **Comprehensive health metrics** (noise reduction, coverage, human effort, rule performance)
- ✅ **Clean section headings** (removed "Zone" prefixes for professional appearance)
- ✅ **Consolidated health section** (emerging patterns + system performance in unified section)

### Not Implemented (Future Enhancements)
- Advanced filtering (dropdowns work but don't filter)
- Real-time updates
- Service dependency graph
- Timeline view
- Export functionality
- Authentication

## Running the Application

**Local Development:**
```bash
cd alert-correlation-demo
npm install              # If not done already
npm run dev             # Start dev server at http://localhost:5173/
```

**Production Deployment (Vercel):**

1. **GitHub Repository**: https://github.com/SpookyGoose94/Correlation-demo.git
2. **Deployment Steps**:
   - Go to https://vercel.com/
   - Click "Add New..." → "Project"
   - Connect your GitHub account if needed
   - Select `SpookyGoose94/Correlation-demo` repository
   - Configure build settings:
     - Framework Preset: **Vite**
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`
   - Click "Deploy"
3. **Live URL**: Your app will be deployed at `https://correlation-demo.vercel.app` (or similar)
4. **Automatic Deployments**: Every push to `main` branch will trigger a new deployment

## Design Principles Applied

1. **Clarity First**: Insights shown prominently before controls
2. **Build Trust**: Confidence scores, rule names, signal breakdowns visible
3. **Progressive Disclosure**: High-level → detailed (expandable rows, drill-down pages)
4. **Visual Hierarchy**: Color, size, spacing guide attention
5. **Data-Dense but Scannable**: Lots of info but easy to parse
6. **Match New Relic's Visual Language**: Consistent with reference screenshots
7. **Actionable Intelligence**: "Heatwave warning" not just "temperature rising" - root cause + impact + actions
8. **Dual Audiences**: Business language (primary) + technical details (secondary) in all insights
9. **Shock Value**: Impact metrics visible immediately to grab attention ($45K/hr, 3,400 failed transactions)
10. **Contextual Navigation**: Breadcrumbs show full trail, never lose context
11. **Calm & Accessible Design**: Softer colors, improved text contrast, neutral backgrounds - let content and structure communicate importance rather than visual loudness

## Key Design Patterns Established

### Insight Panel Pattern
**Purpose**: Transform observability data into actionable intelligence

**Structure**:
```
[Icon] Title                           [Confidence Badge]
Business summary...
Technical: code-level details...

[Impact Metrics Grid - Always Visible on Dashboard]
┌─────────────┬─────────────┬─────────────┐
│ Metric 1    │ Metric 2    │ Metric 3    │
│ VALUE 🔴    │ VALUE 🔴    │ VALUE       │
└─────────────┴─────────────┴─────────────┘

[Expand/Collapse Toggle]

[When Expanded:]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Root Cause (The "Why")
  - Business explanation
  - Technical details
  - Evidence badges

• Impact Assessment (The "So What")
  - Business impact description

• Recommended Actions (The "Now What")
  🔴 Immediate: [Action with button]
  🟡 Short-term: [Action]
  🟢 Long-term: [Action]
```

**Usage Rules**:
- Dashboard: Clickable, impact metrics always visible, navigates to detail
- Detail pages: Expandable, collapsed by default
- Only show for critical/high/medium severity (NOT info/success)
- Always include confidence percentage
- Interactive buttons only for immediate actions

### Navigation Context Pattern
**Purpose**: Preserve navigation trail across drill-downs

**Implementation**:
```javascript
// Passing context forward
navigate('/target', {
  state: {
    fromSource: {
      id: 'source-id',
      type: 'source-type',
      label: 'Display Label'
    }
  }
});

// Receiving and using context
const location = useLocation();
const fromSource = location.state?.fromSource;

const breadcrumbs = fromSource ? [
  ...baseBreadcrumbs,
  { label: fromSource.label, path: `/sources/${fromSource.id}` },
  { label: 'Current Page', path: null }
] : [...baseBreadcrumbs, { label: 'Current Page', path: null }];
```

### Dual-Tone Messaging Pattern
**Purpose**: Serve both business and technical audiences

**Format**:
```
Primary (Business): "Payment processing is failing, causing revenue loss"
Secondary (Technical): "NullPointerException in PaymentProcessor.processPayment() line 247"
```

**Rules**:
- Business first (larger text, `text-text-primary`)
- Technical second (smaller, mono font, `text-text-muted`)
- Technical details optional but highly valuable
- Use concrete business metrics (revenue, users, transactions)

### Badge Design Pattern
**Purpose**: Consistent visual language for status, severity, and categorization

**Implementation**:
```javascript
// Always use filled backgrounds, never borders
<Badge variant="secondary" className="text-xs">neutral content</Badge>

// For severity/status badges with color
<Badge
  variant="secondary"
  style={{
    backgroundColor: `${color}20`,  // 20% opacity
    color: color
  }}
>
  {severity}
</Badge>
```

**Rules**:
- Always use filled backgrounds (never `variant="outline"` for severity)
- Use `variant="secondary"` for neutral content (e.g., service names, evidence tags)
- Use colored fills with 20% opacity for severity/status
- Semantic variants available: default (blue), success (green), warning (yellow), destructive (red), info (cyan)

## Important Context for Future Work

### If Asked to Add Features:
- All data is in `mockData.js` - start there
- New pages: Add to `pages/`, add route in `App.jsx`, add to `Sidebar.jsx`
- New UI components: Follow shadcn/ui patterns in `components/ui/`
- Charts: Use Recharts, match existing TrendChart/SparklineChart patterns

### If Asked About Layout Changes:
**Current Homepage Layout (as of Mar 9, 2026):**
- Team Selector: Dropdown at top for team-centric scope
- Patterns That Matter: 4-column grid (`grid-cols-4`) of explanatory dimensions
- Where to Act: 2-column grid (`grid-cols-2`) of enhanced impact clusters
- Correlation Health & Trust (Combined section):
  - What's New or Changing: 3-column grid (`grid-cols-3`) of emerging patterns
  - System Performance: Full-width health metrics panel
- Recent Activity: Full-width card at bottom (moved from between sections)
- Right Panel: Top Affected Services + Quick Stats

**Card Design Pattern:**
- Use natural spacing (`mb-3`) NOT fixed heights
- Limit content (e.g., max 2 service badges) to prevent overflow
- Use flex constraints: `min-w-0`, `flex-shrink-0`, `whitespace-nowrap`
- Text truncation: `line-clamp-1` or `line-clamp-2`
- Chart heights: 60px standard

### If Asked About Colors/Styling:
- All custom colors in `tailwind.config.js` - **Updated Feb 11 with softer palette**
- **Text colors** for accessibility:
  - Primary: `#f3f4f6` (gray-100)
  - Secondary: `#d1d5db` (gray-300)
  - Muted: `#9ca3af` (gray-400)
- **Accent colors** (softer as of Session 5):
  - Red: `#f87171`, Orange: `#fb923c`, Yellow: `#fbbf24`
  - Green: `#34d399`, Cyan: `#22d3ee`, Blue: `#60a5fa`, Teal: `#2dd4bf`
- **Badge pattern**: Always use filled backgrounds (`bg-zinc-800` or colored with 20% opacity)
- **Insight cards**: Neutral background (`bg-zinc-900/90`) with subtle blue border
- Use `cn()` utility from `lib/utils.js` for conditional classes
- Follow existing pattern: dark backgrounds, subtle borders, colored accents
- Spacing: Use `mb-3` (12px) for consistent section gaps within cards
- Gaps: Use `gap-3` or `gap-4` between flex items

### If Asked to Make it Production-Ready:
Would need:
- Backend API integration
- Real-time WebSocket for updates
- Authentication/authorization
- Error handling and loading states
- Performance optimization (virtualization for large lists)
- Unit and integration tests
- Accessibility improvements (ARIA labels, keyboard nav)
- Analytics tracking

## User Intent & Use Case

**Primary Use Case**: Pitching the alert correlation vision to stakeholders

**Target Audience**:
- Internal New Relic teams
- Product managers
- Potential customers
- Executives

**Demo Flow**:
1. Start on Dashboard → Show the 4-zone structure:
   - **Team Selector**: Switch between teams to show team-centric scope
   - **Zone 1 - Patterns That Matter**: 4 explanatory dimensions showing what drives failures
   - **Zone 2 - Where to Act**: Enhanced impact clusters with blast radius, confidence, persistence
   - **Zone 3 - Correlation Health & Trust**:
     - What's New or Changing: 3 emerging patterns with baseline comparison
     - System Performance: Health metrics (noise reduction -40%, coverage 74%, etc.)
   - Recent Activity at bottom showing real-time detections
   - Right panel with top affected services
2. Navigate to Correlations → Show detailed inspection and trust-building:
   - Drill-down to correlation detail with topology visualization
   - Confidence scores and rule attribution
3. Navigate to Rules → Show transparency and user control:
   - Enable/disable toggles
   - Performance metrics (accuracy, match counts)
   - Rule detail modals with version history
4. Emphasize: "Insight-first correlation - shows value immediately, earns trust, then enables automation"

## Known Issues / Limitations

- **Mock Data Only**: All timestamps are relative to page load
- **No Persistence**: Toggling rules doesn't persist across refresh
- **Filter Dropdowns**: Shown but not fully functional (only search works)
- **No Error States**: Assumes all data loads successfully
- **Not Responsive**: Optimized for desktop (1920x1080+), mobile needs work

## Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.28.1",
  "recharts": "^2.15.0",
  "lucide-react": "^0.469.0",
  "tailwindcss": "^3.4.17",
  "clsx": "^2.1.1",
  "tailwind-merge": "^2.7.0"
}
```

All dependencies installed and working as of February 2026.

## Session Notes

### Session 1 - Initial Build
**Built by**: Claude (Sonnet 4.5)
**Date**: February 10, 2026
**Time to build**: ~1 hour
**Lines of code**: ~2,500 lines (components + data)
**Reference Screenshots Provided**: 3 New Relic UI screenshots showing dark theme, left sidebar, charts, and data tables. Design system extracted from these.

### Session 2 - Layout Refinements
**Date**: February 10, 2026 (same day, continued session)
**Changes Made**:
- Restructured homepage layout (4-column patterns, moved Recent Activity to main body)
- Fixed card overflow and spacing issues
- Cleaned up PatternCard and ClusterCard components
- Added TimeSeriesChart component (available but not currently displayed)
- Updated all documentation to reflect layout changes
**Key Learning**: Avoid fixed heights on cards - use natural spacing with proper flex constraints instead

### Session 3 - Drill-Down Detail Pages
**Date**: February 11, 2026
**Changes Made**:
- Created ClusterDetail page with unified timeline and signal inventory
- Created PatternDetail page with trend charts and distribution breakdowns
- Made cards clickable with navigation to detail pages
- Extended mock data with detailed cluster and pattern information
- Context-aware breadcrumbs showing navigation trail
**Key Learning**: Use React Router's location.state for navigation context

### Session 4 - Actionable Insights System
**Date**: February 11, 2026 (continued session)
**Changes Made**:
- Created InsightPanel component with three-level intelligence
- Implemented dual-tone messaging (business + technical)
- Added impact metrics that show immediately (shock value)
- Created ActivityDetail page with type-specific content
- Made insights expandable (collapsed by default)
- Dashboard insight clickable (navigates to cluster)
- Only show insights for critical/high severity (not info/success)
**Key Learning**: Weather analogy - not just "temperature rising" but "heatwave imminent, drink water"

### Session 5 - Visual Refinement & Accessibility
**Date**: February 11, 2026 (continued session)
**Changes Made**:
- **Insight Card Styling**: Toned down severity-based backgrounds to neutral `bg-zinc-900/90` with subtle blue border
- **Text Accessibility**: Updated all text colors in `tailwind.config.js` for better readability:
  - Primary: `#f3f4f6` (lighter gray-100)
  - Secondary: `#d1d5db` (lighter gray-300)
  - Muted: `#9ca3af` (gray-400)
- **Softer Accent Colors**: Reduced intensity of all accent colors in tailwind config:
  - Red (critical): `#ef4444` → `#f87171`
  - Orange (high): `#f97316` → `#fb923c`
  - Yellow (warning): `#eab308` → `#fbbf24`
  - Green: `#10b981` → `#34d399`
  - Cyan: `#06b6d4` → `#22d3ee`
  - Blue: `#2563eb` → `#60a5fa`
  - Teal: `#14b8a6` → `#2dd4bf`
- **Badge Design System**: Changed all badges from bordered to filled backgrounds
  - Updated `badge.jsx` component to use `bg-zinc-800` for outline/secondary variants
  - Updated all severity badges to use `variant="secondary"` with filled colored backgrounds
  - Applied consistently across: InsightPanel, PatternCard, ClusterCard, PatternDetail, ClusterDetail, ActivityDetail
- **Color Consistency**: Updated all hex color values across all components to use new softer palette
**Key Learning**: Calm, accessible UI > loud severity colors. Let icons and badges communicate severity, not entire card backgrounds

### Session 6 - IRCA Modal & Visualization Improvements
**Date**: February 11, 2026 (continued session)
**Changes Made**:

#### 1. IRCA Full Analysis Modal ✨
Implemented comprehensive side-sliding modal for detailed root cause analysis:
- **Dialog Component** (`src/components/ui/dialog.jsx`) (NEW):
  - Side-sliding modal anchored to top-right
  - Takes 80% of screen width as per New Relic design patterns
  - Smooth slide-in animation from right
  - Backdrop overlay with click-to-close
  - Body scroll lock when open

- **IRCAModal Component** (`src/components/IRCAModal.jsx`) (NEW):
  - **Summary Section**: Business + technical explanation with confidence badge
  - **Causal Chain**: Step-by-step visualization of how issue propagated (numbered steps, severity indicators, arrow navigation)
  - **Related Traces**: List of 42 distributed traces with key evidence highlights, trace IDs, operations, durations, span counts
  - **Evidence & Confidence Breakdown**: Shows what contributed to 87% confidence score (progress bars for each factor)
  - **Recommended Actions**: Priority-coded actions (🔴 immediate, 🟡 short-term, 🟢 long-term) with "Execute" buttons for actionable items
  - Comprehensive layout matching New Relic's large side-panel patterns

- **Mock Data** (`src/data/mockData.js`):
  - Added `ircaAnalysis` object with full analysis for cluster-1 and cluster-2
  - Includes causal chains (5-step propagation), traces (6 traces with metadata), evidence breakdown (4 contributing factors), and priority-coded actions
  - Added `getIRCAAnalysis()` helper function

- **ClusterDetail Integration** (`src/pages/ClusterDetail.jsx`):
  - Added modal state management
  - Wired up "View Full Analysis" button in Root Cause Analysis card
  - Loads IRCA data and passes to modal

#### 2. Pattern Detail Visualization Improvements
Changed Distribution Breakdown section to use donut charts for better data visualization:
- **PatternDetail.jsx**: Replaced three categories with horizontal donut chart layout:
  - **By Service**: Donut chart with severity-based color palette
  - **By Environment**: Donut chart with cyan/blue/green/yellow palette
  - **By Region**: Donut chart with blue/teal/orange/purple palette
- Each chart has:
  - 180px height donut visualization
  - Color-coded legend below showing item names and counts
  - Compact text styling for horizontal layout
  - Truncated text to prevent overflow
- Three cards displayed side-by-side in 3-column grid for at-a-glance comparison

**Files Created**:
- `src/components/ui/dialog.jsx` (NEW) - Reusable side-sliding modal component
- `src/components/IRCAModal.jsx` (NEW) - IRCA full analysis modal

**Files Modified**:
- `src/data/mockData.js` - Added ircaAnalysis data and getIRCAAnalysis() helper
- `src/pages/ClusterDetail.jsx` - Integrated IRCA modal
- `src/pages/PatternDetail.jsx` - Updated Distribution Breakdown to use donut charts

**Key Learning**: Side-sliding modals (80% width) work well for comprehensive deep-dive experiences, matching New Relic's design patterns for trace waterfalls and detailed analysis views

### Session 7 - Correlation Drill-Down & Topology Visualization
**Date**: February 12, 2026
**Changes Made**:
- Created CorrelationDetail page with comprehensive drill-down view
- Created ServiceTopology component with 3D isometric design
- Implemented topological map showing service dependencies, alerts, and impact flow
- Added edge point calculation for precise arrow positioning
- Extensive UI/UX refinements: spacing, tooltips, colors, sizing
- Modified Correlations page to navigate to detail pages (removed inline expansion)
- Extended mock data with correlationDetails including topology nodes and connections
**Key Learning**:
- Trigonometry (atan2, cos, sin) essential for precise edge-to-edge arrow connections
- Tooltips positioned to the side (not below) prevent overlap in dense layouts
- Solid backgrounds with proper contrast more important than semi-transparent effects
- Layer-based vertical layouts communicate dependency flow clearly
- Reduce visual noise by showing labels only on critical connections

### Session 8 - Rule Detail Modal & Version History
**Date**: February 12, 2026
**Changes Made**:
- Created RuleDetail component with comprehensive rule inspection view
- Implemented version history system with collapsible UI and restore functionality
- Built nested modal system (90vw base, 85vw nested) with z-index management
- Modified dialog.jsx to support nested prop for proper stacking
- Updated RuleCreate to accept existingRule prop for edit mode
- Modified Rules.jsx to open detail modal on card click
- Extended mock data with ruleVersionHistory for rule-1 and rule-2
- **Critical bug fix**: Added missing daysAgo() helper function that caused blank screen
**Files Created**:
- `src/pages/RuleDetail.jsx` (NEW) - Rule detail modal with version history
**Files Modified**:
- `src/components/ui/dialog.jsx` - Added nested prop for z-index management
- `src/pages/RuleCreate.jsx` - Added existingRule prop and edit mode support
- `src/pages/Rules.jsx` - Added clickable cards and detail modal state
- `src/data/mockData.js` - Added ruleVersionHistory and getRuleDetail(), fixed daysAgo() bug
**Key Learning**:
- Nested modals (85% vs 90%) effectively maintain context without overwhelming users
- Version history essential for transparency and trust in rule changes
- Missing helper functions in data files can cause complete app failure (blank screen)
- Modal z-index system needs careful planning: backdrop and content at different levels
- Edit flows work best when form components support both page and modal contexts

### Session 9 - Dark/Light Mode Theme Toggle
**Date**: February 12, 2026
**Changes Made**:
- Created ThemeContext with React Context API for global theme state management
- Implemented theme toggle button in sidebar with animated switch (Moon/Sun icons)
- Converted all color definitions to CSS variables for dynamic theming
- Updated Tailwind config to use `rgb(var(--color) / <alpha-value>)` syntax
- Fixed all hardcoded dark-mode colors across all components
- Added localStorage persistence for theme preference
- Implemented light mode color palette (white backgrounds, dark text)
- Updated scrollbar styling for both themes
- Added default `class="dark"` to HTML element to prevent flash
**Files Created**:
- `src/contexts/ThemeContext.jsx` (NEW) - Theme management context with localStorage
**Files Modified**:
- `src/components/Sidebar.jsx` - Added theme toggle button at bottom
- `src/App.jsx` - Wrapped app with ThemeProvider
- `src/index.css` - Added CSS variables for light/dark themes
- `tailwind.config.js` - Converted colors to use CSS variables
- `src/components/ui/badge.jsx` - Fixed badge backgrounds for both themes
- `src/components/InsightPanel.jsx` - Fixed insight card and badge backgrounds
- `src/pages/Rules.jsx` - Fixed toggle switch disabled state
- `src/components/ServiceTopology.jsx` - Fixed tooltip and legend colors
- `src/pages/CorrelationDetail.jsx` - Fixed badge backgrounds
- `src/components/IRCAModal.jsx` - Fixed modal backgrounds
- `index.html` - Added default dark class to HTML element
**Key Learning**:
- CSS variables with `rgb(var(--color) / <alpha-value>)` syntax enable dynamic theming without recompilation
- All hardcoded colors (bg-zinc-*, bg-gray-7/8/9, bg-slate-*) must be replaced with theme-aware variables
- localStorage persistence essential for maintaining user preference across sessions
- Default dark mode for observability tools aligns with industry standards
- Theme toggle placement in sidebar provides easy access without cluttering main UI
- Adding `class="dark"` to HTML element prevents flash of unstyled content on load

### Session 10 - Complete User Flows & Topology Refinement
**Date**: February 19, 2026
**Changes Made**:
- **Implemented complete user flows from all three entry points to Issue Detail Modal:**
  - Pattern Card → Pattern Detail → Issue Detail (already working)
  - Cluster Card → Cluster Detail → Issue Detail (NEW)
  - Correlation → Correlation Detail → Issue Detail (NEW)
- **Adjusted Issue Detail Modal layout** for better information density:
  - Changed alert events from equal columns to asymmetric layout (300px list, 1fr graph)
  - Left: narrow alert list, Right: wide graph/detail section
- **Complete ServiceTopology overhaul** with spacing, sizing, and rendering fixes:
  - Increased container height 350px → 450px
  - Increased horizontal margins 10% → 15%
  - Reduced node sizes w-16 h-16 → w-14 h-14 (64px → 56px)
  - Reduced all text and icon sizes for better density
  - **Fixed broken arrow markers** with proper refX/refY positioning
  - Increased arrow size 6-7 units → 10 units for better visibility
  - Removed all connection labels to reduce visual clutter
  - Increased connection padding 8px → 12px for cleaner routing
- **Added criss-cross connection patterns** to show complex dependency mesh:
  - Added cross-layer dependencies (deploy → checkout, checkout → billing)
  - Added convergence patterns (orders → customers)
  - Added dual database connections (services → both db-us AND db-eu)
  - Added lateral dependencies between services in same layer
  - Creates realistic multi-path failure propagation visualization
**Files Modified**:
- `src/components/IssueDetailModal.jsx` - Alert events layout adjustment
- `src/components/ServiceTopology.jsx` - Complete visual overhaul
- `src/pages/ClusterDetail.jsx` - Added IssueDetailModal integration and clickable signals
- `src/pages/CorrelationDetail.jsx` - Added IssueDetailModal integration and clickable signals
- `src/data/mockData.js` - Added complex connection patterns for all three correlations
**Key Learning**:
- Arrow markers need proper refX/refY positioning relative to marker size for correct rendering
- markerUnits="strokeWidth" can cause issues - better to use default userSpaceOnUse
- Connection labels create visual clutter at scale - tooltips are better for detail
- Complex dependency meshes communicate system architecture better than simple trees
- Edge point calculations need sufficient padding (12px+) to avoid arrows overlapping nodes
- All three major entry points should lead to consistent drill-down experience

### Session 11 - Updated PRD Implementation & UI Refinements
**Date**: March 9, 2026
**Changes Made**:
- **Implemented complete 4-zone landing page structure from updated PRD:**
  - Added team-centric scope with TeamSelector component (4 teams)
  - Zone 1: Patterns That Matter (existing, retained)
  - Zone 2: What's New or Changing (NEW - 3 emerging patterns with baseline comparison)
  - Zone 3: Where to Act (enhanced clusters with blast radius, confidence, persistence)
  - Zone 4: Correlation Health & Trust (NEW - comprehensive health metrics)
- **Created new components for PRD features:**
  - EmergingPatternCard.jsx - Shows pattern changes vs baseline with trend indicators
  - CorrelationHealthPanel.jsx - 4-metric grid + detailed breakdowns
  - TeamSelector.jsx - Dropdown for team-centric scope
- **Enhanced existing components:**
  - ClusterCard.jsx - Added Zone 3 enhancements (blast radius section with persistence, confidence, key dimensions)
  - Home.jsx - Complete reorganization into clear 4-zone structure
- **UI refinements:**
  - Removed "Zone" prefixes from all section headings for cleaner appearance
  - Combined Zone 2 and Zone 4 into unified "Correlation Health & Trust" section with two subsections
  - Result: 3 main sections instead of 4 for better information architecture
- **Verified drill-down pages align with PRD:**
  - Cluster Detail: ✅ Unified timeline, grouped signals, IRCA, user actions
  - Pattern Detail: ✅ Distribution breakdown, associated clusters
  - No changes needed - already PRD-compliant
- **Extended mock data:**
  - Added teams, emergingPatterns, correlationHealth objects
  - Enhanced all impactClusters with blastRadius, persistenceSignal, confidence, primaryExplanatoryDimensions
**Files Created**:
- `src/components/EmergingPatternCard.jsx` (NEW)
- `src/components/CorrelationHealthPanel.jsx` (NEW)
- `src/components/TeamSelector.jsx` (NEW)
**Files Modified**:
- `src/data/mockData.js` - Added complete PRD-aligned data models
- `src/components/ClusterCard.jsx` - Added Zone 3 enhancement section
- `src/pages/Home.jsx` - Reorganized into 4-zone structure, removed prefixes, combined sections
**Key Learning**:
- 4-zone structure aligns perfectly with PRD's insight-first philosophy
- Team-centric scope essential for enterprise correlation use cases
- Baseline comparison (7-day rolling) makes emerging patterns actionable
- Combining related sections (emerging patterns + health metrics) improves cohesion
- Health metrics build trust: noise reduction, coverage, human effort, rule performance
- Blast radius + confidence + persistence = complete cluster context
- Drill-down pages already implemented all PRD requirements from previous sessions

### Session 12 - GitHub Migration & Vercel Deployment Setup
**Date**: March 12, 2026
**Changes Made**:
- **Migrated repository from GHE to GitHub:**
  - Previous location: https://source.datanerd.us/dpulikken/Correlation-nation.git
  - New location: https://github.com/SpookyGoose94/Correlation-demo.git
  - Changed git remote origin to point to GitHub
  - Successfully pushed all code to GitHub main branch
- **Prepared for Vercel deployment:**
  - GitHub repository now public and accessible to Vercel
  - Documented Vercel deployment configuration (Vite framework, npm build, dist output)
  - Set up automatic deployments on push to main branch
- **Updated documentation:**
  - Added GitHub repo URL to project overview
  - Added production deployment section with Vercel instructions
  - Documented build configuration for future reference
**Git Commands Used**:
```bash
git remote set-url origin https://github.com/SpookyGoose94/Correlation-demo.git
git push -u origin main
```
**Key Learning**:
- Vercel requires GitHub (not GHE) for seamless integration
- Migration was straightforward: change remote URL and push
- Vite projects deploy cleanly to Vercel with default settings (build command: `npm run build`, output: `dist`)
- Automatic deployments simplify demo iteration workflow

### Session 13 - Emerging Pattern Drill-Down Pages (Zone 2)
**Date**: March 31, 2026
**Changes Made**:
- **Created EmergingPatternDetail page** for Zone 2 drill-downs (`/emerging-patterns/:id`)
  - Prominent baseline comparison card showing before/after with visual indicators
  - Pattern emergence timeline chart (area chart vs baseline over 7 days)
  - Key metrics grid: confidence, impacted services, correlated clusters, stability
  - Business context & impact assessment section
  - Priority-coded recommended actions (immediate/short-term/long-term)
  - Correlated clusters list (clickable to drill into clusters)
  - Detection events timeline with chronological milestones
  - Impacted services badge list
- **Made EmergingPatternCard clickable** with navigation to detail page
- **Added comprehensive mock data** for all 3 emerging patterns:
  - emergingPatternDetails object with full data for emerging-1, emerging-2, emerging-3
  - Each includes: business context, estimated impact (4 metrics), associated clusters, emergence timeline (8 points), detection events (5 milestones), recommended actions (4 priority-coded)
  - Added getEmergingPatternDetail() helper function
- **Added route** to App.jsx: `/emerging-patterns/:id`
- **Updated documentation** in CLAUDE.md:
  - Added Session 13 entry at top of Recent Updates
  - Updated Information Architecture section (8 routes → 9 routes)
  - Added Zone 2 pattern detail description with key differences from Zone 1
  - Updated Router Setup section with new route

**Files Created**:
- `src/pages/EmergingPatternDetail.jsx` (NEW) - Complete Zone 2 drill-down page

**Files Modified**:
- `src/components/EmergingPatternCard.jsx` - Added navigation on click
- `src/App.jsx` - Added /emerging-patterns/:id route
- `src/data/mockData.js` - Added emergingPatternDetails object and helper function
- `CLAUDE.md` - Updated with Session 13 documentation

**Key Design Decisions**:
- **Baseline comparison is central**: Shows before/after prominently to emphasize change
- **Temporal storytelling**: Timeline shows pattern evolution from detection to current state
- **Change significance**: Threshold indicators explain why change qualified as meaningful (±20%)
- **Distinct from Zone 1**: Zone 1 shows WHY (dominance, coverage), Zone 2 shows WHAT CHANGED (baseline comparison, temporal evolution)
- **Actionable guidance**: Priority-coded recommendations for immediate/short/long-term actions
- **Context first**: Business explanation before technical details
- **Cross-linking**: Easy navigation to related clusters and services

**Key Learning**:
- Zone 2 patterns require different visualization focus than Zone 1 (temporal evolution vs dominance)
- Baseline comparison cards are most effective when showing side-by-side before/after with visual change indicator
- Change magnitude alone isn't enough—must show why it's meaningful (threshold exceeded)
- Business context critical for emerging patterns—users need to understand "what this means" not just "what changed"
- Priority-coded actions (🔴🟡🟢) provide clear guidance on urgency and timeline

---

## Troubleshooting

### Tailwind CSS / PostCSS Errors

**Issue**: Getting errors like "Cannot apply unknown utility class `border-border`" or "tailwindcss plugin moved to separate package"

**Solution**: The project uses **Tailwind CSS v3.4.17** (not v4.x). If you get PostCSS errors:

```bash
cd alert-correlation-demo
npm uninstall tailwindcss @tailwindcss/postcss
npm install -D tailwindcss@3.4.17 postcss autoprefixer
```

Ensure `postcss.config.js` uses the v3 syntax:
```js
export default {
  plugins: {
    tailwindcss: {},    // Not '@tailwindcss/postcss'
    autoprefixer: {},
  },
}
```

### Dev Server Won't Start

**Issue**: Shell working directory changes between commands

**Solution**: Always use full paths or `cd` in the same command:
```bash
cd /Users/dpulikken/alert-correlation-demo && npm run dev
```

### Card Content Overflow Issues

**Issue**: Cards have overlapping content, tags extending outside boundaries, inconsistent spacing

**Root Cause**: Using fixed heights (`h-12`, `h-20`, etc.) causes content to overflow when it doesn't fit

**Solution**: Use natural spacing instead:
```jsx
// ❌ BAD - Fixed heights cause overflow
<div className="h-20">
  <h3>Long title that might wrap</h3>
  <p className="line-clamp-2">Description</p>
</div>

// ✅ GOOD - Natural spacing with constraints
<div className="mb-3">
  <h3 className="line-clamp-1">Long title that might wrap</h3>
  <p className="line-clamp-2">Description</p>
</div>
```

**Best Practices**:
- Use `mb-3` for consistent spacing between sections
- Add `line-clamp-1` or `line-clamp-2` to prevent text overflow
- Use `min-w-0` and `flex-shrink-0` for flex items
- Limit dynamic content (e.g., show max 2 badges instead of all)
- Add `gap-3` between flex items to prevent crowding

---

## Quick Start for Next Session

```bash
cd /Users/dpulikken/alert-correlation-demo
npm run dev
# Open http://localhost:5173/
```

Read this file + README.md for full context. All source code is well-commented.
