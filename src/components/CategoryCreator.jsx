import React, { useState } from 'react';


export default function CategoryCreator({ onAddCategory }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('');
  const [color, setColor] = useState('#00b37e');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    onAddCategory({
      id: name.toLowerCase().replace(/\s+/g, '-'), // Simple ID generation
      name,
      emoji,
      color,
    });

    setName('');
    setIsOpen(false);
  };

  return (
    <div className="category-creator-container">
      <button className="toggle-settings-btn"
        onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close Category Creator' : 'Manage Custom Categories'}
      </button>
      {isOpen && (
        <form onSubmit={handleSubmit} className="category-creator-form">
          <h4>Create Custom Category</h4>
          <div className="creator-row">
            <input
              type="text"
              placeholder="Category Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Emoji"
              className="emoji-input"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
            />
            <input
              type="color"
              className="color-picker"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
            <button type="submit" className="add-cat-btn">Add Category</button>
          </div>
        </form>
      )}
    </div>
  )
}
