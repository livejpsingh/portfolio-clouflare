import type { TutorialModuleData } from '../types';

export const sonarQualityGatesModule: TutorialModuleData = {
  id: 'uow-5-2-sonarqube',
  uowId: 'UoW-5.2',
  phase: 'Phase 5 · Testing, Security & Delivery',
  title: 'SonarQube, Testing Pyramid & DevSecOps Quality Gates',
  subtitle:
    'Shipping reliably with JUnit 5, Mockito, JaCoCo, Jest, Playwright/Cypress, SonarQube quality gates, Trivy, Snyk, and Dependabot.',
  difficulty: 'Zero → Pro',
  tags: ['SonarQube', 'JUnit 5', 'Mockito', 'JaCoCo', 'Playwright', 'Trivy', 'Snyk'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Automated Quality Gates Catch Bugs Before Humans Review Style',
      summary:
        'A quality gate is a pass/fail checkpoint in CI/CD that automatically blocks merges with failing tests, leaked secrets, vulnerable dependencies, or high-severity bugs.',
      bullets: [
        'Base of pyramid (fast & cheap): Unit tests (JUnit 5, Mockito, Jest) verify pure business logic in milliseconds.',
        'Middle layer: Integration & Contract tests (Testcontainers, local DynamoDB, OpenAPI contracts) verify real DB/API seams.',
        'Top layer (few & focused): E2E tests (Playwright, Cypress, Puppeteer) verify critical user journeys end-to-end.',
      ],
      callout: {
        tone: 'tip',
        title: 'Clean as You Code',
        body: 'In legacy repos with 50,000 existing smells, enforce SonarQube gates on NEW code (80%+ new-line coverage, 0 new blocker bugs/vulnerabilities) so teams improve immediately without stalling releases.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Maven/Gradle + JaCoCo + SonarQube Pipeline Wiring',
      summary:
        'Wire coverage reporting into your build so SonarQube reads real execution metrics instead of guessing.',
      bullets: [
        'JaCoCo produces target/site/jacoco/jacoco.xml during mvn verify.',
        'Fail the pull request automatically with sonar.qualitygate.wait=true.',
        'Separate fast unit tests (*Test.java) from slower integration tests (*IT.java) so developer feedback stays quick.',
      ],
      code: {
        title: 'ci-quality-gate.yml (GitHub Actions Example)',
        language: 'yaml',
        code: `- name: Build, Test & SonarQube Quality Gate
  run: >
    mvn -B verify org.sonarsource.scanner.maven:sonar-maven-plugin:sonar
    -Dsonar.projectKey=orders-service
    -Dsonar.qualitygate.wait=true
  env:
    SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}

- name: Scan Container Image (Trivy)
  run: trivy image --exit-code 1 --severity CRITICAL,HIGH orders-service:latest`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Testing Critical Business Rules with JUnit 5 & Mockito',
      summary:
        'Focus unit tests on edge cases, boundaries, and failure paths—not trivial getters and setters.',
      bullets: [
        'Follow Arrange → Act → Assert for crystal-clear test readability.',
        'Mock external boundaries (HTTP clients, clocks, queues), NOT internal value objects.',
        'Use parameterized tests (@ParameterizedTest) to cover boundary inputs cleanly.',
      ],
      code: {
        title: 'RefundPolicyTest.java (JUnit 5 + Mockito)',
        language: 'java',
        code: `@Test
void rejectsRefundWhenWindowExpired() {
    Order order = Order.settled(Instant.now().minus(Duration.ofDays(45)));
    when(orderRepo.findById("ORD-9")).thenReturn(Optional.of(order));

    assertThrows(RefundExpiredException.class,
        () -> refundService.issueRefund("ORD-9"));
    verify(paymentGateway, never()).refund(any());
}`,
      },
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Defense-in-Depth: SAST, SCA & Secret Scanning',
      summary:
        'SonarQube catches code bugs and maintainability debt; pair it with specialized dependency and container scanners.',
      bullets: [
        'SAST (SonarQube/SonarCloud, Apiiro): Finds SQLi, XSS, hardcoded secrets, and unsafe deserialization in your code.',
        'SCA (Dependabot, Snyk): Flags vulnerable transitive npm/Maven/pip packages and opens automated upgrade PRs.',
        'Container Scanning (Trivy): Blocks images shipping CRITICAL OS/OpenSSL CVEs before Kubernetes rollout.',
      ],
      callout: {
        tone: 'warning',
        title: 'Vanity Metric Trap',
        body: 'Chasing 95% global line coverage creates useless tests that assert nothing. Prioritize branch coverage and assertions on revenue, auth, and security paths.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'Quality Gate & Testing Checklist',
      summary: 'Confirm these five gates run automatically on every Pull Request.',
      bullets: [
        'Unit + integration tests run cleanly in CI with JaCoCo/Jest coverage reports?',
        'SonarQube quality gate blocks new blocker bugs, vulnerabilities, and security hotspots?',
        'Dependency scanning (Dependabot/Snyk) and container scanning (Trivy) enabled?',
        'Critical user journeys protected by at least 2–3 reliable Playwright/Cypress tests?',
        'Are secrets scanned before commit with zero plaintext credentials in git history?',
      ],
    },
  ],
};
