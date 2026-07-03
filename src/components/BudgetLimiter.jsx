import { React } from 'react';

export default function BudgetLimiter({ budgetLimit, onBudgetLimitChange,
  totalSpent, categoryTotals, currencySymbol, categories }) {

  //const [budgetLimit, setBudgetLimit] = useState(budgetLimit); // Local state for budget limit input
  const getPercentage = (amount) => {
    if (budgetLimit === 0) return 0; // Avoid division by zero
    return Math.min((amount / budgetLimit) * 100, 100); // Cap at 100%
  }

  return (
    <div className="item-form">
      <p>Set a budget limit:</p>
      <input
        type="number"
        value={budgetLimit === 0 ? '' : budgetLimit} // Show empty input if budget limit is 0
        onChange={(e) => {
          const val = e.target.value;
          onBudgetLimitChange(val === '' ? 0 : parseFloat(val)); // Update parent state with new budget limit, treating empty input as 0
        }}
      />
      <div className="budget-status">
        <p>Total spent: <strong>{currencySymbol}{totalSpent.toFixed(2)}</strong> / {currencySymbol}{budgetLimit}</p>
        {totalSpent > budgetLimit && (
          <p className="warning-msg">Over budget! Put something back!</p>
        )}
      </div>
      <div className="category-breakdown">
        <h4>Spending Breakdown</h4>
        {categories.map((cat) => {
          const amountSpent = categoryTotals[cat.name.toLowerCase()] || 0;

          return (
            <div key={cat.id} className="breakdown-item">
              <div className="breakdown-labels">
                <span>{cat.emoji} {cat.name}</span>
                <span>{currencySymbol}{amountSpent.toFixed(2)}</span>
              </div>
              <div className="progress-bg">
                <div
                  className="progress-bar"
                  style={{ width: `${getPercentage(amountSpent)}%`, backgroundColor: cat.color }}
                />
              </div>
            </div>
          )
        })}
        {/* Food bar */}
        {/* <div className="breakdown-item">
          <div className="breakdown-labels">
            <span>Food</span>
            <span>{currencySymbol}{categoryTotals.food.toFixed(2)}</span>
          </div>
          <div className="progress-bg">
            <div
              className="progress-bar bar-food"
              style={{ width: `${getPercentage(categoryTotals.food)}%` }}
            />
          </div>
        </div> */}
        {/* Entertainment bar */}
        {/* to change styles dynamically double brackets are needed */}
        {/* <div className="breakdown-item">
          <div className="breakdown-labels">
            <span>Entertainment</span>
            <span>{currencySymbol}{categoryTotals.entertainment.toFixed(2)}</span>
          </div>
          <div className="progress-bg">
            <div
              className="progress-bar bar-entertainment"
              style={{ width: `${getPercentage(categoryTotals.entertainment)}%` }}
            />
          </div>
        </div> */}
        {/* Utilities bar */}
        {/* <div className="breakdown-item">
          <div className="breakdown-labels">
            <span>Utilities</span>
            <span>{currencySymbol}{categoryTotals.utilities.toFixed(2)}</span>
          </div>
          <div className="progress-bg">
            <div
              className="progress-bar bar-utilities"
              style={{ width: `${getPercentage(categoryTotals.utilities)}%` }}
            />
          </div>
        </div> */}
        {/* Transport bar */}
        {/* <div className="breakdown-item">
          <div className="breakdown-labels">
            <span>Transport</span>
            <span>{currencySymbol}{categoryTotals.transport.toFixed(2)}</span>
          </div>
          <div className="progress-bg">
            <div
              className="progress-bar bar-transport"
              style={{ width: `${getPercentage(categoryTotals.transport)}%` }}
            />
          </div>
        </div> */}
      </div>
    </div>
  )
}
