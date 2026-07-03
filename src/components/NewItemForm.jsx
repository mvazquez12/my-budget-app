import { React, useState } from 'react';



export default function NewItemForm({ onAddItem, categories }) {
  const [itemName, setItemName] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemCategory, setItemCategory] = useState(categories[0].name || 'Food');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName || !itemPrice) return; // Basic validation

    const newItem = {
      id: Date.now(), // Unique ID based on timestamp
      name: itemName,
      price: parseFloat(itemPrice),
      category: itemCategory,
      completed: false, // Optional category field
    };

    // 2. Send it UP to the parent component via the prop function
    onAddItem(newItem);
    // Clear inputs
    setItemName('');
    setItemPrice('');
    setItemCategory('Food'); // Reset category to default after adding
  }

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <input
        type="text"
        placeholder="Item name (e.g., Coffee Beans)"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={itemPrice}
        onChange={(e) => setItemPrice(e.target.value)}
      />
      <select
        value={itemCategory}
        onChange={(e) => setItemCategory(e.target.value)}
        className="category-select"
      >
        {categories.map((cat) => (
          <option key={cat.id} value={cat.name}>
            {cat.emoji} {cat.name}
          </option>
        ))}
      </select>
      <button type="submit">Add Item</button>
    </form>
  );
}
