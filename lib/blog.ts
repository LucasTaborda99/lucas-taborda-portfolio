export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  blocks: Block[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ddd-ubiquitous-language-value-objects",
    title: "DDD basics: Ubiquitous Language and Value Objects",
    date: "2026-12-12",
    summary:
      "Two of the first Domain-Driven Design ideas I’m learning: speaking the business’s language in code, and modeling small concepts as immutable objects.",
    blocks: [
      {
        type: "p",
        text: "I’ve been reading about Domain-Driven Design (DDD), the approach Eric Evans described in his 2003 book. The core idea is that the most important part of a system is the business domain, so the code should model that domain as closely as possible. These are the two ideas I found most useful to start with.",
      },

      { type: "h2", text: "Ubiquitous Language" },
      {
        type: "p",
        text: "The ubiquitous language is a shared vocabulary used by developers and domain experts alike: in meetings, documents, tests and in the code itself. If the business says “approve an order”, the code should not say `setStatus(3)`.",
      },
      {
        type: "p",
        text: "Without it, everyone translates in their heads. The expert says one thing, the developer maps it to another name, and small misunderstandings turn into bugs. With it, a conversation with an expert can be checked directly against the code. Here is the same operation before and after:",
      },
      {
        type: "code",
        code: `// before
public void process(Long id, int type) {
    Order order = repo.find(id);
    order.setStatus(type == 1 ? 3 : 4);
}

// after
public void approve(OrderId id) {
    Order order = orders.findById(id);
    order.approve();
}`,
      },
      { type: "p", text: "Some practical habits that help:" },
      {
        type: "list",
        items: [
          "Use the business’s words for classes, methods and variables.",
          "When a word is ambiguous, ask and agree on one meaning.",
          "Rename things in the code when the language evolves.",
          "Keep the language in tests and documentation too, not only in code.",
        ],
      },
      {
        type: "p",
        text: "One caveat: a language only holds inside a boundary. “Customer” can mean different things in Sales and in Billing, and DDD handles that with bounded contexts. That is a topic for another post.",
      },

      { type: "h2", text: "Value Objects" },
      {
        type: "p",
        text: "A value object is defined by its values, not by an identity. Two R$ 10.00 bills are interchangeable, and nobody cares which one they hold. An entity is different: a customer with id 42 is still the same customer after changing their name. Value objects usually have these traits:",
      },
      {
        type: "list",
        items: [
          "Immutable: it never changes after creation, and operations return a new object.",
          "Equality by value: two objects with the same values are equal.",
          "Self-validating: it can’t be created in an invalid state.",
          "Behavior included: the rules about the concept live inside it, not scattered across services.",
        ],
      },
      {
        type: "p",
        text: "Take my stock analysis API as an example. A ticker like PETR4 is usually a plain `String`. As a value object it becomes:",
      },
      {
        type: "code",
        code: `public record Ticker(String value) {
    public Ticker {
        if (value == null) {
            throw new IllegalArgumentException("Ticker is required");
        }
        value = value.trim().toUpperCase();
        if (!value.matches("[A-Z]{4}[0-9]{1,2}")) {
            throw new IllegalArgumentException("Invalid ticker: " + value);
        }
    }
}`,
      },
      {
        type: "p",
        text: "Money is another classic. Note that `BigDecimal` equality depends on scale (10.0 is not equal to 10.00), so I normalize it in the constructor:",
      },
      {
        type: "code",
        code: `public record Money(BigDecimal amount, String currency) {
    public Money {
        Objects.requireNonNull(amount);
        Objects.requireNonNull(currency);
        amount = amount.setScale(2, RoundingMode.HALF_EVEN);
    }

    public Money plus(Money other) {
        if (!currency.equals(other.currency)) {
            throw new IllegalArgumentException("Currency mismatch");
        }
        return new Money(amount.add(other.amount), currency);
    }
}`,
      },
      { type: "p", text: "Now compare the method signatures:" },
      {
        type: "code",
        code: `// before
AnalysisResult analyze(String ticker, BigDecimal price, String currency)

// after
AnalysisResult analyze(Ticker ticker, Money price)`,
      },
      {
        type: "p",
        text: "The compiler no longer lets me swap two strings by accident, validation lives in one place, and the signature reads like the business language.",
      },

      { type: "h2", text: "Putting them together" },
      {
        type: "p",
        text: "Value objects are one of the easiest ways to bring the ubiquitous language into code. If the business talks about a “risk rating”, there should be a `RiskRating` type, not a `String` that happens to contain “HIGH”. The vocabulary shows up in the types, and the rules travel with it.",
      },
      {
        type: "p",
        text: "With JPA and Hibernate, value objects can usually be stored with `@Embeddable`, so adopting them doesn’t mean redesigning your database.",
      },

      { type: "h2", text: "What I’m taking away" },
      {
        type: "list",
        items: [
          "Pick one primitive that carries rules (money, email, tax ID) and wrap it in a value object.",
          "Write down the words the business uses and use them in the code.",
          "Rename things when the language changes.",
        ],
      },
      {
        type: "p",
        text: "I’m still learning DDD, so if you spot something wrong or have tips, I’d love to hear them. Next on my list: entities, aggregates and bounded contexts.",
      },
    ],
  },
];