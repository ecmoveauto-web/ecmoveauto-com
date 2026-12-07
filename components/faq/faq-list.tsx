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
    <div className="faq-groups">
      {groups.map((group) => (
        <section className="faq-group" key={group.title}>
          <h2>{group.title}</h2>
          <div className="faq-list">
            {group.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
