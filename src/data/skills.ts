export const skills: { category: string; items: [string, string][] }[] = [
  { category: "Programming Languages", items: [["Java 8", "Lambdas, streams and Optional."], ["Java 11", "LTS release with the standard HTTP client and var in lambdas."], ["Java 17", "LTS release with records, sealed classes and text blocks."], ["Java 21", "LTS release with virtual threads and pattern matching for switch."]] },
  { category: "Backend Frameworks", items: [["Spring Boot", "Auto-configured, production-ready Spring applications."], ["Spring MVC", "Request mapping and REST controllers."], ["Spring Data JPA", "Repository abstraction over JPA."], ["Hibernate", "ORM: entity mapping, fetching and caching."]] },
  { category: "Microservices and Architecture", items: [["Microservices", "Independently deployable services with clear boundaries."], ["REST APIs", "Resource-oriented HTTP interfaces."], ["Distributed Systems", "Designing for partial failure and consistency trade-offs."]] },
  { category: "Messaging Systems", items: [["Apache Kafka", "Partitioned event log for asynchronous, event-driven integration."]] },
  { category: "Databases", items: [["PostgreSQL", "Relational database: transactions, indexing and query plans."], ["MongoDB", "Document database with flexible schemas."]] },
  { category: "Cloud and DevOps", items: [["Docker", "Packaging applications as portable container images."], ["Red Hat OpenShift", "Enterprise Kubernetes platform."], ["CI/CD", "Automated build, test and deployment pipelines."]] },
  { category: "Testing and Tools", items: [["JUnit", "Unit and integration testing for Java."], ["Mockito", "Mocking collaborators to isolate tests."], ["Maven", "Build and dependency management."], ["Git", "Distributed version control."]] },
];
