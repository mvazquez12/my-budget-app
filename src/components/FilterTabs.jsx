import { React } from 'react';

export default function FilterTabs({ currentFilter, onFilterChange, items }) {
  return (
    <div className="filter-tabs">
      <button
        className={currentFilter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >All ({items.length})</button>
      <button
        className={currentFilter === 'pending' ? 'active' : ''}
        onClick={() => onFilterChange('pending')}
      >Pending ({items.filter(item => !item.completed).length}) {/* Calculating on the fly for pending items */}
      </button>
      <button
        className={currentFilter === 'purchased' ? 'active' : ''}
        onClick={() => onFilterChange('purchased')}
      >Purchased ({items.filter(item => item.completed).length})</button> {/* Calculating on the fly for purchased items */}
    </div>
  );
}
