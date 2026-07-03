import React, { useState } from 'react';

export default function ArchiveDrawer({ archivedItems, onDeletePermanent, currencySymbol }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="archive-section">
      <button
        className="archive-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Hide Archive History' : `Show Archive History (${archivedItems.length})`}
      </button>

      {/* */}
      {isOpen && (
        <div className="archive-drawer">
          {archivedItems.length === 0 ? (
            <p className="no-items">No archived items yet.</p>
          ) : (
            <ul className="archived-list">
              {archivedItems.map(item => (
                <li key={item.id} className="archive-row">
                  <span className="archive-name">{item.name}</span>
                  <span className="archive-price">{currencySymbol}{item.price.toFixed(2)}</span>
                  <button
                    className="perm-delete-btn"
                    onClick={() => onDeletePermanent(item.id)}
                    title="Delete Permanently"
                  >Delete</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )
      }
    </div >
  )
}
