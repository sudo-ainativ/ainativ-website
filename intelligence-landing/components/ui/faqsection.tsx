import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: ReactNode;
  badge?: ReactNode;
}

interface FAQSectionProps {
  title: ReactNode;
  titleId?: string;
  description?: string;
  faqsLeft: FAQItem[];
  faqsRight: FAQItem[];
  leftTitle?: string;
  rightTitle?: string;
}

export function FAQSection({ title, titleId, description, faqsLeft, faqsRight, leftTitle, rightTitle }: FAQSectionProps) {
  return <div className="asc-opportunity-faq">
    <div className="asc-heading"><div><h2 id={titleId}>{title}</h2></div>{description && <p>{description}</p>}</div>
    <div className="asc-opportunity-faq-columns">
      {[{ items: faqsLeft, title: leftTitle }, { items: faqsRight, title: rightTitle }].map((column, index) => <div key={index}>
        {column.title && <h3 className="asc-opportunity-faq-group">{column.title}</h3>}
        {column.items.map((item) => <details className="asc-opportunity-faq-item" key={item.question}>
          <summary><span className="asc-opportunity-faq-question">{item.question}</span>{item.badge}<Plus size={18} className="asc-opportunity-faq-toggle" aria-hidden="true" /></summary>
          <div className="asc-opportunity-faq-answer">{item.answer}</div>
        </details>)}
      </div>)}
    </div>
  </div>;
}
