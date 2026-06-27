import {
  FeatureItem,
  StepItem,
  BenefitItem,
  TestimonialItem,
  PricingTier,
  FaqItem,
  TeamMember
} from "./types";

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: "feat-nlq",
    title: "Natural Language Queries",
    description: "Type queries in plain conversational English like 'Show monthly subscriber churn grouped by country' and watch our engine compile and run optimized SQL instantly.",
    iconName: "/images/Natural language queries.webp",
    isNew: true
  },
  {
    id: "feat-realtime",
    title: "Real-time Dashboards",
    description: "Assemble responsive data visualizers instantly. Drag widgets, embed live charts, and configure auto-refresh intervals that update metrics at sub-second speeds.",
    iconName: "/images/Real time dashborad.webp"
  },
  {
    id: "feat-insights",
    title: "AI Insights Engine",
    description: "Scan millions of records for subtle trends. Our deep learning anomaly detector highlights revenue changes, flags spikes, and explains the causality in clean human prose.",
    iconName: "/images/All insights engine.webp"
  },
  {
    id: "feat-predictive",
    title: "Predictive Analytics",
    description: "Unlock future-proof metrics. Harness advanced statistical machine learning models (exponential smoothing, ARIMA) to forecast demand, pipeline, and churn curves with confidence.",
    iconName: "/images/predicative analytics.webp"
  },
  {
    id: "feat-connectors",
    title: "Instant Data Connectors",
    description: "Connect to PostgreSQL, MySQL, BigQuery, Snowflake, ClickHouse, Stripe, Shopify, and Hubspot in seconds with 256-bit encrypted secure read-only protocols.",
    iconName: "/images/instant data connectors.webp",
    isNew: true
  },
  {
    id: "feat-collab",
    title: "Collaborative Workspaces",
    description: "Work seamlessly with cross-functional teams. Share live query states, annotate metrics collaboratively, and share interactive dashboards across departments in one click.",
    iconName: "/images/collabartive workspaces.webp"
  }
];

export const STEPS_DATA: StepItem[] = [
  {
    id: 1,
    title: "Connect & Index",
    subtitle: "Metadata Scanning",
    description: "Securely link your database or SaaS platform. QueryMetric maps your schema structures, column types, and relational foreign keys, maintaining non-invasive, read-only permissions with 0% storage of actual cell rows.",
    mockQuery: "postgresql://production_customer_data_prod",
    mockAction: "Scanning relational foreign keys and indices...",
    mockOutcome: "✓ 42 Tables with 148 relationship indices mapped successfully"
  },
  {
    id: 2,
    title: "Translate & Optimize",
    subtitle: "AI Query Compilation",
    description: "Ask business questions in natural English. Our semantic layer enriches the request with proprietary glossary rules, compiling highly optimized recursive common table expressions (CTEs) in standard SQL.",
    mockQuery: "Compare organic vs paid user purchase LTV trends over the last 12 months.",
    mockAction: "Compiling recursive JOIN queries with seasonal smoothing...",
    mockOutcome: "✓ SQL generated successfully (0.04s execution forecast) - Saved 3 hours"
  },
  {
    id: 3,
    title: "Visualize & Alert",
    subtitle: "Interactive Outputs",
    description: "Transform queries into modern charts with custom outlier detection automatically. Configure live metric alerting routines that broadcast key business deviations directly to Slack, Teams, or arbitrary webhooks.",
    mockQuery: "Plot trend line & dispatch alert to #sales-ops if LTV dips past -10%.",
    mockAction: "Synthesizing SVG interactive chart and hooking up Discord/Slack webhook...",
    mockOutcome: "✓ Automated Slack threshold alert listener configured successfully"
  }
];

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: "benefit-speed",
    stat: "25x",
    value: 25,
    suffix: "x",
    label: "Query Speedup",
    description: "Zero SQL writing required for business users; instant code generation and verification.",
    iconName: "/images/Query Speedup.webp"
  },
  {
    id: "benefit-accuracy",
    stat: "99.9%",
    value: 99.9,
    suffix: "%",
    label: "Compile Accuracy",
    description: "Relational-aware neural schema compiler guarantees clean, compile-safe, reliable SQL queries.",
    iconName: "/images/Compile Accuracy.webp"
  },
  {
    id: "benefit-hours",
    stat: "180+",
    value: 180,
    suffix: "+",
    label: "Engineer Hours Saved",
    description: "Devs and analysts save average of 180 hours/month by removing repetitive inquiry tickets.",
    iconName: "/images/Engineer Hours Saved.webp"
  },
  {
    id: "benefit-connectors",
    stat: "45+",
    value: 45,
    suffix: "+",
    label: "SaaS Connectors",
    description: "Ready-to-run secure connection tunnels across top industry tools and relational engines.",
    iconName: "/images/SaaS Connector.webp"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Robert Johns",
    role: " Director of Business Intelligence",
    company: "Enterprise Technology Company",
    quote: "QueryMetric has fundamentally changed how our teams interact with data. Instead of waiting days for reports, we can ask questions and receive actionable insights within minutes. The productivity gains have been remarkable.",
    avatarSeed: "sarah",
    metric: "Saved 24 hours of engineering work per week"
  },
  {
    id: "test-2",
    name: "Kiran Raj",
    role: " Chief Operating Officer",
    company: "Global Services Organization",
    quote: "The platform has enabled our leadership team to access real-time analytics without relying on technical resources. QueryMetric delivers the visibility we need to make confident decisions quickly.",
    avatarSeed: "marcus",
    metric: "0% database rows exposed, 100% security approved"
  },
  {
    id: "test-3",
    name: "Sony Rao",
    role: "VP of Strategy & Growth",
    company: " Financial Services Firm",
    quote: "The forecasting and predictive analytics features have provided valuable guidance for strategic planning. We are now identifying opportunities and risks much earlier than before.",
    avatarSeed: "elena",
    metric: "94% reduction in internal report requests"
  },
  {
    id: "test-4",
    name: "Dr. David Vance",
    role: " Head of Data Analytics",
    company: " SaaS Enterprise",
    quote: "Our analytics team was overwhelmed with recurring reporting requests. QueryMetric automated much of that workload, allowing our specialists to focus on higher-value initiatives.",
    avatarSeed: "david",
    metric: "$42k revenue loss avoided via predictive forecast warning"
  }
];

