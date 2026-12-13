import { useLanguage } from "../../context/LanguageContext";

// A delivery receipt for a client store: what I delivered, line by line, and a
// total. The lines are portfolio.receipts.<key> ([label, quantity] pairs), taken
// from the resume and the store's own description; numbers that the resume only
// gives for the three stores together stay on the shared total line.
//
// Rendered twice per card with display:none on one copy (see ProjectCard), so a
// screen reader meets it once: slid up over the cover on fine pointers, set in
// the card body on touch screens.
const Receipt = ({ receiptKey, variant }) => {
  const { t } = useLanguage();
  const items = t(`portfolio.receipts.${receiptKey}`);
  if (!Array.isArray(items)) return null;
  // A store outside the shared figure has its own period and total (receiptMeta.<key>)
  const own = t(`portfolio.receiptMeta.${receiptKey}`);
  const meta = (key) => (own && typeof own === "object" && own[key]) || t(`portfolio.receipt.${key}`);

  return (
    // The outer box carries the shadow: the paper's perforated edge is a mask,
    // which would clip a box-shadow drawn on the same element
    <div className={`receipt-${variant}`}>
      <div className="receipt">
        <p className="receipt-head">
          <span>{t("portfolio.receipt.title")}</span>
          <span>{meta("period")}</span>
        </p>
        <ul className="receipt-lines">
          {items.map(([label, qty]) => (
            <li key={label}>
              <span>{label}</span>
              <span className="receipt-leader" aria-hidden="true" />
              <span>{qty}</span>
            </li>
          ))}
        </ul>
        <p className="receipt-total">
          <span>{meta("totalLabel")}</span>
          <span className="receipt-leader" aria-hidden="true" />
          <span>{meta("totalValue")}</span>
        </p>
      </div>
    </div>
  );
};

export default Receipt;
