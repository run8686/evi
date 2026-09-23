import { FAQ_GROUPS } from "@/lib/content/faq";
export function Faq() {
  return (
    <section id="faq" className="evi-section" aria-labelledby="faq-titel">
      <div className="mx-auto max-w-[800px]">
        <div className="evi-section-heading">
          <p className="evi-eyebrow">Noch eine Frage?</p>
          <h2 id="faq-titel">Bevor du dich entscheidest.</h2>
        </div>
        {FAQ_GROUPS.flatMap((group) => group.items).map((item) => (
          <details className="evi-disclosure" key={item.question}>
            <summary>
              {item.question}
              <span aria-hidden="true">+</span>
            </summary>
            <div>
              <p>{item.answer}</p>
              {item.question === "Was passiert mit meinen Daten?" ? (
                <a href="/datenschutz" className="evi-text-link">
                  Datenschutzerklärung lesen
                </a>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
