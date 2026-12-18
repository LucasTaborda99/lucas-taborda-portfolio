export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string }

export type BlogPost = {
  slug: string
  title: string
  date: string
  readTime: string
  summary: string
  blocks: Block[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ddd-ubiquitous-language-value-objects",
    title: "Understanding DDD: Ubiquitous Language and Value Objects",
    date: "2026-11-11",
    readTime: "5 min read",
    summary:
      "Two DDD concepts I'm learning: using the business language in code and creating objects that represent real concepts.",
    blocks: [
      {
        type: "p",
        text: "I've recently started studying Domain-Driven Design (DDD), especially through Eric Evans' book. It's an interesting way of thinking about software: instead of focusing only on code and technical details, we try to understand the business and represent its rules in the code. Two concepts caught my attention so far.",
      },
      {
        type: "h2",
        text: "Ubiquitous Language",
      },
      {
        type: "p",
        text: "The idea is pretty simple: developers and business people should speak the same language. The names we use in conversations should also make sense in our code.",
      },
      {
        type: "p",
        text: "For example, if the business talks about approving an order, why should our code have a method called process() that changes some status number? Something like approve() is much easier to understand.",
      },
      {
        type: "code",
        code: `// Before
  public void process(Long id, int type) {
      Order order = repo.find(id);
      order.setStatus(type == 1 ? 3 : 4);
  }

  // After
  public void approve(OrderId id) {
      Order order = orders.findById(id);
      order.approve();
  }`,
      },
      {
        type: "p",
        text: "Small naming decisions can make a big difference. When reading the code, I shouldn't need to guess what a method does.",
      },
      {
        type: "h2",
        text: "Value Objects",
      },
      {
        type: "p",
        text: "Another concept I found interesting is Value Objects. These are objects that are defined by their values, not by an ID.",
      },
      {
        type: "p",
        text: "Think about money. Two objects representing R$ 10.00 are basically the same thing. We don't really care about giving each one a unique ID. What matters is the value itself.",
      },
      {
        type: "p",
        text: "Value Objects are usually immutable, meaning their values don't change after creation. They can also contain their own validation and business rules.",
      },
      {
        type: "p",
        text: "For example, instead of passing a simple String around to represent a stock ticker, we could create a specific type:",
      },
      {
        type: "code",
        code: `public record Ticker(String value) {
      public Ticker {
          if (value == null || value.isBlank()) {
              throw new IllegalArgumentException(
                  "Ticker is required"
              );
          }

          value = value.trim().toUpperCase();
      }
  }`,
      },
      {
        type: "p",
        text: "Now the Ticker object is responsible for its own basic validation. We don't need to repeat the same checks in different parts of the application.",
      },
      {
        type: "h2",
        text: "What I'm taking away",
      },
      {
        type: "p",
        text: "I'm still at the beginning of my DDD studies, but one thing is already clear to me: good code is not just about making things work. It's also about making the business rules easier to understand.",
      },
      {
        type: "p",
        text: "I'm looking forward to learning more about entities, aggregates and bounded contexts. There's still a lot to explore!",
      },
    ],
  },
  {
    slug: "finished-kubernetes-training",
    title: "What I learned from my Kubernetes training",
    date: "2026-09-10",
    readTime: "4 min read",
    summary:
      "Some things I learned about Docker, Kubernetes and how to manage containerized applications.",
    blocks: [
      {
        type: "p",
        text: "I recently completed a Kubernetes training program at Ambiente Livre, together with my team at Grupo Fertipar. Before that, I already had some experience with Docker, but I wanted to understand better what happens when we need to run and manage several containers.",
      },
      {
        type: "h2",
        text: "So, what is Kubernetes?",
      },
      {
        type: "p",
        text: "Imagine you have several applications running in containers. Now imagine having to manage all of them, restart the ones that fail, distribute traffic and increase the number of instances when needed. Doing everything manually would quickly become a headache.",
      },
      {
        type: "p",
        text: "That's where Kubernetes comes in. It helps automate the management of containers and keeps applications running as expected.",
      },
      {
        type: "h2",
        text: "Some important concepts",
      },
      {
        type: "p",
        text: "During the training, I learned about some of the main Kubernetes resources:",
      },
      {
        type: "list",
        items: [
          "Pods: Where our containers run. They are the smallest units in Kubernetes.",
          "Deployments: Help manage application instances and keep the desired number of Pods running.",
          "Services: Provide a stable way for applications to communicate with Pods.",
          "ConfigMaps and Secrets: Store application configuration and sensitive information.",
          "Namespaces: Help organize resources inside a cluster.",
          "Volumes: Allow containers to use storage.",
        ],
      },
      {
        type: "h2",
        text: "One thing I found interesting",
      },
      {
        type: "p",
        text: "Kubernetes can automatically replace a Pod when something goes wrong. We don't have to log into a server and restart everything manually.",
      },
      {
        type: "p",
        text: "We basically tell Kubernetes how many instances we want, and it tries to keep that number running. If one disappears, it works to bring another one up. Pretty useful, right?",
      },
      {
        type: "h2",
        text: "Docker vs. Kubernetes",
      },
      {
        type: "p",
        text: "I also think it's important to understand that Docker and Kubernetes are not competitors. They solve different problems.",
      },
      {
        type: "p",
        text: "Docker is commonly used to package an application and its dependencies into a container image. Kubernetes manages and orchestrates containers across a cluster.",
      },
      {
        type: "p",
        text: "For example, we can package a Java Spring Boot application into a Docker image and use Kubernetes to manage its deployment, replicas and communication with other services.",
      },
      {
        type: "h2",
        text: "What I'm taking away",
      },
      {
        type: "p",
        text: "The training helped me see that developing an application is only part of the job. Understanding how it runs, how it scales and what happens when something fails is important too.",
      },
      {
        type: "p",
        text: "I'm still learning and have a lot to practice, but now Kubernetes makes much more sense to me.",
      },
    ],
  },
  {
    slug: "unit-testing-gitlab-ci-cd",
    title: "Unit Testing and GitLab CI/CD: Catching Bugs Before Deployment",
    date: "2026-12-18",
    readTime: "3 min read",
    summary:
      "How I integrated JUnit and Mockito tests into a GitLab CI/CD pipeline and verified that they could catch regressions before deployment.",
    blocks: [
      {
        type: "p",
        text: "Recently, I worked on improving the testing process of a Java Spring Boot microservice. The goal was to integrate existing and new unit tests into GitLab CI/CD, so every change could be automatically validated before building and deploying the application.",
      },
      {
        type: "h2",
        text: "Writing meaningful unit tests",
      },
      {
        type: "p",
        text: "I used JUnit 5 and Mockito to test a feature responsible for managing favorite screens. The tests cover operations like adding and removing favorites, validating inputs and checking interactions with the persistence layer.",
      },
      {
        type: "p",
        text: "One important validation prevents an update when the screen ID is missing:",
      },
      {
        type: "code",
        code: `if (screenId == null || screenId.isBlank()) {
    throw new IllegalArgumentException(
        "Screen ID is required"
    );
}`,
      },
      {
        type: "p",
        text: "Mockito allowed me to simulate database interactions without connecting to Oracle. This keeps the tests fast and independent of external services.",
      },
      {
        type: "h2",
        text: "Integrating tests into GitLab CI/CD",
      },
      {
        type: "p",
        text: "The pipeline already handled Docker image builds and Kubernetes manifest updates. I added a test stage before those steps, using Java 21 and the project's Gradle Wrapper.",
      },
      {
        type: "code",
        code: `stages:
  - test
  - build-and-push
  - update-manifests

unit-tests:
  stage: test
  image: eclipse-temurin:21-jdk
  script:
    - sh ./gradlew clean test --no-daemon`,
      },
      {
        type: "p",
        text: "I also configured JUnit reports as GitLab artifacts, making it easier to inspect test results directly from the pipeline.",
      },
      {
        type: "h2",
        text: "Testing the tests",
      },
      {
        type: "p",
        text: "To verify that everything was working, I intentionally removed a validation from the application code in a temporary branch, without changing the tests.",
      },
      {
        type: "p",
        text: "After pushing the change, the unit-tests job failed exactly as expected. The pipeline stopped before automatically building the Docker image or updating the deployment manifests.",
      },
      {
        type: "code",
        code: `> Task :test FAILED

BUILD FAILED`,
      },
      {
        type: "p",
        text: "It was a simple experiment, but it demonstrated how automated tests can catch regressions before they reach an environment.",
      },
      {
        type: "h2",
        text: "What I'm taking away",
      },
      {
        type: "p",
        text: "This experience reinforced something important: having tests is useful, but integrating them into the development workflow makes them much more valuable.",
      },
      {
        type: "p",
        text: "By combining JUnit, Mockito, Gradle and GitLab CI/CD, I added an automated verification step to the deployment process. More importantly, I confirmed that it could actually detect a broken rule and stop the normal pipeline flow.",
      },
    ],
  },
]
