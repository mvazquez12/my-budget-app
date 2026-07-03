import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';
import ItemsList from './components/ItemsList';
import NewItemForm from './components/NewItemForm';
import BudgetLimiter from './components/BudgetLimiter';
import FilterTabs from './components/FilterTabs';
import CurrencySelector from './components/CurrencySelector';
import ArchiveDrawer from './components/ArchiveDrawer';
import CategoryCreator from './components/CategoryCreator';

export default function App() {
  // 1. State. Initialize with some default items for demonstration
  // const [items, setItems] = useState([
  //   { id: 1, name: 'Coffee Beans', price: 15, category: 'Food', completed: false },
  //   { id: 2, name: 'Espresso Machine', price: 120, category: 'Utilities', completed: false },
  //   { id: 3, name: 'Coffee Grinder', price: 45, category: 'Food', completed: false },
  // ]);

  // Old implementation - Keeping for reference since it will use history
  // const [items, setItems] = useState(() => {
  //   const savedItems = localStorage.getItem('budget_items');
  //   // Parse the JSON string back into an array of objects, or return the default items if nothing is saved in localStorage
  //   return savedItems ? JSON.parse(savedItems) : [
  //     { id: 1, name: 'Coffee Beans', price: 15, category: 'Food', completed: false, archived: false },
  //     { id: 2, name: 'Espresso Machine', price: 120, category: 'Utilities', completed: false, archived: false },
  //     { id: 3, name: 'Coffee Grinder', price: 45, category: 'Food', completed: false, archived: false },
  //   ];
  // });

  const [categories, setCategories] = useState([
    { id: 'food', name: 'Food', emoji: '🍔', color: '#4caf50' },
    { id: 'transport', name: 'Transport', emoji: '🚗', color: '#2196f3' },
    { id: 'entertainment', name: 'Entertainment', emoji: '🎬', color: '#ab47bc' },
    { id: 'utilities', name: 'Utilities', emoji: '💡', color: '#ff9800' },
  ])

  const [history, setHistory] = useState(() => {
    const savedItems = localStorage.getItem('budget_items');

    if (savedItems) {
      const parsed = JSON.parse(savedItems);
      if (Array.isArray(parsed) && parsed.length > 0 && !Array.isArray(parsed[0])) {
        return [parsed]; // Start history with the saved items as the initial state
      }
      return Array.isArray(parsed) ? [parsed] : [[]]; // Handle edge case where saved data is not an array
    }
    const initialItems = [
      { id: 1, name: 'Coffee Beans', price: 15, category: 'Food', completed: false, archived: false },
      { id: 2, name: 'Espresso Machine', price: 120, category: 'Utilities', completed: false, archived: false },
      { id: 3, name: 'Coffee Grinder', price: 45, category: 'Food', completed: false, archived: false },
    ];
    return [initialItems]; // Start history with the initial items as the first snapshot
  });

  // Track which point on the timeline the user is looking at
  const [historyIndex, setHistoryIndex] = useState(0);

  // Derived state - The active "items" list is always whichever snapshot
  // of the history timeline we're currently on
  const items = history[historyIndex];

  // currency stuff
  const [currency, setCurrency] = useState('USD');
  const [rates, setRates] = useState({ USD: 1 });
  const [loading, setLoading] = useState(true); // Track if API is still loading

  useEffect(() => {
    // Definition
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await response.json();

        // The API returns an object like: { rates: { EUR: 0.92, MXN: 17.5, ... } }
        setRates(data.rates);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching exchange rates:", error);
        setLoading(false); // Stop loading even if it fails
      }
    };
    // Execution
    fetchRates();
  }, []); // Empty array = runs only ONCE on mount

  // ---Currency stuff end---

  // const [itemName, setItemName] = useState('');
  // const [itemPrice, setItemPrice] = useState('');
  // const [itemCategory, setItemCategory] = useState('Food'); // Optional category field
  //const [budgetLimit, setBudgetLimit] = useState(40); // Make budget limit dynamic

  const [budgetLimit, setBudgetLimit] = useState(() => {
    const savedLimit = localStorage.getItem('budget_limit');
    return savedLimit ? parseFloat(savedLimit) : 40; // Default budget limit is 40 if nothing is saved
  });

  const [currentFilter, setCurrentFilter] = useState('all'); // State for current filter (e.g., 'all', 'completed', 'pending')

  useEffect(() => {
    localStorage.setItem('budget_items', JSON.stringify(items));
  }, [items]); // <-- The Dependency Array. This means: "Run this code whenever 'items' changes."

  useEffect(() => {
    localStorage.setItem('budget_limit', budgetLimit);
  }, [budgetLimit]);

  // 2. Derived State
  //const totalSpent = items.reduce((sum, item) => sum + item.price, 0);

  // Calculations per category
  // 0 in reduce is the initial value for the sum
  // const foodTotal = items.filter(i => i.category === 'Food').reduce((sum, item) => sum + item.price, 0);
  // const transportTotal = items.filter(i => i.category === 'Transport').reduce((sum, item) => sum + item.price, 0);
  // const entertainmentTotal = items.filter(i => i.category === 'Entertainment').reduce((sum, item) => sum + item.price, 0);
  // const utilitiesTotal = items.filter(i => i.category === 'Utilities').reduce((sum, item) => sum + item.price, 0);

  // const categoryTotals = {
  //   food: foodTotal,
  //   transport: transportTotal,
  //   entertainment: entertainmentTotal,
  //   utilities: utilitiesTotal,
  // }
  const updateHistoryAndState = (newSnapshot) => {
    const cleanHistory = history.slice(0, historyIndex + 1); // Discard any "future" states if we go back in time and then make a new change
    // Push the new snapshot of items into the history
    const updatedHistory = [...cleanHistory, newSnapshot];

    setHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length - 1); // Move the history index to the new latest point
  }


  // 3. Event Handlers
  const handleAddItem = useCallback((newItemData) => {
    //const { name, price, category } = newItemData;

    const newItem = {
      id: Date.now(), // Unique ID based on timestamp
      completed: false, // Optional category field
      ...newItemData, // Spread the new item data (name, price, category) into the new item object
      archived: false,
    };
    updateHistoryAndState([...items, newItem]); // Create a new array with the new item added, and update history and state together

    // Always create a new array instead of mutating the existing one
    //setItems([...items, newItem]);
  }, [items, history, historyIndex]); // Dependencies for useCallback - it will recreate the function if any of these change

  const handleDeleteItem = useCallback((idToDelete) => {
    // Filter out the item to delete and create a new array
    // const updatedItems = items.filter(item => item.id !== idToDelete);
    // setItems(updatedItems);
    // setItemCategory('Food'); // Reset category to default after deletion
    updateHistoryAndState(items.filter(item => item.id !== idToDelete)); // Create a new array without the deleted item, and update history and state together
  }, [items, history, historyIndex]);

  const handleToggleComplete = useCallback((idToToggle) => {
    // const updatedItems = items.map(item => {
    //   if (item.id === idToToggle) {
    //     // Return a new object with the toggled completed status
    //     // Use spread operator to create a new object and toggle the completed property, not using push or direct mutation
    //     return { ...item, completed: !item.completed };
    //   } else {
    //     return item; // If it is not the item to toggle, return the original item for all others
    //   }
    // })
    // setItems(updatedItems);
    const newSnapshot = items.map(item => {
      if (item.id === idToToggle) {
        // Return a new object with the toggled completed status
        // Use spread operator to create a new object and toggle the completed property, not using push or direct mutation
        return { ...item, completed: !item.completed };
      } else {
        return item; // If it is not the item to toggle, return the original item for all others
      }
    });
    updateHistoryAndState(newSnapshot); // Update history and state together with the new snapshot of items
  }, [items, history, historyIndex]);

  // Separate unarchived items from archived ones
  // Old implementation - Will change to useMemo for better performance, keeping for reference
  // const activeItems = items.filter(item => !item.archived);
  // const archivedItems = items.filter(item => item.archived);

  const { activeItems, archivedItems } = useMemo(() => {
    return {
      activeItems: items.filter(item => !item.archived),
      archivedItems: items.filter(item => item.archived),
    }
  }, [items]); // Dependency: Recalculates only when a new snapshot hits the timeline

  const handleUpdateItem = useCallback((idToUpdate, updatedFields) => {
    // setItems(items.map(item => {
    //   if (item.id === idToUpdate) {
    //     // Keep everything the same, but overwrite with the newly edited fields
    //     return { ...item, ...updatedFields }
    //   }
    //   return item;
    // }));
    updateHistoryAndState(items.map(item => {
      item.id === idToUpdate ? { ...item, ...updatedFields } : item
    }))
  }, [items, history, historyIndex]);

  const handleAddCategory = (newCategory) => {
    setCategories([...categories, newCategory]);
  }

  // Real-time filtering based on currentFilter state
  // Old implementation - Keeping for reference since it will useMemo for better performance
  // const displayedItems = activeItems.filter(item => {
  //   if (currentFilter === 'purchased') return item.completed;
  //   if (currentFilter === 'pending') return !item.completed;
  //   return true; // Show all items by default
  // });
  // Using useMemo
  const displayedItems = useMemo(() => {
    return activeItems.filter(item => {
      if (currentFilter === 'purchased') return item.completed;
      if (currentFilter === 'pending') return !item.completed;
      return true; // Show all items by default
    });
  }, [activeItems, currentFilter]);


  const currentRate = rates[currency] || 1; // Fallback to 1 if rate is not available
  // Calculate totals natively in USD first
  //const rawTotalSpent = items.reduce((sum, item) => sum + item.price, 0);
  // Convert values for display on the fly
  // Old implementation, using useMemo for better performance, keeping for reference
  //const displayTotalSpent = rawTotalSpent * currentRate;

  // using useMemo
  const displayTotalSpent = useMemo(() => {
    const currentRate = rates[currency] || 1; // Get the current exchange rate for the selected currency
    return activeItems.reduce((sum, item) => sum + sum + item.price, 0) * currentRate; // Convert to selected currency on the fly
  }, [activeItems, rates, currency]);


  //const displayBudgetLimit = budgetLimit * currentRate;
  const displayBudgetLimit = budgetLimit * (rates[currency] || 1); // Convert budget limit to selected currency on the fly

  // Update your category breakdown calculations to also convert on the fly - Old static implementation
  // const categoryTotals = {
  //   food: activeItems.filter(i => i.category === 'Food').reduce((sum, item) => sum + item.price, 0) * currentRate,
  //   transport: activeItems.filter(i => i.category === 'Transport').reduce((sum, item) => sum + item.price, 0) * currentRate,
  //   entertainment: activeItems.filter(i => i.category === 'Entertainment').reduce((sum, item) => sum + item.price, 0) * currentRate,
  //   utilities: activeItems.filter(i => i.category === 'Utilities').reduce((sum, item) => sum + item.price, 0) * currentRate,
  // }

  // New dynamic implementation for category breakdown
  // Old implementation...again, instead using useMemo below
  // const categoryTotals = categories.reduce((acc, cat) => {
  //   const total = activeItems
  //     .filter((item) => item.category.toLowerCase() === cat.name.toLowerCase())
  //     .reduce((sum, item) => sum + item.price, 0) * currentRate;
  //   // Assign it to the accumulator object using the category id as the key
  //   acc[cat.name.toLowerCase()] = total;
  //   return acc;
  // }, {});

  // Using useMemo to optimize category totals calculation
  const categoryTotals = useMemo(() => {
    const currentRate = rates[currency] || 1; // Get the current exchange rate for the selected currency
    // Same funcionality as above, but wrapped in useMemo to only recalculate when activeItems, categories, rates, or currency change. This is more efficient than recalculating on every render.
    return categories.reduce((acc, cat) => {
      const total = activeItems
        .filter((item) => item.category.toLowerCase() === cat.name.toLowerCase())
        .reduce((sum, item) => sum + item.price, 0) * currentRate; // Convert to selected currency on the fly

      acc[cat.name.toLowerCase()] = total;
      return acc;
    }, {});
  }, [activeItems, categories, rates, currency]); // Recalculate only when these dependencies change

  // Helper utility to show correct currency symbol
  const getSymbol = (cur) => {
    if (cur === 'USD') return '$';
    if (cur === 'EUR') return '€';
    if (cur === 'MXN') return 'MX$';
    return '$';
  }

  // Loading state (works with currency API calls)
  if (loading) {
    return <div className="loading-screen">Fetching live global exchange rates...</div>;
  }

  const handleCheckAll = () => {
    // setItems(items.map(item => ({ ...item, completed: true })));
    updateHistoryAndState(items.map(item => (!item.archived ? { ...item, completed: true } : item))); // Only mark active items as completed, leave archived ones unchanged
  }

  const handleArchivePurchased = () => {
    // setItems(items.map(item => item.completed ? { ...item, archived: true } : item));
    updateHistoryAndState(items.map(item => item.completed ? { ...item, archived: true } : item));
  }

  const handlePermanentDelete = (idToDelete) => {
    // setItems(items.filter(item => item.id !== idToDelete));
    updateHistoryAndState(items.filter(item => item.id !== idToDelete));
  }


  // OLD Implementation without archiving, keeping for reference:
  // Run your existing tab filters strictly on the ACTIVE items list
  // const displayedItems = activeItems.filter(item => {
  //   if (currentFilter === 'purchased') return item.completed;
  //   if (currentFilter === 'pending') return !item.completed;
  //   return true; // Show all items by default
  // });

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
    }
  }

  return (
    <div className="budget-app">
      {/* Undo/Redo buttons */}
      <div className="history-controls">
        <button onClick={handleUndo} disabled={historyIndex === 0}>
          Undo
        </button>
        <button onClick={handleRedo} disabled={historyIndex === history.length - 1}>
          Redo
        </button>
        <span className="history-counter">Step: {historyIndex} / {history.length - 1}</span>
      </div>

      <h2> Smart budget planner</h2 >
      <CategoryCreator onAddCategory={handleAddCategory} />
      {/* Currency selector dropdown */}
      <CurrencySelector
        currency={currency}
        onCurrencyChange={setCurrency}
      />
      {/* Dynamic budget limit input */}
      <BudgetLimiter
        budgetLimit={displayBudgetLimit}
        onBudgetLimitChange={setBudgetLimit}
        onBudgetChange={(convertedVal) => setBudgetLimit(convertedVal / currentRate)
        } // Convert back to USD for internal state
        totalSpent={displayTotalSpent}
        categoryTotals={categoryTotals}
        categories={categories}
        currencySymbol={getSymbol(currency)}
      />
      {/* Form to add new items */}
      <NewItemForm onAddItem={handleAddItem} categories={categories} />
      {/* Bulk actions */}
      <div className="bulk-actions">
        <button onClick={handleCheckAll} className="bulk-btn">Mark All Purchased</button>
        <button onClick={handleArchivePurchased} className="bulk-btn archive-btn">Archive Purchased Items</button>
      </div>
      {/* Filter tabs */}
      <FilterTabs
        currentFilter={currentFilter}
        onFilterChange={setCurrentFilter}
        items={activeItems} // Pass the full list of items to the FilterTabs component for counting purposes
      />
      {/* List of items */}
      < ItemsList
        items={displayedItems} // Pass the filtered list of items to the ItemsList component
        onToggleComplete={handleToggleComplete} // Pass the toggle complete handler to the ItemsList component
        onDeleteItem={handleDeleteItem} // Pass the delete item handler to the ItemsList component
        onUpdateItem={handleUpdateItem}
      />
      <hr className="divider" />
      {/* Archive drawer */}
      <ArchiveDrawer
        archivedItems={archivedItems}
        onDeletePermanent={handlePermanentDelete}
        currencySymbol={getSymbol(currency)}
      />
    </div >
  )
}
