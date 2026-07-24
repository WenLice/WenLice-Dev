import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { profiles, getProfileById } from "@/data/portfolio";
import PortfolioPage from "./PortfolioPage";

const COMPANY_NAME = "WenLice";
const COMPANY_LOGO = "/company-logo.png";
const COMPANY_FAVICON = "/company-logo.png";

const highlights = [
  "End-to-end web and application development services",
  "Scalable architecture with modern engineering practices",
  "Reliable delivery, quality assurance, and long-term support",
];

const serviceDefinitions = [
  {
    name: "Web Development",
    keywords: ["react", "angular", "next", "vue", "javascript", "typescript", "frontend"],
    description: "Responsive and modern websites, portals, and business applications.",
  },
  {
    name: "Mobile App Development",
    keywords: ["flutter", "android", "ios", "react native", "swift", "kotlin", "mobile"],
    description: "Cross-platform and native mobile apps with clean user experience.",
  },
  {
    name: "Backend & API Engineering",
    keywords: ["node", ".net", "asp.net", "spring", "java", "api", "microservice", "backend"],
    description: "Secure APIs, scalable backend systems, and service integrations.",
  },
  {
    name: "Cloud & DevOps",
    keywords: ["aws", "azure", "docker", "kubernetes", "ci/cd", "devops", "cloud"],
    description: "Cloud deployment, automation pipelines, and reliable operations.",
  },
  {
    name: "Data & Database Solutions",
    keywords: ["sql", "postgres", "mysql", "mongodb", "redis", "database", "data"],
    description: "Data-driven solutions, optimized queries, and performance tuning.",
  },
  {
    name: "QA & Support",
    keywords: ["testing", "qa", "automation", "quality", "support", "maintenance"],
    description: "Quality assurance, testing coverage, and long-term product support.",
  },
];

const HomePage = () => {
  const [searchParams] = useSearchParams();
  const developerId = searchParams.get("developer");

  if (developerId && getProfileById(developerId)) {
    return <PortfolioPage />;
  }

  const profileTexts = profiles.map((profile) => {
    const skills = profile.skillCategories
      .flatMap((category) => [category.title, ...category.skills])
      .join(" ");
    const projects = profile.projects
      .flatMap((project) => [project.title, ...project.tags])
      .join(" ");
    return `${profile.title} ${profile.tagline} ${skills} ${projects}`.toLowerCase();
  });

  const services = serviceDefinitions
    .map((service) => {
      const supportedBy = profileTexts.filter((text) =>
        service.keywords.some((keyword) => text.includes(keyword))
      ).length;
      return { ...service, supportedBy };
    })
    .filter((service) => service.supportedBy > 0);

  const totalProjects = profiles.reduce(
    (count, profile) => count + profile.projects.length,
    0
  );

  useEffect(() => {
    let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = COMPANY_FAVICON;
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground dot-grid overflow-x-hidden">
      <section className="max-w-[92rem] mx-auto px-5 md:px-6 py-8 md:py-10">
        <div className="card-glass rounded-2xl p-6 md:p-8 border border-border/60">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <img
                  src={COMPANY_LOGO}
                  alt={`${COMPANY_NAME} logo`}
                  className="w-14 h-14 rounded-xl border border-border/70 bg-card object-cover p-1"
                />
                <span className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                  Company Landing
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Welcome to <span className="text-gradient">{COMPANY_NAME}</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                {COMPANY_NAME} delivers high-quality digital products focused on
                performance, usability, and business outcomes. We help clients
                design, build, and scale products with confidence.
              </p>
            </div>

            <div className="card-glass rounded-xl p-5 min-w-[270px]">
              <h2 className="font-semibold mb-3">Company at a glance</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {highlights.map((point) => (
                  <li key={point}>- {point}</li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-border/60 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-2xl font-bold text-gradient">{profiles.length}+</p>
                  <p className="text-muted-foreground">Specialists</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gradient">{totalProjects}+</p>
                  <p className="text-muted-foreground">Projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[92rem] mx-auto px-5 md:px-6 pb-8 md:pb-10">
        <div className="mb-5">
          <h2 className="text-2xl md:text-3xl font-bold">
            Services We Provide
          </h2>
          <p className="text-muted-foreground mt-2 max-w-3xl">
            These services are built from the combined technical strengths across
            our internal developer team while keeping individual identities private.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((service) => (
            <article
              key={service.name}
              className="card-glass rounded-xl p-5 border border-border/60"
            >
              <h3 className="font-semibold">{service.name}</h3>
              <p className="text-sm text-muted-foreground mt-2">
                {service.description}
              </p>
              <p className="text-xs text-primary mt-4">
                Supported by {service.supportedBy} team profile
                {service.supportedBy > 1 ? "s" : ""}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
