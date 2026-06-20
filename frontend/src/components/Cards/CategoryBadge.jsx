const CATEGORY_CONFIG = {
  credit_card: { emoji: "💳", label: "Credit Card" },
  credit_reporting: { emoji: "📋", label: "Credit Reporting" },
  debt_collection: { emoji: "📁", label: "Debt Collection" },
  mortgages_and_loans: { emoji: "🏠", label: "Mortgages & Loans" },
  retail_banking: { emoji: "🏦", label: "Retail Banking" },
};

function CategoryBadge({ category }) {
  const config = CATEGORY_CONFIG[category] || { emoji: "📄", label: category };

  return (
    <span className="result-category-badge" id={`badge-${category}`}>
      <span>{config.emoji}</span>
      {config.label}
    </span>
  );
}

export { CATEGORY_CONFIG };
export default CategoryBadge;
