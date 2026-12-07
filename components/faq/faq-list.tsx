export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqGroup = {
  title: string;
  items: readonly FaqItem[];
};

type FaqListProps = {
  groups: readonly FaqGroup[];
};

export default function FaqList({ groups }: FaqListProps) {
  if (groups.length === 0) return null;

  return (
    <div className="faq-experience">
      <nav className="faq-category-nav" aria-label="Catégories de la foire aux questions">
        {groups.map((group, index) => (
          <a
            className="faq-category-card"
            href={`#faq-category-${index + 1}`}
            key={group.title}
          >
            <span className="faq-category-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="faq-category-title">{group.title}</span>
            <span className="faq-category-count">
              {group.items.length} {group.items.length > 1 ? "questions" : "question"}
            </span>
            <span className="faq-category-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>

      <div className="faq-groups">
        {groups.map((group, index) => (
          <section
            className="faq-group"
            id={`faq-category-${index + 1}`}
            key={group.title}
          >
            <div className="faq-group-heading">
              <span className="faq-group-index">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="faq-group-kicker">CATÉGORIE {String(index + 1).padStart(2, "0")}</p>
                <h2>{group.title}</h2>
              </div>
            </div>
            <div className="faq-list">
              {group.items.map((item, itemIndex) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span className="faq-question-number">{String(itemIndex + 1).padStart(2, "0")}</span>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
