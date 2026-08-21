import { ChecklistTemplate } from '../types/checklist';

export const DEFAULT_TEMPLATES: ChecklistTemplate[] = [
  {
    id: 'ts-fullstack',
    name: 'TypeScript / React & Node.js',
    description: 'Full-stack checklist covering React 18/19 hooks, async leak prevention, TypeScript strictness, and API security.',
    stack: 'typescript',
    icon: 'code-xml',
    version: '2.4.0',
    repoPattern: 'frontend-*, web-*, api-*',
    items: [
      {
        id: 'ts-sec-1',
        title: 'Zero Secrets or Sensitive Env in Client Bundle',
        description: 'Verify no API secrets, private keys, or internal JWT signing tokens are exposed in NEXT_PUBLIC_ or VITE_ environment variables.',
        category: 'security',
        severity: 'blocker',
        status: 'pending',
        tags: ['security', 'env', 'secrets'],
        incidentRef: {
          id: 'INC-741',
          title: 'Stripe Secret Key Leaked in Webpack Bundle',
          summary: 'Client bundle leaked STRIPE_SECRET_KEY due to prefixing with NEXT_PUBLIC_ in frontend env.'
        },
        codeGuidance: {
          bad: `// ❌ BAD: Leaking secret in client bundle\nconst stripeKey = process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY;\nconst stripe = new Stripe(stripeKey);`,
          good: `// ✅ GOOD: Pass through secure backend route handler\n// app/api/checkout/route.ts\nconst stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);\nexport async function POST(req: Request) { ... }`,
          language: 'typescript',
          explanation: 'Only expose strictly public keys (publishable IDs) to client browsers. Never prefix secret keys with NEXT_PUBLIC_ or VITE_.'
        }
      },
      {
        id: 'ts-err-1',
        title: 'Explicit Null / Undefined Guards on Nested Props',
        description: 'Ensure optional chaining (?.) and nullish coalescing (??) are used for nullable API payloads instead of raw deep property access.',
        category: 'error_handling',
        severity: 'critical',
        status: 'pending',
        tags: ['null-safety', 'runtime-crash'],
        codeGuidance: {
          bad: `// ❌ BAD: Uncaught TypeError if user or profile is null\nconst avatar = response.data.user.profile.avatarUrl.toLowerCase();`,
          good: `// ✅ GOOD: Safe optional chaining and fallback default\nconst avatar = response?.data?.user?.profile?.avatarUrl?.toLowerCase() ?? '/default-avatar.png';`,
          language: 'typescript',
          explanation: 'Prevent production "Cannot read properties of undefined" errors when backend payloads have missing or partial nested objects.'
        }
      },
      {
        id: 'ts-perf-1',
        title: 'Async Cleanup in useEffect & AbortController',
        description: 'Ensure all asynchronous fetch operations and event listeners in React components implement proper unmount cleanup or AbortController.',
        category: 'performance',
        severity: 'major',
        status: 'pending',
        tags: ['react', 'memory-leak'],
        codeGuidance: {
          bad: `// ❌ BAD: Unhandled setState on unmounted component\nuseEffect(() => {\n  fetchData().then(data => setData(data));\n}, []);`,
          good: `// ✅ GOOD: AbortController with cleanup signal\nuseEffect(() => {\n  const controller = new AbortController();\n  fetchData({ signal: controller.signal })\n    .then(data => setData(data))\n    .catch(err => { if (err.name !== 'AbortError') setError(err); });\n  return () => controller.abort();\n}, []);`,
          language: 'typescript',
          explanation: 'Prevents memory leaks, race conditions with multiple rapid navigations, and stale state writes.'
        }
      },
      {
        id: 'ts-test-1',
        title: 'Unit & Edge-Case Tests for Core Business Logic',
        description: 'Ensure pure helper functions, state reducers, and calculation algorithms have unit tests covering empty, negative, boundary, and error inputs.',
        category: 'testing',
        severity: 'critical',
        status: 'pending',
        tags: ['testing', 'vitest', 'jest'],
        autoVerifiable: true,
        autoVerifyHint: 'Detects *.test.ts or *.spec.tsx in PR diff'
      },
      {
        id: 'ts-obs-1',
        title: 'Structured Logging with Context & Correlation ID',
        description: 'Verify server-side logging uses structured JSON logger with correlationId and requestId, without logging PII (Passkeys, PII emails, Credit Cards).',
        category: 'observability',
        severity: 'major',
        status: 'pending',
        tags: ['logging', 'pino', 'winston'],
        codeGuidance: {
          bad: `// ❌ BAD: Unstructured string logging with raw user input\nconsole.log("Error in checkout for " + user.email + ": " + err);`,
          good: `// ✅ GOOD: Structured logger with scrubbed context\nlogger.error({ err, userId: user.id, orderId }, "Checkout transaction failed");`,
          language: 'typescript',
          explanation: 'Allows centralized log querying in Datadog/ELK and guarantees compliance with GDPR/PCI standards.'
        }
      },
      {
        id: 'ts-compat-1',
        title: 'Backward-Compatible API Contract & DB Schema',
        description: 'Confirm that modifying API endpoints or DB schemas does not break currently deployed clients or concurrent in-flight requests (Expand-Contract pattern).',
        category: 'compatibility',
        severity: 'blocker',
        status: 'pending',
        tags: ['migrations', 'zero-downtime']
      }
    ]
  },
  {
    id: 'python-backend',
    name: 'Python / FastAPI & Django',
    description: 'Specialized for Python microservices, SQLAlchemy connection pools, Pydantic type safety, and async concurrency.',
    stack: 'python',
    icon: 'terminal',
    version: '1.9.0',
    repoPattern: 'service-*, py-*',
    items: [
      {
        id: 'py-sec-1',
        title: 'SQLAlchemy / Raw Query Injection Guard',
        description: 'Ensure all dynamic SQL queries use parameterized queries / bind params. No f-string or string concatenation into cursor.execute() or text().',
        category: 'security',
        severity: 'blocker',
        status: 'pending',
        tags: ['sql-injection', 'security'],
        incidentRef: {
          id: 'INC-512',
          title: 'SQL Injection in Search Query Endpoint',
          summary: 'Raw string formatting in search endpoint allowed blind SQL injection via query parameters.'
        },
        codeGuidance: {
          bad: `// ❌ BAD: Direct f-string interpolation into SQL\nquery = f"SELECT * FROM users WHERE email = '{user_input}'"\ndb.execute(text(query))`,
          good: `// ✅ GOOD: Parameterized query binding\nquery = text("SELECT * FROM users WHERE email = :email")\ndb.execute(query, {"email": user_input})`,
          language: 'python',
          explanation: 'Parameterized queries separate SQL structure from user data, preventing all SQL injection attacks.'
        }
      },
      {
        id: 'py-err-1',
        title: 'No Bare `except:` or Swallowed Exceptions',
        description: 'Verify all try/except blocks capture specific exception types and either log the stacktrace or re-raise. Never use `except: pass`.',
        category: 'error_handling',
        severity: 'critical',
        status: 'pending',
        tags: ['error-handling', 'debuggability'],
        codeGuidance: {
          bad: `// ❌ BAD: Swallowing all exceptions silently\ntry:\n    process_order(order_id)\nexcept:\n    pass`,
          good: `// ✅ GOOD: Specific exception catch with logging\ntry:\n    process_order(order_id)\nexcept OrderProcessingError as exc:\n    logger.warning("Order failed recoverable check", extra={"order_id": order_id, "error": str(exc)})\n    raise HTTPBadGateway(detail="Order processing failed")`,
          language: 'python',
          explanation: 'Bare except clauses hide syntax errors, KeyboardInterrupts, and memory issues, making bugs impossible to triage.'
        }
      },
      {
        id: 'py-perf-1',
        title: 'Context Managers for DB Sessions & File/Socket Handles',
        description: 'Ensure all database sessions, HTTP clients, and file descriptors use `with` or `async with` context managers to prevent socket exhaustion.',
        category: 'performance',
        severity: 'critical',
        status: 'pending',
        tags: ['resource-leaks', 'sqlalchemy'],
        incidentRef: {
          id: 'INC-892',
          title: 'Postgres Connection Pool Exhaustion Outage',
          summary: 'Unhandled early returns in FastAPI background tasks left DB connections unclosed, causing cascading 500 errors.'
        },
        codeGuidance: {
          bad: `// ❌ BAD: Session not closed on error\nsession = SessionLocal()\ndata = session.query(Item).all()\nreturn data`,
          good: `// ✅ GOOD: Guaranteed session cleanup via dependency or context manager\nasync with async_session_factory() as session:\n    async with session.begin():\n        result = await session.execute(select(Item))\n        return result.scalars().all()`,
          language: 'python',
          explanation: 'Guarantees connections are returned to the pool even during unexpected exceptions or early timeouts.'
        }
      },
      {
        id: 'py-test-1',
        title: 'Pytest Coverage for Happy Path & Error Scenarios',
        description: 'Confirm pytest test suites include assertions for 4xx validation errors and mock third-party HTTP calls using pytest-mock or responses.',
        category: 'testing',
        severity: 'major',
        status: 'pending',
        tags: ['testing', 'pytest']
      },
      {
        id: 'py-obs-1',
        title: 'OpenTelemetry Spans for Outgoing HTTP/gRPC Calls',
        description: 'Ensure downstream microservice calls propagate tracing headers (W3C traceparent) to maintain distributed trace context.',
        category: 'observability',
        severity: 'major',
        status: 'pending',
        tags: ['tracing', 'opentelemetry']
      }
    ]
  },
  {
    id: 'java-spring',
    name: 'Java / Spring Boot & Microservices',
    description: 'Enterprise Java checklist covering Spring transactions, thread safety, connection pooling, and circuit breaking.',
    stack: 'java',
    icon: 'coffee',
    version: '3.1.0',
    repoPattern: 'svc-*, java-*',
    items: [
      {
        id: 'java-err-1',
        title: '@Transactional Boundaries & RollbackOn Configured',
        description: 'Verify @Transactional methods specify rollbackFor = Exception.class if checked exceptions are thrown, and avoid calling self-invoked transactional methods.',
        category: 'error_handling',
        severity: 'blocker',
        status: 'pending',
        tags: ['spring', 'database', 'transaction'],
        codeGuidance: {
          bad: `// ❌ BAD: Default @Transactional does not rollback on checked exceptions\n@Transactional\npublic void processPayment() throws PaymentFailedException { ... }`,
          good: `// ✅ GOOD: Explicit rollbackFor on all business exceptions\n@Transactional(rollbackFor = Exception.class)\npublic void processPayment() throws PaymentFailedException { ... }`,
          language: 'java',
          explanation: 'By default, Spring transaction interceptors only rollback on unchecked RuntimeExceptions, leaving database state corrupted on checked exceptions.'
        }
      },
      {
        id: 'java-perf-1',
        title: 'Resilience4j Circuit Breaker on External HTTP Clients',
        description: 'Ensure Feign / WebClient / RestTemplate calls to third-party endpoints have strict connection/read timeouts and circuit breaker fallbacks.',
        category: 'performance',
        severity: 'critical',
        status: 'pending',
        tags: ['resilience', 'timeouts', 'circuit-breaker'],
        incidentRef: {
          id: 'INC-308',
          title: 'Third-Party Partner Outage Froze Tomcat Thread Pool',
          summary: 'A 60s hung response from SMS gateway consumed all 200 Tomcat worker threads, causing total service unresponsiveness.'
        }
      },
      {
        id: 'java-sec-1',
        title: 'Spring Security Method Annotations & PreAuthorize',
        description: 'Verify all exposed REST controllers have role-based authorization (@PreAuthorize or @Secured) and do not rely solely on path matchers.',
        category: 'security',
        severity: 'blocker',
        status: 'pending',
        tags: ['spring-security', 'rbac']
      },
      {
        id: 'java-test-1',
        title: 'Integration Tests with Testcontainers (DB & Kafka)',
        description: 'Verify repository and message consumer logic is verified with real containerized dependencies rather than shallow mocks.',
        category: 'testing',
        severity: 'major',
        status: 'pending',
        tags: ['testing', 'testcontainers']
      }
    ]
  },
  {
    id: 'go-microservices',
    name: 'Go / Cloud Native Services',
    description: 'Go checklist focusing on goroutine leak prevention, Context propagation, mutex contention, and errgroup error handling.',
    stack: 'go',
    icon: 'cpu',
    version: '1.8.0',
    repoPattern: 'pkg-*, cmd-*',
    items: [
      {
        id: 'go-perf-1',
        title: 'Goroutine Lifecycle & Context Cancellation',
        description: 'Ensure every spawned goroutine has an exit condition linked to context.Context cancellation or channel closing to prevent goroutine leaks.',
        category: 'performance',
        severity: 'blocker',
        status: 'pending',
        tags: ['concurrency', 'goroutines', 'memory-leak'],
        incidentRef: {
          id: 'INC-619',
          title: 'OOM Crash from 500,000 Leaked Goroutines',
          summary: 'Workers reading from unbounded channels without select { case <-ctx.Done(): return } caused RAM exhaustion under load.'
        },
        codeGuidance: {
          bad: `// ❌ BAD: Goroutine blocks forever if ch is never sent\ngo func() {\n    val := <-ch\n    process(val)\n}()`,
          good: `// ✅ GOOD: Guaranteed termination with context listening\ngo func() {\n    select {\n    case <-ctx.Done():\n        return\n    case val := <-ch:\n        process(val)\n    }\n}()`,
          language: 'go',
          explanation: 'Leaked goroutines hold their stack memory and any referenced pointers indefinitely, inevitably causing an Out-Of-Memory container termination.'
        }
      },
      {
        id: 'go-err-1',
        title: 'Error Wrapping with fmt.Errorf("%w", err)',
        description: 'Always wrap internal errors with context using %w to preserve errors.Is and errors.As inspection up the call stack.',
        category: 'error_handling',
        severity: 'major',
        status: 'pending',
        tags: ['error-handling', 'idiomatic-go']
      },
      {
        id: 'go-sec-1',
        title: 'Bounded Request Body Reader (http.MaxBytesReader)',
        description: 'Verify HTTP endpoint handlers limit incoming JSON/form payload sizes to prevent Denial of Service via unbounded memory allocation.',
        category: 'security',
        severity: 'critical',
        status: 'pending',
        tags: ['dos-prevention', 'security']
      }
    ]
  },
  {
    id: 'fintech-payments',
    name: 'Payments & FinTech Service',
    description: 'High-assurance checklist for financial transactions, PCI-DSS compliance, idempotency keys, and reconciliation audit logs.',
    stack: 'fintech',
    icon: 'credit-card',
    version: '4.0.1',
    repoPattern: 'payments-*, billing-*, ledger-*',
    items: [
      {
        id: 'fin-1',
        title: 'Idempotency Key Enforcement on Payment Mutation Endpoints',
        description: 'Verify all charge, refund, and payout operations enforce a unique Idempotency-Key header stored with distributed Redis/DB locking.',
        category: 'architecture',
        severity: 'blocker',
        status: 'pending',
        tags: ['idempotency', 'fintech', 'double-charge'],
        incidentRef: {
          id: 'INC-102',
          title: 'Double Billing Incident During Gateway Retry Wave',
          summary: 'Network timeout caused client to retry charge request 3 times; lack of DB idempotency check debited customer $4,500.'
        }
      },
      {
        id: 'fin-2',
        title: 'Zero PAN / CVV Storage (PCI-DSS Level 1 Compliance)',
        description: 'Confirm raw credit card Primary Account Numbers (PAN) and CVV are never saved in DB or written to application logs.',
        category: 'security',
        severity: 'blocker',
        status: 'pending',
        tags: ['pci-dss', 'security', 'compliance']
      },
      {
        id: 'fin-3',
        title: 'Double-Entry Ledger Invariant (Credits == Debits)',
        description: 'Ensure accounting ledger mutations are wrapped in atomic database transactions where total debits strictly equal total credits.',
        category: 'error_handling',
        severity: 'blocker',
        status: 'pending',
        tags: ['ledger', 'accounting']
      },
      {
        id: 'fin-4',
        title: 'Dead-Letter Queue (DLQ) & Alerting on Payment Webhooks',
        description: 'Verify webhook processors push unparseable or failed messages to a DLQ with PagerDuty alerts instead of dropping them.',
        category: 'observability',
        severity: 'critical',
        status: 'pending',
        tags: ['webhooks', 'dlq', 'reliability']
      }
    ]
  },
  {
    id: 'devops-infra',
    name: 'DevOps & Infrastructure as Code',
    description: 'Checklist for Terraform, Helm, Kubernetes manifests, container security, and zero-downtime deployment pipelines.',
    stack: 'devops',
    icon: 'server',
    version: '2.0.0',
    repoPattern: 'infra-*, k8s-*, terraform-*',
    items: [
      {
        id: 'infra-1',
        title: 'Kubernetes Pod Resource Requests & Limits Defined',
        description: 'Ensure all container specs have explicit cpu and memory requests and limits to prevent noisy-neighbor pod evictions.',
        category: 'performance',
        severity: 'critical',
        status: 'pending',
        tags: ['kubernetes', 'resources']
      },
      {
        id: 'infra-2',
        title: 'Terraform State Locking & Sensitive Variable Masking',
        description: 'Confirm all state backends use DynamoDB/Postgres locks and sensitive outputs are marked sensitive = true.',
        category: 'security',
        severity: 'blocker',
        status: 'pending',
        tags: ['terraform', 'secrets']
      },
      {
        id: 'infra-3',
        title: 'Non-Root Container User & Read-Only Root Filesystem',
        description: 'Verify Dockerfiles specify USER nonroot and Kubernetes securityContext includes runAsNonRoot: true.',
        category: 'security',
        severity: 'critical',
        status: 'pending',
        tags: ['docker', 'security']
      }
    ]
  }
];
