import React from 'react';

export default function CurrencySelector({ currentCurrency, onCurrencyChange }) {
  const currencies = ['USD', 'EUR', 'GBP', 'MXN', 'CAD']; // Example currency options

  return (
    <div className="currency-selector">
      <label htmlFor="currency-selector">Display currency:</label>
      <select
        id="currency-selector"
        value={currentCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
      >
        {currencies.map((curr) => (
          <option key={curr} value={curr}>
            {curr}
          </option>
        ))}
      </select>
    </div>
  )
}