export const PRICING_DATA: PricingTier[] = [
  {
    id: "price-starter",
    name: "Developer Starter",
    priceMonthly: 49,
    priceYearly: 39,
    description: "Ideal for growing startups, freelancers, and small engineering teams getting started with automated intelligence.",
    features: [
      "Up to 3 secure database connectors",
      "500 AI-assisted SQL compiles / mo",
      "5 shared team dashboard spreadsheets",
      "Basic 6-hour query compilation caching",
      "Shared secure link dashboard sharing",
      "Next-day standard email support"
    ],
    ctaText: "Begin Free 14-Day Trial"
  },
  {
    id: "price-pro",
    name: "Team Professional",
    priceMonthly: 129,
    priceYearly: 99,
    description: "Optimized for scaling teams, data specialists, and agile organizations demanding granular multi-source visualization.",
    features: [
      "Unlimited secure database connectors",
      "Unlimited AI-assisted SQL compiles",
      "Unlimited draggable team dashboard sheets",
      "Real-time query auto-refresh schedule",
      "Machine learning predictive forecasters",
      "Custom channel alert webhooks (Slack, Teams)",
      "Priority 2-hour email & video workspace support"
    ],
    isPopular: true,
    ctaText: "Get Pro Access Now"
  },
  {
    id: "price-enterprise",
    name: "Sovereign Enterprise",
    priceMonthly: 399,
    priceYearly: 329,
    description: "Ultimate security, control, and dedicated computation clusters for multinational companies and security-sensitive organizations.",
    features: [
      "Dedicated Fine-tuned LLM agents",
      "Private VPC & On-Premises cloud deployments",
      "Full HIPAA & SOC-2 compliance parameters",
      "SAML Single Sign-On (SSO) integration",
      "Granular row & column data redact definitions",
      "Dedicated 24/7 designated support engineer SLA",
      "Custom billing terms with contract onboarding"
    ],
    ctaText: "Connect with Custom Engineer"
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is QueryMetric?",
    answer: "QueryMetric is an AI-powered data analytics and query intelligence platform that enables organizations to interact with enterprise data using natural language. Users can ask questions, generate insights, build dashboards, and automate reporting without requiring advanced SQL or BI expertise."
  },
  {
    id: "faq-2",
    question: " How does QueryMetric simplify business intelligence?",
    answer: "QueryMetric eliminates the complexity of traditional analytics tools by transforming natural language questions into intelligent data queries. This allows teams to access insights, trends, forecasts, and reports through a conversational AI experience rather than manually building dashboards or reports."
  },
  {
    id: "faq-3",
    question: " Can QueryMetric integrate with existing enterprise systems?",
    answer: "Yes. QueryMetric is designed to connect with a wide range of enterprise data sources, including SQL and NoSQL databases, cloud data warehouses, CRM platforms, ERP systems, business applications, analytics platforms, and data lakes, creating a unified intelligence layer across your organization."
  },
  {
    id: "faq-4",
    question: " What types of insights can QueryMetric generate?",
    answer: "The platform generates real-time business insights, trend analysis, anomaly detection, predictive forecasts, KPI monitoring, operational intelligence, customer analytics, and executive summaries. Insights are delivered in clear business language for both technical and non-technical users."
  },
  {
    id: "faq-5",
    question: "Is QueryMetric suitable for enterprise-scale deployments?",
    answer: "Absolutely. QueryMetric is built with enterprise scalability in mind, supporting large datasets, complex analytics workloads, high-volume query processing, and advanced reporting requirements while maintaining performance, reliability, and security standards."
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "team-1",
    name: "Dr. Elena Rostova",
    role: "Chief Executive & AI Lead",
    bio: "Former Principal Research scientist at DeepMind. PhD in Natural Language Processing from Stanford University.",
    image: "/images/Dr. Elena Rostova.webp"
  },
  {
    id: "team-2",
    name: "Aaron Sterling",
    role: "Chief Technology Officer",
    bio: "Ex-Lead Architect at database scale team Snowflake. Built real-time indexing logic that handles multi-petabyte datasets.",
    image: "/images/Aaron Sterling.webp"
  },
  {
    id: "team-3",
    name: "Diana Goh",
    role: "Head of Product Integrity",
    bio: "Distinguished designer with 10+ years at Stripe & Airbnb, focusing on developer experiences and high-fidelity analytical dashboards.",
    image: "/images/Diana Goh.webp"
  }
];
