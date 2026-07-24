import kevalImg from "@/assets/keval/keval-panchasara.png";
import ajayImg from "@/assets/ajay/ajay-nikam.png";
import roushanImg from "@/assets/roushan/roushan-singh.png";
import sagarImg from "@/assets/sagar/sagar-maheta.png";
import satyamImg from "@/assets/satyam/satyam-singh.png";
import krishnaImg from "@/assets/krishna/krishna-patel.png";
import meetImg from "@/assets/meet/meet-shah.png";
import ayushImg from "@/assets/ayush/ayush-khamar.png";
import gopikaImg from "@/assets/gopika/gopika-jani.jpg";

export type SocialLink = { label: string; href: string; icon: string };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
  current: boolean;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  highlights?: string[];
  icon: string;
};

export type CertificationItem = {
  name: string;
  issuer: string;
  year: string;
  icon: string;
};

export type SkillCategory = {
  title: string;
  icon: string;
  skills: string[];
};

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
  featured: boolean;
  gradient: string;
};

export type Profile = {
  id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  resumePdfUrl?: string;
  profileImage?: string;
  stats: { value: string; label: string }[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  certifications: CertificationItem[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  socialLinks: SocialLink[];
  availability?: string;
  interests?: string[];
  languages?: { name: string; level: string }[];
};

const kevalProfile: Profile = {
  id: "keval-panchasara",
  name: "Keval Panchasara",
  title: "Software Engineer",
  tagline: ".NET Software Engineer",
  bio: "I'm a .NET Software Engineer with 4+ years of experience. I specialize in advanced architecture design, including CQRS and RMQ, to enable high-performance and reliable applications. Passionate about delivering well-defined and robust solutions, I thrive in creating efficient systems that scale with business growth.",
  email: "kevalpanchasara45@gmail.com",
  phone: "+91 91040 13891",
  location: "Bangalore, India",
  linkedIn: "https://linkedin.com/in/keval-panchasara",
  resumePdfUrl: "/resume/keval/Keval-Panchasara-Resume.pdf",
  profileImage: kevalImg,
  availability: "Available for opportunities",
  stats: [
    { value: "4+", label: "Years Exp." },
    { value: "10+", label: "Projects" },
    { value: "5+", label: "Tech Stacks" },
  ],
  experiences: [
    {
      role: "Freelancer",
      company: "Self-employed",
      period: "02/2026 – Present",
      location: "Bangalore, India",
      description:
        "Working as an independent freelancer, delivering .NET-based software solutions and architecture consulting for clients. Building scalable applications with modern practices including CQRS, microservices, and cloud technologies. Available for project-based and contract engagements.",
      tags: [".NET", "Freelance", "Software Development", "Consulting"],
      current: true,
    },
    {
      role: "Software Engineer",
      company: "TechExtensor Private Limited",
      period: "01/2023 – 01/2026",
      location: "Ahmedabad, India",
      description:
        "TechExtensor is a dynamic web development service provider committed to delivering up-to-date solutions and ensuring customer satisfaction from day one. Collaborated on enhancing a Workflow Management System with user-defined workflow configurations: implemented CQRS architecture for improved data handling, integrated RabbitMQ for messaging, utilized HangFire for background task scheduling, and incorporated SignalR for real-time communication, resulting in a more scalable and responsive application. Also collaborated on a web-based data collection and automation system (web + mobile) for workplace safety compliance and operational efficiency with customizable digital forms and real-time reporting (MVC, Azure). Worked on internal corporate systems with comprehensive unit tests and SQL-to-LINQ conversions to improve data handling and reliability in monolithic architecture.",
      tags: [".NET", "CQRS", "RabbitMQ", "HangFire", "SignalR", "MVC", "Azure", "LINQ"],
      current: false,
    },
    {
      role: "Trainee & Junior Developer",
      company: "iQue Ideas",
      period: "04/2019 – 04/2020",
      location: "India",
      description:
        "Started career as a trainee and transitioned to junior developer. Gained hands-on experience in software development, coding practices, and team collaboration. Contributed to development tasks under mentorship and supported ongoing projects.",
      tags: [".NET", "Software Development", "Trainee"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "Bachelor in Computer Engineering",
      institution: "L. D. College of Engineering (GTU)",
      period: "07/2020 – 04/2023",
      icon: "🎓",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Swarrnim Startup & Innovation University",
      period: "07/2017 – 04/2020",
      icon: "📚",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "Backend & Architecture",
      icon: "⚙️",
      skills: [".NET 8", ".NET 9", "ASP.NET Core", "Clean Architecture", "CQRS", "MediatR", "REST APIs", "LINQ", "MVC"],
    },
    {
      title: "Data & Persistence",
      icon: "🗄️",
      skills: ["Entity Framework Core", "PostgreSQL", "SQL Server", "MongoDB", "Redis", "Cosmos DB"],
    },
    {
      title: "Messaging & Real-Time",
      icon: "📡",
      skills: ["RabbitMQ", "MassTransit", "SignalR", "WebSocket", "Azure Service Bus"],
    },
    {
      title: "Auth, Security & Identity",
      icon: "🔐",
      skills: ["OpenIddict", "OAuth 2.0", "JWT", "ASP.NET Core Identity", "BCrypt", "Multi-Tenant"],
    },
    {
      title: "DevOps, Cloud & Tools",
      icon: "☁️",
      skills: ["Azure", "Azure Functions", "Hangfire", "Docker", "CI/CD", "Git", "Azure DevOps", "GitHub Actions", "Serilog", "FluentValidation", "Polly"],
    },
    {
      title: "Integration & Extensibility",
      icon: "🔌",
      skills: ["MailKit", "Twilio", "SendGrid", "Microsoft Graph", "Webhooks", "NuGet", "Roslyn", "Scriban", "Unit Testing"],
    },
  ],
  projects: [
    {
      title: "Code Executor",
      description:
        "Secure multi-tenant dynamic code execution service for C# and JavaScript. Compiles and runs user code in a controlled environment with Roslyn and Jint. Features: REST API, CQRS pipeline, NuGet package support, real-time C# debugger via SignalR, Scriban templates, security validation, resource limits, and multi-tenant isolation for online coding, assessment, and scriptable workflows.",
      tags: [".NET 8", "Roslyn", "Jint", "CQRS", "SignalR", "NuGet", "Scriban"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "CodeRepoIntegration",
      description:
        "Unified repository management service integrating GitHub, GitLab, Bitbucket, and Azure DevOps through a single API. Clean Architecture with MediatR CQRS, EF Core (SQL Server/PostgreSQL), RabbitMQ (MassTransit), Redis caching, and JWT auth. Features: repos, branches, commits, pull requests, analytics, naming convention enforcement, and workspace-scoped multi-tenancy.",
      tags: [".NET 9", "MediatR", "EF Core", "RabbitMQ", "Redis", "Multi-Provider"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "ProjectBridge",
      description:
        "Enterprise multi-platform project management data migration system. Migrates tasks and issues between Jira, Monday.com, Asana, Azure DevOps, Zoho Projects, and ElevateHQ. Clean Architecture with EF Core (PostgreSQL), RabbitMQ (MassTransit), Redis, Hangfire, SignalR for real-time progress, EPPlus/CsvHelper, and extensible provider SDK.",
      tags: [".NET 8", "EF Core", "RabbitMQ", "Hangfire", "SignalR", "Multi-Platform"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "Workflow Management System",
      description:
        "Multi-tenant workflow management system for case management, workflows, and workflow operations. .NET 9 with Clean Architecture, CQRS, EF Core, MongoDB, RabbitMQ (MassTransit), Redis, Hangfire, SignalR, custom webhooks, Serilog, and JWT. Microservices: WebSocketService, PostActionsService, HangfireJobsService.",
      tags: [".NET 9", "CQRS", "MongoDB", "RabbitMQ", "SignalR", "Hangfire"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
    {
      title: "EmailSyncService",
      description:
        "Multi-provider email sync and management (Gmail, Outlook, IMAP) with a single API for accounts, folders, messages, rules, and scheduling. .NET 8 with EF Core (PostgreSQL), RabbitMQ, Redis, MailKit, Microsoft Graph, MediatR CQRS, OAuth/token refresh. Dedicated workers: Sync, Schedule, TokenRefresh, Retry; event-driven via RabbitMQ.",
      tags: [".NET 8", "EF Core", "RabbitMQ", "MailKit", "OAuth", "Workers"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-green-500/20 to-primary/10",
    },
    {
      title: "Standard Operating Procedure System (Helix)",
      description:
        "Standard Operating Procedure (SOP) management system with workflow requests, anonymous sessions, voice sign-off (Azure Speech), and Power BI reporting. .NET 9 with EF Core, Azure Cosmos DB, Azure Service Bus, OpenIddict, JWT, SendGrid, NLog, Autofac. Azure Functions for bulk approval, polling, archiving, and GenAI integration.",
      tags: [".NET 9", "Cosmos DB", "Azure Service Bus", "OpenIddict", "Power BI", "Azure Functions"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-blue-500/20 to-primary/10",
    },
    {
      title: "IdentityService",
      description:
        "OpenID Connect and OAuth 2.0 identity provider microservice with OpenIddict. Multi-tenant resolution (subdomain/header/query), external auth (Google, Microsoft), session management, optional MFA (TOTP). Clean Architecture with MediatR, MassTransit/RabbitMQ, ASP.NET Core Identity, EF Core (PostgreSQL), BCrypt, JWT.",
      tags: [".NET 8", "OpenIddict", "OAuth 2.0", "Multi-Tenant", "MassTransit", "EF Core"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-indigo-500/20 to-primary/10",
    },
    {
      title: "NotificationService",
      description:
        "Multi-channel notification microservice: email (SMTP, Brevo, SendGrid), SMS (Twilio), push (Firebase), in-app (WebSocket), and webhooks. Workspace-scoped, RabbitMQ event-driven pipeline, EF Core (PostgreSQL), Redis cache, Polly resilience, background retry service. MediatR CQRS and FluentValidation.",
      tags: [".NET 8", "RabbitMQ", "WebSocket", "Multi-Channel", "EF Core", "Polly"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-teal-500/20 to-primary/10",
    },
    {
      title: "WhatsApp Business API Integration",
      description:
        "Proof-of-concept for WhatsApp Business API via Twilio. Webhook for incoming text, audio, PDF, and media; send message and media endpoints; status callbacks. .NET 9 with Serilog, in-memory cache, health checks, and organized media storage (audio, pdfs, images, videos).",
      tags: [".NET 9", "Twilio", "WhatsApp", "Webhook", "Serilog"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-emerald-500/20 to-primary/10",
    },
    {
      title: "Neuro-Health Care Platform",
      description:
        "Healthcare software platform for community-based providers delivering value-based care. Connects the full care continuum with integrated clinical workflows, EHR, analytics, and patient engagement. AI-enabled solutions for population health and care coordination; supports digitization across care settings including behavioral health, therapy, and home health.",
      tags: ["Healthcare", "EHR", "Clinical Workflows", "Analytics", "AI", "Value-Based Care"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-orange-500/20 to-primary/10",
    },
    {
      title: "COR - Clothes On Rent",
      description:
        "E-commerce platform that allows customers to get products on rent. Connects customers for clothing orders related to festivals, theme programs, or special occasions. Features: rent clothes, manage orders, track shipments, view history, multiple payment options, offers, home delivery and returns.",
      tags: ["E-commerce", "Rental", "Web"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Krushi Bazaar",
      description:
        "Platform to help Indian farmers modernize farming practices and gain agricultural knowledge. Buy/sell agricultural products, farming tools, seeds, fertilizers, insecticides, and pesticides. Direct trade between buyers and farmers (no middleman). Provides government schemes and latest news to farmers.",
      tags: ["Agriculture", "Marketplace", "Web"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/keval-panchasara", icon: "💼" },
    { label: "Email", href: "mailto:kevalpanchasara45@gmail.com", icon: "✉️" },
  ],
  interests: ["Coding", "AI Tools", "Bike Riding", "Gaming"],
  languages: [
    { name: "English", level: "Limited Working Proficiency" },
    { name: "Hindi", level: "Professional Working Proficiency" },
    { name: "Gujarati", level: "Full Professional Proficiency" },
  ],
};

const ajayProfile: Profile = {
  id: "ajay-nikam",
  name: "Ajay Nikam",
  title: "Senior Web Developer",
  tagline: "WordPress & Web Developer",
  bio: "Creative and results-driven Web Developer with 4+ years of experience specializing in high-end WordPress website design and custom web solutions. Experienced in building responsive, SEO-optimized and conversion-focused websites for international clients, with strong focus on UI/UX, performance, and modern web standards.",
  email: "ajaynikam0910@gmail.com",
  phone: "+91 70008 30320",
  location: "Bhopal, India",
  resumePdfUrl: "/resume/ajay/Ajay-Nikam-Resume.pdf",
  profileImage: ajayImg,
  availability: "Available for freelance and full-time roles",
  stats: [
    { value: "4+", label: "Years Exp." },
    { value: "50+", label: "Websites Delivered" },
    { value: "3+", label: "Tech Stacks" },
  ],
  experiences: [
    {
      role: "Senior Web Developer",
      company: "WenLice Private Limited",
      period: "10/2025 – Present",
      location: "Noida, India",
      description:
        "Leading WordPress and front-end development for WenLice clients, delivering high-quality corporate websites, landing pages, and marketing sites. Responsible for architecture, UI/UX implementation, performance optimization, and SEO strategy, while collaborating closely with designers and stakeholders to align technical delivery with business goals.",
      tags: [
        "WordPress",
        "Elementor Pro",
        "WooCommerce",
        "UI/UX",
        "SEO",
        "Performance Optimization",
        "Client Communication",
      ],
      current: true,
    },
    {
      role: "Web Developer",
      company: "Amazing Web Design",
      period: "09/2021 – 09/2025",
      location: "Bhopal, India",
      description:
        "Developed 50+ professional WordPress websites for international and domestic clients. Built high-converting business, eCommerce and booking websites using custom themes and Elementor Pro. Integrated advanced booking systems, WooCommerce stores and Stripe/payment gateways, with strong focus on performance, Core Web Vitals and SEO.",
      tags: [
        "WordPress",
        "Elementor Pro",
        "WooCommerce",
        "Booking Systems",
        "SEO",
        "Performance Optimization",
      ],
      current: false,
    },
    {
      role: "Trainee Web Developer",
      company: "Self-paced Web Development Training",
      period: "2019 – 2021",
      location: "Bhopal, India",
      description:
        "Completed intensive self-paced training in modern web development with a focus on WordPress and front-end technologies. Gained hands-on experience with HTML5, CSS3, JavaScript, Elementor Pro, WooCommerce, responsive design, and on-page SEO by building practice projects and small client websites.",
      tags: [
        "WordPress",
        "Elementor Pro",
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Design",
        "SEO",
      ],
      current: false,
    },
  ],
  educations: [
    {
      degree: "Bachelor of Commerce (B.Com)",
      institution: "Barkatullah University",
      period: "2016 – 2019",
      icon: "🎓",
    },
    {
      degree: "Higher Secondary - Commerce",
      institution: "Pooja Convent School",
      period: "2015 – 2016",
      icon: "📚",
    },
    {
      degree: "High School",
      institution: "Chhatrasaal Public School",
      period: "2013 – 2014",
      icon: "🏫",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "WordPress Development",
      icon: "🧩",
      skills: [
        "Advanced WordPress",
        "Custom Theme Development",
        "Elementor Pro",
        "WooCommerce",
        "Booking Systems",
      ],
    },
    {
      title: "Frontend & UI",
      icon: "🎨",
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Mobile-First Design", "UI/UX Principles"],
    },
    {
      title: "Performance & SEO",
      icon: "🚀",
      skills: [
        "Website Speed Optimization",
        "Core Web Vitals",
        "On-page SEO",
        "Technical SEO",
        "Website Security",
        "Performance Tuning",
      ],
    },
    {
      title: "Design & Tools",
      icon: "🛠️",
      skills: ["Figma to WordPress", "Landing Page Design", "Website Maintenance", "Support"],
    },
  ],
  projects: [
    {
      title: "The Dreamer Media (Portfolio Site)",
      description:
        "High-end WordPress portfolio website focused on visual storytelling and lead generation for a creative media brand.",
      tags: ["WordPress", "Elementor Pro", "Portfolio", "Responsive Design"],
      link: "https://thedreamermedia.com/",
      github: "#",
      featured: true,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Hydrographics India",
      description:
        "Business website for hydrographics services with service pages, galleries and inquiry funnels optimized for SEO and mobile.",
      tags: ["WordPress", "Business Website", "SEO"],
      link: "https://hydrographicsindia.com/",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "DNAMart eCommerce Store",
      description:
        "Online store built on Shopify for DNAMart with product catalog, cart and checkout optimized for conversions.",
      tags: ["Shopify", "eCommerce", "Conversion Optimization"],
      link: "https://dnamart.in/",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "IRES World Website",
      description:
        "Custom static website using HTML/CSS for a professional services brand, focusing on clarity, accessibility and mobile-first design.",
      tags: ["HTML", "CSS", "Responsive Design"],
      link: "https://iresworld.com/",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/ajay-nikam-1b34a3385", icon: "💼" },
    { label: "Email", href: "mailto:ajaynikam0910@gmail.com", icon: "✉️" },
    { label: "Phone", href: "tel:+917000830320", icon: "📞" },
  ],
};

const roushanProfile: Profile = {
  id: "roushan-singh",
  name: "Roushan Singh",
  title: "Senior Data Engineer",
  tagline: "Senior Data Engineer",
  bio: "Senior Data Engineer with 4+ years of hands-on experience in Azure Databricks, Azure Data Factory, Azure Data Lake and SQL databases. Proficient in PySpark and SQL, with a proven track record in migrating on-premises workflows to Azure, optimizing SQL queries and enhancing ETL processes. Demonstrated expertise in building, managing, and optimizing data pipelines ensuring accuracy, efficiency, and best practices.",
  email: "roushansingh1325@gmail.com",
  phone: "+91 93274 71752",
  location: "Bangalore, India",
  linkedIn: "https://linkedin.com/in/roushan-singh",
  resumePdfUrl: "/resume/roushan/Roushan-Singh-Resume.pdf",
  profileImage: roushanImg,
  availability: "Available for opportunities",
  stats: [
    { value: "4+", label: "Years Exp." },
    { value: "6+", label: "Projects" },
    { value: "5+", label: "Tech Stacks" },
  ],
  experiences: [
    {
      role: "Senior Data Engineer",
      company: "Bandhan Technologies",
      period: "12/2025 – Present",
      location: "Bangalore, India",
      description:
        "Solar Energy Project | Azure. Designed and maintained scalable ETL pipelines using Azure Data Factory (ADF). Developed distributed data transformation workflows using Azure Databricks (PySpark). Implemented Delta Lake architecture on ADLS Gen2 for optimized storage and performance. Applied partitioning, performance tuning, and cost optimization strategies. Integrated data with Azure SQL for analytics and reporting. Implemented data quality validation, monitoring, and error-handling frameworks.",
      tags: ["Azure Data Factory", "Azure Databricks", "PySpark", "Delta Lake", "ADLS Gen2", "Azure SQL", "ETL"],
      current: true,
    },
    {
      role: "Data Engineer",
      company: "TechExtensor",
      period: "05/2025 – 11/2025",
      location: "Ahmedabad, India",
      description:
        "DMart Ready DataLake (Client: DMart): Managed end-to-end Databricks data pipeline workflows, overseeing ADF-based ingestion, PySpark transformation jobs, and Delta Lake storage operations. Ensured stability and reliability through continuous monitoring, performance tuning, and proactive resolution of pipeline issues. Implemented robust orchestration and alerting for high pipeline availability and data quality. DataShoot Migration: Developed specialized connectors for diverse data sources (relational and NoSQL). Built intelligent parsing engines with automatic schema detection. Designed migration converters for seamless data transfer across databases and formats. Implemented parallel processing strategies to optimize performance and reduce migration time.",
      tags: ["Azure Databricks", "Azure Data Factory", "PySpark", "Delta Lake", "ADF", "ETL"],
      current: false,
    },
    {
      role: "Data Engineer (Virgin Data Warehouse)",
      company: "Crysla",
      period: "05/2023 – 04/2025",
      location: "Bangalore, India",
      description:
        "Developed scalable data solutions using Azure Data Lake, Azure Databricks, Azure Data Factory, and Snowflake to support large-scale B2B analytics workflows. Implemented optimized transformation logic in Databricks to ensure accuracy, consistency, and readiness of business-critical datasets. Improved overall data processing efficiency by 30% and reduced pipeline execution time by 50%, enabling faster reporting and analytics.",
      tags: ["Azure Databricks", "Microsoft Azure", "Azure Data Factory", "MySQL", "PySpark", "Power BI"],
      current: false,
    },
    {
      role: "Data Engineer (FinSnowEdge)",
      company: "Harbinger Group",
      period: "06/2022 – 04/2023",
      location: "Pune, India",
      description:
        "Built scalable ADF–Azure Data Lake pipelines to ingest banking, portfolio, and financial API data; transformed and enriched datasets in Azure Databricks (PySpark) with SCD logic for account and customer tracking. Centralized curated data in Snowflake, developed Power BI dashboards (risk exposure, cash flow, portfolio performance), and automated workflows to improve reporting speed by 55% while ensuring compliance. Designed and automated pipelines in ADF to ingest, transform, and harmonize data from support, sales, billing, and revenue systems.",
      tags: ["Azure Databricks", "Azure Data Factory", "MySQL", "PySpark", "Snowflake", "Power BI"],
      current: false,
    },
    {
      role: "Data Engineer - Trainee",
      company: "RND Technosoft",
      period: "12/2021 – 05/2022",
      location: "Vapi, India",
      description:
        "Developed automated data validation scripts to ensure data integrity and consistency across multiple sources, reducing manual quality checks. Implemented data validation, cleansing, and deduplication to improve data integrity.",
      tags: ["Azure Databricks", "Microsoft Azure", "Azure Data Factory", "MySQL", "PySpark", "Power BI"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "B. Tech",
      institution: "National Institute of Technology, Mizoram",
      period: "Jun 2021",
      icon: "🎓",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "Languages & Data",
      icon: "📊",
      skills: ["PySpark", "Python", "Spark SQL", "MySQL", "Data Transformation", "Data Integration"],
    },
    {
      title: "Cloud & Pipelines",
      icon: "☁️",
      skills: ["Microsoft Azure", "Azure Databricks", "Azure Data Factory", "Azure Data Lake", "Azure Storage", "ETL"],
    },
    {
      title: "AWS & Tools",
      icon: "🔧",
      skills: ["AWS", "S3", "Glue", "Lambda", "Redshift", "Athena"],
    },
    {
      title: "Visualization & Collaboration",
      icon: "📈",
      skills: ["Power BI", "Data Visualization", "Jira", "Data Pipeline"],
    },
  ],
  projects: [
    {
      title: "DMart Ready DataLake",
      description:
        "End-to-end Databricks data pipeline for DMart with ADF-based ingestion, PySpark transformation jobs, and Delta Lake storage. Implemented orchestration and alerting for high availability and consistent data quality.",
      tags: ["Azure Databricks", "ADF", "PySpark", "Delta Lake"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "DataShoot Migration",
      description:
        "Enterprise-grade migration project with custom connectors and converters for seamless data transfer across databases and formats. Built intelligent parsing engines with automatic schema detection and parallel processing for optimized performance.",
      tags: ["Data Migration", "Connectors", "PySpark", "ETL"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "Virgin Data Warehouse",
      description:
        "Scalable B2B analytics solution using Azure Data Lake, Databricks, ADF, and Snowflake. Achieved 30% improvement in data processing efficiency and 50% reduction in pipeline execution time.",
      tags: ["Azure", "Snowflake", "Power BI", "Databricks"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "FinSnowEdge - Financial Data Platform",
      description:
        "Banking and portfolio data pipelines with ADF, Azure Data Lake, and Databricks. Power BI dashboards for risk exposure, cash flow, and portfolio performance. Reporting speed improved by 55% with compliance focus.",
      tags: ["Azure", "Snowflake", "Power BI", "SCD"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/roushan-singh-721599339", icon: "💼" },
    { label: "Email", href: "mailto:roushansingh1325@gmail.com", icon: "✉️" },
  ],
};

const sagarProfile: Profile = {
  id: "sagar-maheta",
  name: "Sagar Maheta",
  title: "Co-Founder & CTO",
  tagline: "Co-Founder & CTO",
  bio: "Co-Founder & CTO with 7+ years of hands-on experience designing, developing, and implementing scalable applications and AI solutions. Proven expertise in Technology Leadership, Start-up Management, and Automation Architecture. Currently leading technology strategy at Agentix Tech Pvt Ltd, leveraging deep technical expertise in Machine Learning (NLP, Computer Vision) and full-stack development to drive business innovation.",
  email: "sagarmaheta15@gmail.com",
  phone: "+91 84016 21336",
  location: "Surat, Gujarat, India",
  linkedIn: "https://linkedin.com/in/sagarmaheta",
  resumePdfUrl: "/resume/sagar/Sagar-Maheta-Resume.pdf",
  profileImage: sagarImg,
  availability: "Open to opportunities",
  stats: [
    { value: "7+", label: "Years Exp." },
    { value: "10+", label: "Projects" },
    { value: "15+", label: "Tech Stacks" },
  ],
  experiences: [
    {
      role: "Head Of Technology",
      company: "Agentix Tech Private Limited",
      period: "01/2025 – Present",
      location: "Ahmedabad, India",
      description:
        "Agentix Tech Pvt Ltd is an ML/AI and AI Automation service and consultation provider. Leading the company's technology strategy and driving automation initiatives.",
      tags: ["ML/AI", "AI Automation", "Technology Leadership", "Start-up"],
      current: true,
    },
    {
      role: "Tech Lead | Machine Learning Engineer",
      company: "TechExtensor Private Limited",
      period: "01/2023 – Present",
      location: "Ahmedabad, India",
      description:
        "Tech Extensor Pvt Ltd is an agile custom application services provider. Team Management: Managed a team of 5+ developers. Project Oversight: Oversaw multiple software development projects from planning to deployment. Collaboration: Facilitated clear communication within the team and with stakeholders. Project Architecture: Designed scalable project architecture and managed maintenance of existing projects. Resource Management: Efficiently managed time and resources using Agile methodology for on-time deliverables.",
      tags: ["Team Leadership", "ML/AI", "Agile", "Project Architecture", "AWS", "PostgreSQL"],
      current: false,
    },
    {
      role: "Full Stack Developer",
      company: "Trilochan Technologies",
      period: "08/2018 – 12/2022",
      location: "Surat, India",
      description:
        "Auto-Scaling IoT Development: Developed and managed an enterprise-level Auto-Scaling IoT solution using MERN with AWS services (EC2, ELB, Route 53, S3, IAM). Quiz Game Development: Developed and managed a Quiz Game (iOS, Android) for multiple users across organizations using SWIFT for iOS and KOTLIN for Android. Facial Recognition Attendance System: Developed and managed a Facial Recognition Attendance System.",
      tags: ["MERN", "AWS", "IoT", "Swift", "Kotlin", "iOS", "Android"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "Master of Computer Application",
      institution: "Bhagwan Mahavir College (GTU)",
      period: "03/2018 – 03/2020",
      gpa: "69.82%",
      icon: "🎓",
    },
    {
      degree: "Bachelor of Computer Application",
      institution: "D.V.P College (SAU)",
      period: "03/2015 – 03/2018",
      gpa: "73.76%",
      icon: "📚",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "Leadership & AI",
      icon: "🤖",
      skills: ["Leadership", "Gen-AI Development", "Custom ML Model Building", "Start-up Management", "Automation Architecture"],
    },
    {
      title: "Full Stack & Mobile",
      icon: "⚙️",
      skills: ["Node.js", "Next.JS", "React.Js", "Flutter", "iOS", "Android", "React-Native", "Swift", "Dart"],
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      skills: ["AWS", "Firebase", "Linux", "CI/CD", "DevOps", "IoT"],
    },
    {
      title: "Data & Backend",
      icon: "🗄️",
      skills: ["Python", "MongoDB", "MySQL", "MS-SQL", "SQLite", "PostgreSQL"],
    },
  ],
  projects: [
    {
      title: "Auto-Scaling IoT Solution",
      description:
        "Enterprise-level auto-scaling IoT solution developed and managed using MERN stack with AWS services (EC2, ELB, Route 53, S3, IAM). Built at Trilochan Technologies.",
      tags: ["MERN", "AWS", "IoT", "EC2", "S3"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Quiz Game (iOS & Android)",
      description:
        "Quiz game for multiple users across organizations on iOS and Android. Developed and managed using Swift for iOS and Kotlin for Android. Built at Trilochan Technologies.",
      tags: ["Swift", "Kotlin", "iOS", "Android"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "E-Commerce Applications (Android)",
      description:
        "Developed and managed various e-commerce applications using Kotlin and Java for Android. Built at Trilochan Technologies.",
      tags: ["Kotlin", "Java", "Android", "E-Commerce"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "IoT-Based Applications (iOS)",
      description:
        "Developed and managed various e-commerce and IoT-based applications for iOS. Built at Trilochan Technologies.",
      tags: ["iOS", "IoT", "E-Commerce"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
    {
      title: "Facial Recognition Attendance System",
      description:
        "Facial recognition attendance system using Java Android (custom SDK), React JS, and Node JS. Developed and managed at Trilochan Technologies.",
      tags: ["Java", "Android", "React JS", "Node JS", "Custom SDK"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-green-500/20 to-primary/10",
    },
    {
      title: "Multi-Platform Mobile & Flutter Projects",
      description:
        "Oversaw multiple software development projects from planning to deployment. Led development and code review for Flutter, iOS, and Android platforms. Designed scalable architecture and managed team of 5 developers. TechExtensor Private Limited.",
      tags: ["Flutter", "iOS", "Android", "Agile", "Team Leadership"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-blue-500/20 to-primary/10",
    },
    {
      title: "Event Management",
      description:
        "Allows managing different types of events and inviting guests via mail and QR codes. Guests can attend the event after authorizing with QR. (04/2019 – 07/2019). Personal project. Tech Stack: React.JS, Firebase, Android.",
      tags: ["React.JS", "Firebase", "Android"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-indigo-500/20 to-primary/10",
    },
    {
      title: "Loot Dhamaka",
      description:
        "Category and sub-category based offers and rewards. Users can join with a small amount via integrated payment gateway. Lottery management system generates results automatically. (02/2020 – 06/2020). Personal project. Tech Stack: MERN, Android/Kotlin.",
      tags: ["MERN", "Android", "Kotlin", "Payment Gateway"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-teal-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/sagarmaheta", icon: "💼" },
    { label: "Email", href: "mailto:sagarmaheta15@gmail.com", icon: "✉️" },
  ],
  interests: ["Skating", "Coding", "Photography"],
  languages: [
    { name: "English", level: "Full Professional Proficiency" },
    { name: "Hindi", level: "Full Professional Proficiency" },
    { name: "Gujarati", level: "Full Professional Proficiency" },
  ],
};

const satyamProfile: Profile = {
  id: "satyam-singh",
  name: "Satyam Singh",
  title: "Software Engineer",
  tagline: "Full Stack Engineer",
  bio: "Software Engineer with experience in building enterprise-grade systems using Spring Boot, Angular, and Node.js. Skilled in event-driven architecture, REST APIs, and distributed systems. Passionate about clean code, design patterns, and scalable solutions.",
  email: "satyamsingh2004@gmail.com",
  phone: "+91 82398 98929",
  location: "India",
  linkedIn: "https://linkedin.com/in/satyamsingh",
  resumePdfUrl: "/resume/satyam/Satyam-Singh-Resume.pdf",
  profileImage: satyamImg,
  availability: "Open to opportunities",
  stats: [
    { value: "4+", label: "Years Exp." },
    { value: "5+", label: "Projects" },
    { value: "10+", label: "Tech Stacks" },
  ],
  experiences: [
    {
      role: "Software Engineer",
      company: "Securonix",
      period: "01/2025 – Present",
      location: "India",
      description:
        "Built enterprise-grade job scheduling service using Spring Boot with Repository-Template and Strategy design patterns, implementing flexible cron-based scheduling across multiple time intervals (seconds to months). Designed event-driven architecture using Kafka for asynchronous job processing and SQS for reliable task queuing. Developed robust REST APIs for job lifecycle management with comprehensive CRUD operations, implementing Builder and Factory patterns for complex request/response handling. Solved distributed task execution challenges by implementing database-level locking mechanisms and retry strategies, preventing concurrent execution conflicts in multi-instance deployments.",
      tags: ["Spring Boot", "Kafka", "AWS SQS", "REST APIs", "Design Patterns", "Distributed Systems"],
      current: true,
    },
    {
      role: "Full Stack Engineer",
      company: "Cubastion Consulting Pvt. Ltd.",
      period: "12/2021 – 01/2025",
      location: "India",
      description:
        "Digital Asset Finance Network: Built a microservices-based digital platform using Angular, ReactJS, NodeJS and Spring Boot REST API to streamline lending and borrowing of digital assets. Designed onboarding module and backend RESTful API, increasing real-time negotiation efficiency by 25% through automated RFQ creation and margin calls. Integrated Copper payment API and AWS KMS for secure transactions. Mentored junior developers and conducted code reviews. Implemented caching with Memcached and database optimization, reducing API loading times by 30%. Insurance Claims Platform: Developed responsive claims surveyor platform using Angular 14 and Spring Boot, increasing claims processing efficiency by 30%. Automated claim generation via Spring Boot REST API with Spring Data JPA, reducing manual data entry by 50%. Utilized Hibernate ORM and Spring Security for secure access control.",
      tags: ["Angular", "Node.js", "Spring Boot", "PostgreSQL", "Kafka", "AWS", "Microservices"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "B.E. / B.Tech in Computer Science and Engineering",
      institution: "National Institute of Technology, Mizoram",
      period: "2021",
      icon: "🎓",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "Languages",
      icon: "💻",
      skills: ["Java", "TypeScript", "JavaScript", "Python"],
    },
    {
      title: "Frameworks",
      icon: "⚙️",
      skills: ["Angular", "Spring Boot", "Node.js", "Express.js"],
    },
    {
      title: "Tools & Cloud",
      icon: "☁️",
      skills: ["SQL", "AWS", "Kafka", "Docker", "Jenkins", "ArgoCD"],
    },
  ],
  projects: [
    {
      title: "Real-Time Quiz Application",
      description:
        "Real-time quiz platform where admins manage questions and users participate in live quizzes, earning points for correct answers. WebSocket enables live communication so all users see the current question simultaneously. Dynamic leaderboard displays top scorers and winners at the end of each quiz.",
      tags: ["React", "Node.js", "WebSocket", "MongoDB"],
      link: "#",
      github: "https://github.com/binaryWar/Real-Time-Quiz-Application",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/satyamsingh", icon: "💼" },
    { label: "GitHub", href: "https://github.com/binaryWar", icon: "⌨️" },
    { label: "Email", href: "mailto:satyamsingh2004@gmail.com", icon: "✉️" },
  ],
};

const krishnaProfile: Profile = {
  id: "krishna-patel",
  name: "Krishna Patel",
  title: "Full Stack Developer",
  tagline: ".NET Core | React.js | Azure",
  bio: "Full Stack Developer with 5+ years of experience building scalable enterprise applications using .NET Core and React.js. I specialize in transforming complex business requirements into elegant, high-performance solutions. My expertise spans the complete development lifecycle—from architecting robust backend systems to crafting intuitive user interfaces.",
  email: "krishnapatel3082002@gmail.com",
  phone: "+91 9328293107",
  location: "Gujarat, India",
  linkedIn: "https://www.linkedin.com/in/krishna-patel-78090b252/",
  resumePdfUrl: "/resume/krishna/Krishna-Patel-Resume.pdf",
  profileImage: krishnaImg,
  availability: "Available for Opportunities",
  stats: [
    { value: "5+", label: "Years Exp." },
    { value: "8+", label: "Projects" },
    { value: "100%", label: "Satisfaction" },
  ],
  experiences: [
    {
      role: "Senior Software Developer",
      company: "WenLice",
      period: "09/2025 – Present",
      location: "Remote",
      description:
        "Built and deployed responsive websites using React.js, integrating RESTful APIs with secure backend services. Delivered a fully functional job portal and high-performance, data-driven web applications. Collaborated with clients to gather requirements, provide technical solutions, and ensure on-time delivery.",
      tags: ["React.js", "REST APIs", "Web Applications", "Client Delivery"],
      current: true,
    },
    {
      role: "Freelance Software Developer",
      company: "Self-Employed",
      period: "06/2025 – 08/2025",
      location: "Ahmedabad, India",
      description:
        "Developed C#/.NET automation tools for structured data extraction and processing, eliminating manual research workflows and improving operational efficiency. Delivered small-scale client projects, including custom dashboards, portfolio websites, and data-driven web apps.",
      tags: ["C#", ".NET", "Automation", "Data Extraction", "Web Apps"],
      current: false,
    },
    {
      role: "Software Developer",
      company: "TechExtensor",
      period: "06/2022 – 04/2025",
      location: "Ahmedabad, Gujarat",
      description:
        "Engineered scalable applications using .NET Core, ASP.NET MVC, and Entity Framework, reducing backend response times by 30%. Crafted responsive front-ends using HTML5, CSS3, and JavaScript, increasing user satisfaction and reducing UI issues by 25%. Orchestrated Agile sprint planning and drove a 15% increase in delivery velocity across 6+ release cycles. Mentored junior developers and conducted 120+ code reviews, improving codebase consistency and reducing bugs by 20%. Diagnosed and resolved critical production issues, achieving 99.9% uptime. Streamlined CI/CD workflows using Azure DevOps and Git, accelerating release velocity and reducing downtime by 40%. Integrated external REST APIs to enhance system capabilities, reducing data latency by 20%. Engineered internal .NET Core tools for API communication, background processing, and system monitoring, helping reduce backend latency by 30%.",
      tags: [".NET Core", "ASP.NET MVC", "Entity Framework", "React", "Azure DevOps", "REST APIs", "Agile", "CI/CD"],
      current: false,
    },
    {
      role: "Software Developer",
      company: "Emgage",
      period: "07/2021 – 06/2022",
      location: "Ahmedabad, Gujarat",
      description:
        "Upgraded HRMS modules with .NET Core and MVC, enhancing data processing efficiency by 20% across payroll and attendance. Refactored front-end using HTML, CSS, and JavaScript, decreasing reported UI issues by 35% and improving accessibility. Resolved 40+ production issues, sustaining application performance and ensuring 99.9% service uptime. Connected third-party systems via secure REST APIs, fully automating data syncs and saving an estimated 8+ hours of manual entry per week for HR staff. Collaborated with QA and support teams to resolve bugs efficiently, improving resolution turnaround by 25%. Authored internal guides and technical documentation to accelerate onboarding and knowledge transfer by 50%. Implemented HIPAA and PCI DSS security measures within the codebase, resulting in successful compliance audits and zero recorded security incidents during tenure.",
      tags: [".NET Core", "MVC", "HRMS", "REST APIs", "HIPAA", "PCI DSS", "Documentation"],
      current: false,
    },
    {
      role: "Software Developer",
      company: "XMPlify",
      period: "10/2020 – 06/2021",
      location: "Ahmedabad, Gujarat",
      description:
        "Constructed internal tooling using ASP.NET and SQL Server, automating reporting and reducing manual workloads by 25%. Refined web interfaces using HTML/CSS/JavaScript to boost navigation speed and accessibility, leading to a 30% drop in internal usability complaints. Defined and documented software requirements, improving development accuracy and reducing change requests. Released updates iteratively in response to user feedback, boosting satisfaction and maintaining system relevance. Digitized documentation processes, reducing paper usage by 40% and aligning with sustainability goals.",
      tags: ["ASP.NET", "SQL Server", "HTML", "CSS", "JavaScript", "Documentation"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "Master of Science in Information Technology",
      institution: "GLS University",
      period: "June 2019 – March 2021 · Ahmedabad, Gujarat",
      icon: "🎓",
    },
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "GLS University",
      period: "June 2016 – March 2019 · Ahmedabad, Gujarat",
      icon: "📚",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: ["C# / .NET Core / .NET 6+", "ASP.NET Web API / MVC", "Entity Framework Core", "Microservices", "SignalR", "RabbitMQ"],
    },
    {
      title: "Frontend Development",
      icon: "⚛️",
      skills: ["React.js", "JavaScript ES6+", "HTML5 / CSS3 / SASS", "Responsive Design", "Redux / Context API", "TypeScript"],
    },
    {
      title: "Database & Storage",
      icon: "🗄️",
      skills: ["SQL Server / T-SQL", "MySQL / PostgreSQL", "MongoDB / NoSQL", "Redis", "Database Optimization"],
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      skills: ["Azure Services", "Azure DevOps / CI/CD", "Docker", "Git / GitHub / GitLab", "IIS / Linux"],
    },
    {
      title: "Architecture & Practices",
      icon: "📐",
      skills: ["RESTful API Design", "SOLID Principles", "Clean Architecture", "Design Patterns", "Unit Testing / TDD"],
    },
    {
      title: "Professional Skills",
      icon: "👥",
      skills: ["Agile / Scrum", "Client Communication", "Technical Documentation", "Code Review", "Mentoring"],
    },
  ],
  projects: [
    {
      title: "Cuberto – Digital Agency Platform",
      description:
        "Collaborated with Cuberto, a US-based digital design agency specializing in AI-driven products. Contributed to scalable web solutions: AI-enhanced UX components, backend services for enterprise clients, custom animations, and third-party AI API integrations.",
      tags: ["React.js", ".NET Core", "Node.js", "AI Integration", "REST APIs", "Azure"],
      link: "https://cuberto.com",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Lusion – Interactive Digital Experiences",
      description:
        "Backend integrations and API development for Bristol-based Lusion (Porsche, Meta, Devin AI). Built robust services for immersive 3D/WebGL experiences, AR applications, and Web3/NFT marketplace features.",
      tags: ["React.js", ".NET Core", "WebGL", "Three.js", "REST APIs", "Web3"],
      link: "https://lusion.co",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "Arup – Global Engineering Consultancy",
      description:
        "Full-stack internal tools and client-facing applications for sustainability tracking, project management, and data visualization. Net-zero carbon dashboards, climate resilience modules, Power BI integration.",
      tags: [".NET 6", "React.js", "SQL Server", "Azure", "Power BI", "Docker"],
      link: "https://www.arup.com",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "KanKar Job Portal",
      description:
        "Full-stack recruitment platform: advanced search, user profiles, admin dashboard. React frontend, .NET Core REST APIs, JWT auth, Entity Framework. Features: resume upload, job filters, employer dashboard, email notifications.",
      tags: ["React.js", ".NET Core", "REST APIs", "SQL Server", "JWT", "Entity Framework"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
    {
      title: "HRMS – Human Resource Management System",
      description:
        "Enterprise HR system: payroll, attendance, compliance. Migrated legacy .NET Framework to .NET Core; HIPAA/GDPR compliance, biometric integration, real-time dashboards, role-based access, audit logging.",
      tags: [".NET Core", "ASP.NET MVC", "SQL Server", "Entity Framework", "SignalR"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-blue-500/20 to-primary/10",
    },
    {
      title: "WenLice – Corporate Website",
      description:
        "Modern corporate site for IT consulting/recruitment. Sole frontend developer: React.js, responsive design, SEO, contact forms, optimized assets and lazy loading.",
      tags: ["React.js", "JavaScript ES6+", "HTML5", "CSS3", "Responsive Design"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-green-500/20 to-primary/10",
    },
    {
      title: "FinTech – IDR & BoardRoom",
      description:
        "Regulatory compliance platform: KYC verification, multi-jurisdiction rules, audit reporting. Lead backend: KYC modules, LINQ optimization, Azure DevOps, requirements and task coordination.",
      tags: [".NET 6", "SQL Server", "Azure DevOps", "LINQ", "Entity Framework"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-indigo-500/20 to-primary/10",
    },
    {
      title: "Cargo Management System",
      description:
        "Logistics platform: shipment tracking, notifications. Backend microservices with RabbitMQ, Hangfire, CQRS; GitHub Actions, Jira.",
      tags: [".NET Core", "RabbitMQ", "Hangfire", "CQRS", "GitHub Actions"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-teal-500/20 to-primary/10",
    },
    {
      title: "BIG – Bjarke Ingels Group",
      description:
        "Digital solutions for Danish architecture firm: backend for portfolio management, content APIs, Azure CDN, search and filtering.",
      tags: [".NET Core", "SQL Server", "React.js", "CMS", "Azure CDN"],
      link: "https://big.dk",
      github: "#",
      featured: false,
      gradient: "from-emerald-500/20 to-primary/10",
    },
    {
      title: "QIK Productions – Healthcare AI Studio",
      description:
        "AI-powered production platform for healthcare video commercials: script generation, video processing, client portal. .NET Core, Python, Azure Functions, AI/ML APIs.",
      tags: [".NET Core", "Python", "AI/ML APIs", "Azure Functions", "SQL Server", "React.js"],
      link: "https://www.qikproductions.com",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "Ticket Management – Orions",
      description:
        "Event ticketing platform: sales, invoicing, fulfillment, third-party API integrations. Full-stack: .NET 6, MongoDB, REST APIs, Azure.",
      tags: [".NET 6", "MongoDB", "NoSQL", "REST APIs", "Azure"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
    {
      title: "Energy Data Metrics Platform",
      description:
        "Analytics for energy consumption: real-time dashboards, trend analysis, alerts. Technical lead and client liaison; Chart.js, Azure.",
      tags: [".NET Core", "SQL Server", "Chart.js", "Azure"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-cyan-500/20 to-primary/10",
    },
    {
      title: "PWA – Event/Meeting Booking",
      description:
        "Progressive Web App for event/meeting booking: offline-first, service workers, push notifications, IndexedDB, Workbox.",
      tags: ["React.js", "PWA", "Service Workers", "IndexedDB", "Workbox"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/krishnapatel4826/", icon: "💼" },
    { label: "GitHub", href: "https://github.com/Krish3914", icon: "⌨️" },
    { label: "Email", href: "mailto:krishnapatel3082002@gmail.com", icon: "✉️" },
  ],
};

const meetProfile: Profile = {
  id: "meet-shah",
  name: "Meet Shah",
  title: "Software Engineer",
  tagline: "Building Scalable Mobile Experiences",
  bio: "Software Engineer specializing in Flutter, Firebase, and scalable cross-platform applications that reach millions of users across Android & iOS.",
  email: "shahmeet1722@gmail.com",
  phone: "+91 63530 91098",
  location: "Ahmedabad, India",
  linkedIn: "https://linkedin.com/in/-meet-shah",
  resumePdfUrl: "/resume/meet/Meet-Shah-Resume.pdf",
  profileImage: meetImg,
  availability: "Available for opportunities",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "10+", label: "Projects Built" },
    { value: "2", label: "App Stores" },
    { value: "100%", label: "Passion" },
  ],
  experiences: [
    {
      role: "Software Engineer",
      company: "Savitriya Technologies",
      period: "01/2023 – Present",
      location: "Ahmedabad, India",
      description:
        "OPS CRM: Developed a responsive Flutter Web application to manage customer service operations for automotive parts and service programs. The system allows users to create and manage service responsibilities (stories), maintain customer profiles, view story history, generate part sales reports, and handle new sales prospects. Implemented using BLoC and Cubit for scalable and maintainable state management. Optimis – Office Management Mobile App: Contributed to the company's internal mobile application for managing attendance, asset tracking, report submission/approval, and project allocation. Developed core modules like Attendance and Assets using Flutter with BLoC/Cubit, ensuring smooth performance and clean architecture. PlanitEasy – Traveler App: Designed and developed a cross-platform travel itinerary application to enhance the traveler experience. Enabled users to access daily itineraries, reservation details, and travel documents shared by their advisors. Delivered a smooth, responsive UI with consistent performance across Android and iOS. Published and currently maintaining the app on both Google Play Store and Apple App Store.",
      tags: ["Flutter", "Dart", "BLoC", "Cubit", "Firebase", "REST APIs", "Play Store", "App Store"],
      current: true,
    },
    {
      role: "Intern – Flutter Developer",
      company: "InfoLabz Pvt. Ltd",
      period: "Internship",
      location: "Ahmedabad, India",
      description:
        "News App: Built a real-time news application using Flutter to fetch and display the latest updates.",
      tags: ["Flutter", "Dart", "REST APIs"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "Bachelor in Computer Engineering",
      institution: "Ahmedabad Institute of Technology",
      period: "07/2020 – 04/2023",
      icon: "🎓",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Swarrnim Startup & Innovation University",
      period: "07/2017 – 04/2020",
      icon: "📚",
    },
  ],
  certifications: [
    {
      name: "Google Prompting Essentials",
      issuer: "Google",
      year: "2024",
      icon: "🏆",
    },
  ],
  skillCategories: [
    {
      title: "Mobile & Cross-Platform",
      icon: "📱",
      skills: ["Flutter", "Dart", "Android", "iOS", "Cross-Platform App Development"],
    },
    {
      title: "State Management",
      icon: "⚙️",
      skills: ["BLoC", "Cubit", "State Management", "Clean Architecture"],
    },
    {
      title: "Backend & Services",
      icon: "🔥",
      skills: ["Firebase", "Firestore", "Firebase Auth", "Firebase Realtime Database", "REST APIs"],
    },
    {
      title: "Languages",
      icon: "💻",
      skills: ["Dart", "Java", "Kotlin", "Swift"],
    },
    {
      title: "Development Practices",
      icon: "🛠️",
      skills: ["UI/UX Development", "Problem Solving & Debugging", "Agile Development", "Responsive UI"],
    },
  ],
  projects: [
    {
      title: "Karmas",
      description:
        "A dedicated platform shaping a brighter tomorrow. Currently in active development and live on the Google Play Store. A community platform built with Flutter for Android.",
      tags: ["Flutter", "Android", "Live App", "Community Platform", "Play Store"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Karmas Chat Module",
      description:
        "A dedicated real-time chat module created for the Karmas platform, enabling seamless community communication and messaging.",
      tags: ["Flutter", "Realtime", "Android", "Real-time Messaging", "Community"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "PlanitEasy – Traveler App",
      description:
        "Cross-platform travel itinerary application that enhances the traveler experience. Users can access daily itineraries, reservation details, and travel documents shared by their advisors. Published and actively maintained on both Google Play Store and Apple App Store.",
      tags: ["Flutter", "Dart", "BLoC", "iOS", "Android", "Play Store", "App Store"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "OPS CRM – Automotive Service Management",
      description:
        "Responsive Flutter Web application for managing customer service operations for automotive parts and service programs. Features include service responsibility management, customer profiles, story history, part sales reports, and new sales prospects. Built with BLoC/Cubit for scalable state management.",
      tags: ["Flutter Web", "Dart", "BLoC", "Cubit", "REST APIs"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "Optimis – Office Management App",
      description:
        "Internal mobile application for managing attendance, asset tracking, report submission/approval, and project allocation. Developed core modules using Flutter with BLoC/Cubit, ensuring smooth performance and clean architecture.",
      tags: ["Flutter", "Dart", "BLoC", "Cubit", "Mobile"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "IPO Tracker",
      description:
        "Mobile app using Flutter to display upcoming, current, and past IPOs with detailed information. Users can view IPO dates, company details, issue price, status, and key fundamental data in an organized format.",
      tags: ["Flutter", "Dart", "REST APIs"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
    {
      title: "Real-Time Chat Application",
      description:
        "Real-time chat application using Flutter and Firebase Realtime Database. Enabled instant messaging, user authentication, and seamless UI for smooth communication.",
      tags: ["Flutter", "Dart", "Firebase", "Realtime Database", "Auth"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-green-500/20 to-primary/10",
    },
    {
      title: "Canteen Food Ordering",
      description:
        "Online food ordering system enabling end users to register, browse an e-menu card, and order food online. Streamlines canteen operations with a digital ordering flow.",
      tags: ["Flutter", "Dart", "Firebase"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-blue-500/20 to-primary/10",
    },
    {
      title: "News App",
      description:
        "Real-time news application built using Flutter to fetch and display the latest news updates. Developed during internship at InfoLabz Pvt. Ltd.",
      tags: ["Flutter", "Dart", "REST APIs", "News API"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-indigo-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/-meet-shah", icon: "💼" },
    { label: "Email", href: "mailto:shahmeet1722@gmail.com", icon: "✉️" },
  ],
  interests: ["Coding", "Volley Ball", "Basket Ball"],
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Hindi", level: "Full Professional Proficiency" },
    { name: "Gujarati", level: "Full Professional Proficiency" },
  ],
};

const ayushProfile: Profile = {
  id: "ayush-khamar",
  name: "Aayush Khamar",
  title: "Full Stack Developer",
  tagline: "Full Stack Developer | Laravel & MERN Stack",
  bio: "Full Stack Developer with experience in both Laravel and MERN stack development. Strong in design and integration with intuitive problem-solving skills, building scalable web applications using React.js, TypeScript, Next.js, and Node.js.",
  email: "ayushkhamar1112001@gmail.com",
  phone: "+91 70962 63242",
  location: "Naranpura, Ahmedabad, India",
  linkedIn: "https://linkedin.com/in/ayush-khamar",
  resumePdfUrl: "/resume/ayush/Ayush-Khamar-Resume.pdf",
  profileImage: ayushImg,
  availability: "Open to opportunities",
  stats: [
    { value: "1+", label: "Years Exp." },
    { value: "2", label: "Internships" },
    { value: "2", label: "Projects" },
  ],
  experiences: [
    {
      role: "Full Stack Developer",
      company: "Riya Softweb Solution LLP",
      period: "09/2024 – Present",
      location: "Ahmedabad, India",
      description:
        "Currently working as a Full Stack Developer with experience in both Laravel and MERN stack development, building scalable web applications using React.js, TypeScript, Next.js, and Node.js.",
      tags: ["React.js", "TypeScript", "Next.js", "Node.js", "Laravel", "MERN", "Full Stack"],
      current: true,
    },
    {
      role: "Intern – Security Operations",
      company: "Heritage Cyberworld LLP",
      period: "03/2024 – 08/2024",
      location: "Ahmedabad, India",
      description:
        "Completed a 6-month internship where I learned the fundamentals of SOC operation, security monitoring, incident analysis, and basic VAPT (Vulnerability Assessment and Penetration Testing).",
      tags: ["SOC", "Security Monitoring", "Incident Analysis", "VAPT", "Cybersecurity"],
      current: false,
    },
    {
      role: "Intern – Laravel Developer",
      company: "Digicians",
      period: "02/2023 – 02/2024",
      location: "Ahmedabad, India",
      description:
        "Interned, honing PHP skills within the Laravel framework. Developed web features, managed databases, and gained practical web application development experience.",
      tags: ["PHP", "Laravel", "MySQL", "Web Development"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "Bachelor in Computer Engineering",
      institution: "Ahmedabad Institute of Technology",
      period: "2020 – 2023",
      gpa: "7.78",
      icon: "🎓",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Swarrnim Startup & Innovation University",
      period: "2017 – 2020",
      gpa: "6.96",
      icon: "📚",
    },
    {
      degree: "SSC (GSEB)",
      institution: "Sharda Vidhya Mandir",
      period: "2017",
      gpa: "60%",
      icon: "🏫",
    },
  ],
  certifications: [],
  skillCategories: [
    {
      title: "Frontend",
      icon: "⚛️",
      skills: ["React.js", "Next.js", "TypeScript", "JavaScript"],
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: ["Node.js", "Laravel", "PHP"],
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: ["SQL", "MongoDB"],
    },
    {
      title: "Security",
      icon: "🔐",
      skills: ["SOC Operations", "Security Monitoring", "Incident Analysis", "VAPT"],
    },
  ],
  projects: [
    {
      title: "Bitcoin Price Tracker",
      description:
        "Python script built during training at InfoLabz Pvt. Ltd. to track and display real-time Bitcoin prices using Django and live market APIs.",
      tags: ["Python", "Django", "REST API", "Real-Time Data"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Jobs Hub",
      description:
        "Online job placements portal built during training at Grras Solutions using Python and Django — enabling seamless job listing, search, and application workflows.",
      tags: ["Python", "Django", "Web Application", "Job Portal"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/ayush-khamar", icon: "💼" },
    { label: "Email", href: "mailto:ayushkhamar1112001@gmail.com", icon: "✉️" },
    { label: "Phone", href: "tel:+917096263242", icon: "📞" },
  ],
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Gujarati", level: "Full Professional Proficiency" },
    { name: "Hindi", level: "Full Professional Proficiency" },
  ],
};

const gopikaProfile: Profile = {
  id: "gopika-jani",
  name: "Gopika Jani",
  title: "QA Engineer",
  tagline: "Quality Assurance Engineer | Manual & Automation Testing",
  bio: "Dedicated QA Engineer with 4+ years of experience in manual and automation testing across web and mobile applications. Skilled in STLC, functional testing, regression testing, and bug tracking. Passionate about delivering defect-free software through thorough test planning, execution, and collaboration with development teams.",
  email: "janigopika@gmail.com",
  phone: "+91 99250 62816",
  location: "Ahmedabad, Gujarat, India",
  resumePdfUrl: "/resume/gopika/Gopika-Jani-Resume.pdf",
  profileImage: gopikaImg,
  availability: "Open to opportunities",
  stats: [
    { value: "4+", label: "Years Exp." },
    { value: "7+", label: "Projects" },
    { value: "2", label: "Companies" },
  ],
  experiences: [
    {
      role: "QA Engineer",
      company: "Software Co",
      period: "02/2024 – Present",
      location: "Ahmedabad, India",
      description:
        "Working as a QA Engineer responsible for manual and functional testing of web and mobile applications. Projects include RebateM8 — an Australian energy rebates platform for the Victorian Energy Upgrades program — and Freedom Giveaway, a subscription-based giveaway platform. Responsibilities include black box testing, test case preparation, bug tracking, and regression testing.",
      tags: ["Manual Testing", "Web Testing", "Mobile Testing", "Bug Tracking", "Regression Testing"],
      current: true,
    },
    {
      role: "QA Engineer",
      company: "Techextensor Pvt. Ltd.",
      period: "07/2021 – 02/2024",
      location: "Ahmedabad, India",
      description:
        "Performed end-to-end quality assurance for multiple enterprise web and mobile applications. Executed manual testing including functional, system, and regression testing. Managed defects using Mantis and Zoho bug tracking tools. Created and maintained test scenarios, test data, and test cases. Collaborated with developers and stakeholders to resolve defects and prioritize issues. Projects included IFM 360 (infrastructure management), Discussion Box (virtual events), Silver Homes (property management), TicTac Android App (messaging), and Liuna Sandbox (construction training).",
      tags: ["Manual Testing", "STLC", "Test Cases", "Bug Tracking", "Mantis", "Zoho", "Jira"],
      current: false,
    },
  ],
  educations: [
    {
      degree: "M.Sc. (CA & IT)",
      institution: "Ganpat University",
      period: "2014",
      gpa: "75.00%",
      icon: "🎓",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "H.N.G.U",
      period: "2012",
      gpa: "81.33%",
      icon: "📚",
    },
    {
      degree: "H.S.C (Arts)",
      institution: "GHSEB",
      period: "2007",
      gpa: "59%",
      icon: "🏫",
    },
  ],
  certifications: [
    {
      name: "Certified Manual Testing Professional",
      issuer: "Unicode Technologies",
      year: "2021",
      icon: "🏆",
    },
  ],
  skillCategories: [
    {
      title: "Testing & QA",
      icon: "🧪",
      skills: [
        "Manual Testing",
        "Black Box Testing",
        "Functional Testing",
        "System Testing",
        "Regression Testing",
        "Web Application Testing",
        "Mobile App Testing",
      ],
    },
    {
      title: "Test Management",
      icon: "📋",
      skills: [
        "STLC (Software Testing Life Cycle)",
        "Test Scenario Writing",
        "Test Case Preparation",
        "Test Data Management",
        "TestLink",
      ],
    },
    {
      title: "Bug Tracking & Tools",
      icon: "🐛",
      skills: ["Mantis", "Zoho", "Jira", "Asana", "Postman (API Testing)"],
    },
    {
      title: "Automation",
      icon: "⚙️",
      skills: ["Ranorex", "Test Automation", "Restrail Report"],
    },
  ],
  projects: [
    {
      title: "RebateM8 (Web & Mobile)",
      description:
        "QA testing for an Australian energy rebates platform helping heating, cooling, and hot-water installers access government energy-efficiency rebates through the Victorian Energy Upgrades (VEU) program. Conducted functional, regression, and cross-platform testing.",
      tags: ["Manual Testing", "Web Testing", "Mobile Testing", "Regression Testing"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-primary/20 to-cyan-500/10",
    },
    {
      title: "Freedom Giveaway (Web & Mobile)",
      description:
        "Quality assurance for an Australian subscription-based giveaway platform where members receive entries into prize draws for cars, luxury watches, and cash prizes. Covered functional, system, and responsive testing.",
      tags: ["Manual Testing", "Web Testing", "Mobile Responsive", "Functional Testing"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-violet-500/20 to-primary/10",
    },
    {
      title: "IFM 360",
      description:
        "Web-based infrastructure management application. Responsible for full QA cycle including test case creation, execution, and defect management.",
      tags: ["Web Testing", "STLC", "Infrastructure Management"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-amber-500/20 to-primary/10",
    },
    {
      title: "Discussion Box",
      description:
        "Virtual Event Management platform. Performed functional and system testing for event creation, user management, and virtual meeting features.",
      tags: ["Web Testing", "Event Management", "Functional Testing"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-rose-500/20 to-primary/10",
    },
    {
      title: "Silver Homes",
      description:
        "Property Management web application connecting property managers, owners, and tenants. Conducted end-to-end testing of property listing, tenancy management, and reporting modules.",
      tags: ["Web Testing", "Property Management", "Regression Testing"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-green-500/20 to-primary/10",
    },
    {
      title: "TicTac Android App",
      description:
        "Messaging and video calling Android application similar to WhatsApp. Performed mobile testing covering chat, video calls, notifications, and multimedia sharing features.",
      tags: ["Mobile Testing", "Android", "Messaging App"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-blue-500/20 to-primary/10",
    },
    {
      title: "Liuna Sandbox",
      description:
        "Web application for training construction workers in sawing, drilling, pre-cast, and formwork techniques. Tested training modules, user progress tracking, and content delivery.",
      tags: ["Web Testing", "Training Platform", "System Testing"],
      link: "#",
      github: "#",
      featured: false,
      gradient: "from-indigo-500/20 to-primary/10",
    },
  ],
  socialLinks: [
    { label: "Email", href: "mailto:janigopika@gmail.com", icon: "✉️" },
    { label: "Phone", href: "tel:+919925062816", icon: "📞" },
  ],
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Hindi", level: "Full Professional Proficiency" },
    { name: "Gujarati", level: "Full Professional Proficiency" },
  ],
};

/** All developer profiles. Add more here for multi-developer portfolios — the Navbar will show a developer switcher when length > 1. */
const allProfiles: Profile[] = [kevalProfile, krishnaProfile, roushanProfile, sagarProfile, satyamProfile, ajayProfile, meetProfile, ayushProfile, gopikaProfile];

/** Active profile id, optionally driven by Vite env (per-developer builds). */
const envProfileId = import.meta.env.VITE_PROFILE_ID as string | undefined;
const activeProfileId =
  envProfileId && allProfiles.some((p) => p.id === envProfileId) ? envProfileId : "keval-panchasara";

/** Exported profiles: single-profile for per-dev builds, or all profiles when no env is set. */
export const profiles: Profile[] =
  envProfileId && allProfiles.some((p) => p.id === activeProfileId)
    ? allProfiles.filter((p) => p.id === activeProfileId)
    : allProfiles;

/** Default profile when visiting /. For multi-dev, use URL /developer/:profileId or the Navbar dropdown. */
export const currentProfileId = activeProfileId;

export function getCurrentProfile(): Profile {
  const p = profiles.find((x) => x.id === currentProfileId);
  if (!p) throw new Error(`Profile not found: ${currentProfileId}`);
  return p;
}

export function getProfileById(id: string): Profile | undefined {
  return profiles.find((x) => x.id === id);
}
