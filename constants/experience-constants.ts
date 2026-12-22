import { type Experience } from "@/types/portfolio-types";

export const EXPERIENCES: Experience[] = [
  {
    title: "Software Engineer– Backend / Platform",
    job: "Schneider Electric · Bengaluru",
    date: "June 2025 - Present",
    contents: [
      "Designing and delivering scalable web applications using React, Next.js and Node.js.",
      "Leading cross-functional collaboration and shipping projects ahead of deadlines.",
      "Contributing to architecture decisions that keep codebases scalable and maintainable.",
      "Mentoring and upskilling team members, lifting overall productivity and code quality.",
      "Technical owner of 15+ Dockerized microservices on AWS EKS serving production ML models, sustaining 99.9% uptime across 50+ facilities through high availability, autoscaling and graceful degradation.",
      "Instrumented services with OpenTelemetry, Prometheus and Grafana, reducing mean time to detection by 67%; support production through on-call, incident response and root-cause analysis.",
      "Architected Kafka and RabbitMQ integrations with idempotent consumers and dead-letter queues, cutting incident investigation time by 70% (10 hours to 3 hours).",
    ],
  },
  {
    title: "Software Engineer Intern– Backend",
    job: "Schneider Electric · Bengaluru",
    date: "November 2024 - May 2025",
    contents: [
      "Implemented OAuth 2.0/JWT authentication and RBAC for 10K+ users across backend services, with Cedar policy-based authorization for permission checks.",
      "Wrote PyTest unit and regression suites across 20+ releases, catching 15+ regressions before production.",
      "Integrated five diagnostic ML models into FastAPI services on AWS EKS across 50+ facilities, cutting diagnostic time by 40% (10 to 6 minutes) with Redis caching and request batching.",
      "Mentored junior developers and grew the team's overall skillset.",
      "Led a team of developers to deliver complex projects on time with React, Next.js and Node.js.",
      "Streamlined workflows and code review standards across teams.",
      "Debugged and resolved production issues quickly to keep products running smoothly.",
      "Built Azure/.NET services, including an Auth/Audit service, a Margin Tracker and a DICOM service.",
    ],
  },
  {
    title: "Backend Software Engineer (Startup, B2B SaaS)",
    job: "Flipr Innovations · Bengaluru",
    date: "April 2024 - September 2024",
    contents: [
      "Developed 5+ Python/FastAPI and Go microservices on AWS for a multi-tenant B2B SaaS platform handling 1M+ daily requests, improving p99 latency by 35%.",
      "Developed dynamic web apps using React, Next.js, JavaScript, HTML and CSS.",
      "Optimized 50+ REST and GraphQL endpoints through MySQL schema redesign and composite indexing, reducing query time by 45%.",
      "Built responsive, accessible UIs that improved user satisfaction.",
      "Built third-party webhook integrations and async workflows on RabbitMQ with idempotency, retries and dead-letter queues, eliminating 200+ duplicate events weekly and cutting API errors by 60%.",
      "Integrated REST APIs and dynamic data visualisation to enhance interactivity.",
      "Implemented CI/CD with automated Docker builds and 95% test-coverage gates, reducing release-related incidents by 50%.",
    ],
  },
];
