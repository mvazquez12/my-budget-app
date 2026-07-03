import { React, useState } from 'react';

export default function ItemsList({ items, onToggleComplete, onDeleteItem, onUpdateItem }) {
  //Track state for edit mode
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');

  // When clicking edit button
  const startEditing = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
  }

  // When user clicks Save
  const handleSave = (id) => {
    if (!editName || !editPrice) return; // Basic validation
    // Pass the changes back up to App.js
    onUpdateItem(id, { name: editName, price: parseFloat(editPrice) });
    // Exit edit mode
    setEditingId(null);
  }


  if (items.length === 0) {
    return <p className="no-items">No items added yet.</p>;
  }
  return (
    <ul className="item-list" >
      {
        items.map((item) => {
          const isEditing = item.id === editingId;

          return (
            <li key={item.id} className={`item-row ${item.completed ? 'completed' : ''}`}>
              {isEditing ? (
                <div className="edit-mode-row">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="edit-input-name"
                  />
                  <input
                    type="number"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="edit-input-price"
                  />
                  <button onClick={() => handleSave(item.id)}>Save</button>
                </div>
              ) : (
                <>
                  {/* ... keeping all your existing list item JSX inside exactly the same ... */}
                  <div className="item-info">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => onToggleComplete(item.id)}
                      className="complete-checkbox"
                    />
                  </div>
                  <span>{item.name}</span>
                  <span className={`tag tag-${item.category.toLowerCase()}`}>{item.category}</span>
                  <span className="price-tag">${item.price.toFixed(2)}</span>
                  <div className="action-buttons">
                    <button onClick={() => startEditing(item)} className="edit-btn">Edit</button>
                    <button onClick={() => onDeleteItem(item.id)} className="delete-btn">X</button>
                  </div>
                </>
              )}
            </li>
          );
        })
      }
    </ul >
  );
}
