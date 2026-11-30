import { faqs } from '@/content/landing';
import { section, sectionInner } from '@/styles/shared.css';
import * as s from './Faq.css';

export function Faq() {
  return (
    <section className={section}>
      <div className={sectionInner}>
        <h2 className={s.title}>자주 묻는 질문</h2>
        <div className={s.list}>
          {faqs.map((faq) => (
            <details key={faq.q} className={s.item}>
              <summary className={s.question}>{faq.q}</summary>
              <p className={s.answer}>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
