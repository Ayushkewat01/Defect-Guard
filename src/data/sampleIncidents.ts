import { IncidentRecord } from '../types/checklist';

export const SAMPLE_INCIDENTS: IncidentRecord[] = [
  {
    id: 'INC-892',
    title: 'Postgres Connection Pool Exhaustion during Flash Sale',
    date: '2026-06-14',
    severity: 'SEV-1',
    service: 'orders-service (Python / FastAPI)',
    impact: '18 minutes of 500 errors across checkout; $38,000 in dropped basket transactions.',
    rootCause: 'An early `return` path inside an exception handler bypassed the connection release hook, causing 40 idle connections to remain pinned until the max_connections limit was hit.',
    actionItem: 'Enforce strict use of context managers (`async with get_db_session()`) across all endpoint handlers and background tasks.',
    suggestedChecklistItem: {
      title: 'Context Managers for DB Sessions & Async Handles',
      description: 'Ensure all database sessions and external HTTP clients use async context managers to guarantee socket release on error.',
      category: 'performance',
      severity: 'critical',
      language: 'python',
      guidanceBad: `session = SessionLocal()\ndata = session.query(Item).all()\nreturn data`,
      guidanceGood: `async with async_session_factory() as session:\n    async with session.begin():\n        result = await session.execute(select(Item))\n        return result.scalars().all()`,
      explanation: 'Context managers guarantee cleanup even on uncaught exceptions or early function exits.'
    },
    convertedToRule: true
  },
  {
    id: 'INC-741',
    title: 'Production Stripe Secret Key Committed to Public Client JS',
    date: '2026-05-02',
    severity: 'SEV-1',
    service: 'web-portal (TypeScript / Next.js)',
    impact: 'Stripe API key had to be revoked immediately; checkout paused for 45 minutes.',
    rootCause: 'Developer renamed `STRIPE_KEY` to `NEXT_PUBLIC_STRIPE_KEY` to access it in a client-side component instead of creating a server API proxy.',
    actionItem: 'Add automated and manual pre-PR check verifying that no private API credentials have client-accessible environment prefixes.',
    suggestedChecklistItem: {
      title: 'Zero Secrets in Client Environment Bundles',
      description: 'Check that NEXT_PUBLIC_ or VITE_ variables contain no private keys, JWT secrets, or payment credentials.',
      category: 'security',
      severity: 'blocker',
      language: 'typescript',
      guidanceBad: `const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY);`,
      guidanceGood: `// Execute payment in /api/checkout server route\nconst stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);`,
      explanation: 'Frontend build tools embed all public environment variables directly into plaintext client JavaScript files.'
    },
    convertedToRule: true
  },
  {
    id: 'INC-102',
    title: 'Customer Double-Charged Due to Mobile Network Retry Storm',
    date: '2026-04-18',
    severity: 'SEV-2',
    service: 'payments-ledger (Go / REST API)',
    impact: '142 customer accounts charged twice due to cellular packet drop retries; $21,000 refund backlog.',
    rootCause: 'Payment charge endpoint lacked Idempotency-Key validation in the SQL insert transaction.',
    actionItem: 'Codify requirement that all payment mutation routes require and validate unique client idempotency keys.',
    suggestedChecklistItem: {
      title: 'Idempotency Key Enforcement on Payment Endpoints',
      description: 'Ensure payment mutations (charge, refund, payout) validate Idempotency-Key against a unique distributed store.',
      category: 'architecture',
      severity: 'blocker',
      language: 'go',
      guidanceBad: `// Direct charge without checking existing idempotency key\nerr := paymentService.Charge(ctx, req.Amount)`,
      guidanceGood: `if exists := idempotencyStore.Check(ctx, req.Key); exists {\n    return idempotencyStore.GetCachedResponse(ctx, req.Key)\n}`,
      explanation: 'Mobile clients automatically retry dropped TCP packets. Without idempotency, duplicate charges will execute.'
    },
    convertedToRule: true
  },
  {
    id: 'INC-308',
    title: 'Hung SMS Gateway Response Froze All Tomcat Worker Threads',
    date: '2026-03-29',
    severity: 'SEV-1',
    service: 'auth-service (Java / Spring Boot)',
    impact: 'Global login outage for 25 minutes.',
    rootCause: 'Third-party SMS provider experienced degraded latency (90s per request). Spring RestTemplate had no default socket timeout configured, depleting Tomcat thread pool.',
    actionItem: 'Require circuit breakers and explicit 2000ms socket timeouts on all outgoing HTTP clients.',
    suggestedChecklistItem: {
      title: 'Circuit Breaker & Explicit Socket Timeouts on Outbound HTTP',
      description: 'Ensure all external partner API calls have strict connection/read timeouts (<= 2500ms) and fallback handlers.',
      category: 'performance',
      severity: 'critical',
      language: 'java',
      guidanceBad: `RestTemplate restTemplate = new RestTemplate(); // Default infinite timeout!`,
      guidanceGood: `HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();\nfactory.setConnectTimeout(2000);\nfactory.setReadTimeout(2500);`,
      explanation: 'Unbounded timeouts in synchronous thread-per-request servers lead to rapid worker thread starvation.'
    },
    convertedToRule: false
  },
  {
    id: 'INC-955',
    title: 'Zero-Downtime Migration Failure during Column Rename',
    date: '2026-07-10',
    severity: 'SEV-2',
    service: 'user-service (Postgres / Flyway)',
    impact: '5 minutes of 500 errors when new code queried renamed column before all old pods finished running.',
    rootCause: 'Single-phase rename migration `ALTER TABLE users RENAME COLUMN phone TO mobile;` broke running v1 pods during rolling deployment.',
    actionItem: 'Require two-phase Expand/Contract migrations for all database schema alterations.',
    suggestedChecklistItem: {
      title: 'Expand/Contract Pattern for Database Schema Changes',
      description: 'Ensure schema changes are backward-compatible: add new column -> dual-write -> backfill -> read from new -> drop old.',
      category: 'compatibility',
      severity: 'blocker',
      language: 'sql',
      guidanceBad: `-- ❌ Breaks running older pods\nALTER TABLE users RENAME COLUMN phone TO mobile;`,
      guidanceGood: `-- ✅ Phase 1: Add new column, keep old\nALTER TABLE users ADD COLUMN mobile VARCHAR(32);\n-- Phase 2 (Next release): Drop old once all code migrated`,
      explanation: 'Kubernetes rolling updates take several minutes to replace pods. Both old and new versions run concurrently.'
    },
    convertedToRule: false
  }
];
