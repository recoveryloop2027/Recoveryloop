# Graph Report - Recoveryloop  (2026-11-27)

## Corpus Check
- 123 files · ~57,963 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ico 1, .css 1)

## Summary
- 640 nodes · 2568 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Project knowledge graph (graphify-out/)
- Panel
- package.json
- history.tsx
- mock-data.ts
- react
- cx
- compilerOptions
- Recover Loop: design prototype
- Decisions
- AGENTS.md
- body-model.tsx
- feature-map.tsx
- next
- preview-dev.mjs
- dependencies
- scripts

## God Nodes (most connected - your core abstractions)
1. `Panel()` - 129 edges
2. `cx()` - 124 edges
3. `PageHeader()` - 97 edges
4. `lucide-react` - 74 edges
5. `SectionTitle()` - 73 edges
6. `Button()` - 70 edges
7. `SpecNote()` - 66 edges
8. `ButtonLink()` - 53 edges
9. `react` - 53 edges
10. `Notice()` - 52 edges

## Surprising Connections (you probably didn't know these)
- `Any input to knowledge graph` --conceptually_related_to--> `Project knowledge graph (graphify-out/)`  [INFERRED]
  .claude/CLAUDE.md → CLAUDE.md
- `graphify (Claude skill registration)` --conceptually_related_to--> `graphify project rules`  [INFERRED]
  .claude/CLAUDE.md → CLAUDE.md
- `Screens()` --calls--> `PublicFrame()`  [EXTRACTED]
  recover-loop-app/app/screens/page.tsx → recover-loop-app/components/public-frame.tsx
- `CheckIn()` --calls--> `Button()`  [EXTRACTED]
  recover-loop-app/app/checkin/[token]/page.tsx → recover-loop-app/components/ui.tsx
- `CheckIn()` --calls--> `Panel()`  [EXTRACTED]
  recover-loop-app/app/checkin/[token]/page.tsx → recover-loop-app/components/ui.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **graphify CLI scoped lookup commands (query, path, explain)** — claude_graphify_query, claude_graphify_path, claude_graphify_explain, claude_scoped_subgraph [EXTRACTED 1.00]
- **graphify-out navigation artifacts (graph.json, wiki index, GRAPH_REPORT)** — claude_graph_json, claude_wiki_index, claude_graph_report, claude_knowledge_graph [INFERRED 0.85]

## Communities (17 total, 2 thin omitted)

### Community 0 - "Project knowledge graph (graphify-out/)"
Cohesion: 0.15
Nodes (18): Any input to knowledge graph, graphify (Claude skill registration), graphify skill file (.claude/skills/graphify/SKILL.md), /graphify slash command trigger, Community structure, Cross-file relationships, God nodes, graphify-out/graph.json (+10 more)

### Community 1 - "Panel"
Cohesion: 0.07
Nodes (98): AiSafety(), audit, DataRequests(), Growth(), Insights(), Metrics(), AdminOverview(), health (+90 more)

### Community 2 - "package.json"
Cohesion: 0.11
Nodes (23): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+15 more)

### Community 3 - "history.tsx"
Cohesion: 0.06
Nodes (79): BodyHistory(), History(), Passport(), todo, BodyReport(), frequencyFills(), SharedPassport(), ClientDetail() (+71 more)

### Community 4 - "mock-data.ts"
Cohesion: 0.07
Nodes (54): goals, days, ClientReport(), filters, rhythm(), TherapistDashboard(), TargetBars(), StatusChip() (+46 more)

### Community 5 - "react"
Cohesion: 0.17
Nodes (22): AskHistory(), Chat(), greeting, Msg, PassportPremium(), plans, DemoPlanSwitch(), PlanGate() (+14 more)

### Community 6 - "cx"
Cohesion: 0.06
Nodes (89): Answer, Consent(), metadata, SignIn(), ChangeQuestion(), CheckIn(), Done, AfterSession() (+81 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Recover Loop: design prototype"
Cohesion: 0.40
Nodes (4): Design notes, Recover Loop: design prototype, Run it on your computer, Where things live

### Community 9 - "Decisions"
Cohesion: 0.40
Nodes (4): 2026-11-11: Design prototype, 2026-11-12: Public site with a labelled demo, 2026-11-18: Aligned to the product features document, new history, assessment, Decisions

### Community 11 - "body-model.tsx"
Cohesion: 0.11
Nodes (24): allowVerticalSwipe(), BodyModel(), BodyModelProps, BodyView, bump(), BY_GROUP, BY_KEY, CameraRig() (+16 more)

### Community 12 - "feature-map.tsx"
Cohesion: 0.21
Nodes (11): FeatureMap(), releases, metadata, Page(), allFeatures, Feature, FeatureGroup, featureGroups (+3 more)

### Community 13 - "next"
Cohesion: 0.05
Nodes (46): AdminLayout(), metadata, Invite(), ClientLayout(), Credits(), metadata, EmployerLayout(), clientEmail (+38 more)

### Community 19 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, lucide-react@^1.72.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, @react-three/drei@^10.7.9, @react-three/fiber@^9.8.2, three@^0.187.0 (+4 more)

### Community 22 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **3 isolated node(s):** `Community structure`, `God nodes`, `graphify explain command`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 146 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cx()` connect `cx` to `Panel`, `history.tsx`, `mock-data.ts`, `react`, `feature-map.tsx`, `next`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **What connects `Community structure`, `God nodes`, `graphify explain command` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Panel` be split into smaller, more focused modules?**
  _Cohesion score 0.06829319153372954 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Panel`, `package.json`, `history.tsx`, `mock-data.ts`, `cx`, `body-model.tsx`, `feature-map.tsx`, `next`, `dependencies`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11333333333333333 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Panel` to `package.json`, `history.tsx`, `mock-data.ts`, `react`, `cx`, `feature-map.tsx`, `next`, `dependencies`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `history.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06464776632302406 - nodes in this community are weakly interconnected._