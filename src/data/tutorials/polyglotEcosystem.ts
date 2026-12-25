import type { TutorialModuleData } from '../types';

export const polyglotEcosystemModule: TutorialModuleData = {
  id: 'uow-1-4-polyglot',
  uowId: 'UoW-1.4',
  phase: 'Phase 1 · Programming & CS',
  title: 'Polyglot Ecosystem & Language Selection Guide',
  subtitle:
    'Knowing when to pick Java, Go, TypeScript/Node.js, Kotlin, C#/.NET, PHP/Laravel, Bash, or maintain legacy IBM i / COBOL systems.',
  difficulty: 'Zero → Pro',
  tags: ['Go', 'TypeScript', 'Node.js', 'Kotlin', 'C#/.NET', 'PHP', 'Bash', 'Legacy'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Languages Are Tools, Not Religions',
      summary:
        'A Zero-level developer defends the first language they learned. A Pro developer matches the runtime, ecosystem, and team skills to the problem.',
      bullets: [
        'Low-memory cloud CLIs & gateways → Go (Gin, Echo, Fiber) compiles to a tiny static binary.',
        'Shared full-stack velocity & BFF layers → TypeScript + Node.js / Express.',
        'Enterprise APIs & high-trust transactions → Java/Spring, Kotlin, or C#/.NET.',
        'Operations glue & Linux pipelines → Bash & CLI tools.',
      ],
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Comparing Concurrency & Type Systems Across Runtimes',
      summary:
        'Every language solves I/O concurrency and type safety slightly differently—knowing the mental model lets you jump across stacks quickly.',
      bullets: [
        'Go uses lightweight goroutines + channels with explicit error returns (if err != nil).',
        'Node.js/TypeScript uses a single-threaded event loop with Promises/async-await—ideal for I/O, poor for heavy CPU.',
        'Kotlin runs on the JVM with null-safety built into the type system and concise coroutines.',
        'C#/.NET offers mature async/await, LINQ, and strong Windows/Azure enterprise integration.',
      ],
      code: {
        title: 'health.go (Tiny Static HTTP Service with Gin)',
        language: 'go',
        code: `package main

import (
    "net/http"
    "github.com/gin-gonic/gin"
)

func main() {
    r := gin.Default()
    r.GET("/health", func(c *gin.Context) {
        c.JSON(http.StatusOK, gin.H{"status": "ok"})
    })
    _ = r.Run(":8080")
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Bridging Modern Cloud Stacks with Legacy Enterprise Systems',
      summary:
        'Real-world consulting and banking teams rarely live in greenfield repos. You often wrap RPG, COBOL, Pascal, or IBM i core engines behind modern APIs.',
      bullets: [
        'Use the Strangler Fig pattern: put an API gateway or BFF in front of legacy endpoints and migrate one domain slice at a time.',
        'Capture contract tests before touching legacy SQL/PL-SQL procedures or fixed-width COBOL batch feeds.',
        'Automate repeatable Linux checks and log slicing with strict Bash scripts (set -euo pipefail).',
      ],
      code: {
        title: 'safe_deploy.sh (Defensive Bash)',
        language: 'bash',
        code: `#!/usr/bin/env bash
set -euo pipefail

APP_URL="\${1:-https://api.example.com/health}"
curl --fail --silent --show-error --max-time 5 "$APP_URL"
echo "Health check passed for $APP_URL"`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Managing Polyglot Sprawl Inside Organizations',
      summary:
        'Every extra language adds CI/CD templates, security scanners, on-call expertise, and hiring friction.',
      bullets: [
        'Standardize on 2–3 "paved road" languages per org (e.g., Java + TypeScript + Python) and require a clear ADR to add another.',
        'Share OpenAPI / Protobuf contracts so Go, Java, Python, and React teams stay decoupled.',
        'Keep shell scripts under ~100 lines—beyond that, rewrite in Python or Go for proper testing and typing.',
      ],
      callout: {
        tone: 'warning',
        title: 'Hidden Cost of Polyglot Freedom',
        body: 'Ten microservices in five different languages rarely fail because of syntax—they fail at 2 AM when the only engineer who knows one runtime is on vacation.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Language Selection Review Checklist',
      summary: 'Answer these before picking a new language for a production service.',
      bullets: [
        'Does the team already have CI/CD, observability, and security scanning templates for it?',
        'Are the core hiring pool and on-call engineers comfortable maintaining it in 2 years?',
        'Does the runtime actually solve a bottleneck (cold start, RAM, SDK support) that current tools cannot?',
        'For legacy modernization: are contract tests protecting existing business behavior?',
      ],
    },
  ],
};
