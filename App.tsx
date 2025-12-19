
import React, { useState, useEffect, useMemo } from 'react';
import { Category, GroceryItem, AIResponse } from './types';
import GroceryItemCard from './components/GroceryItemCard';
import AISuggestionBox from './components/AISuggestionBox';
import { CATEGORY_COLORS, CATEGORY_ICONS } from './constants';

const App: React.FC = () => {
  const [items, setItems] = useState<GroceryItem[]>(() => {
    const saved = localStorage.getItem('freshcart_items');
    return saved ? JSON.parse(saved) : [];
  });
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<Category>(Category.Produce);
  const [newItemQty, setNewItemQty] = useState('1');
  const [filter, setFilter] = useState<Category | 'All'>('All');

  useEffect(() => {
    localStorage.setItem('freshcart_items', JSON.stringify(items));
  }, [items]);

  const addItem = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: GroceryItem = {
      id: crypto.randomUUID(),
      name: newItemName,
      quantity: newItemQty,
      category: newItemCategory,
      checked: false
    };

    setItems(prev => [newItem, ...prev]);
    setNewItemName('');
    setNewItemQty('1');
  };

  const handleAIAdd = (aiItems: AIResponse['items']) => {
    const newItems: GroceryItem[] = aiItems.map(item => ({
      id: crypto.randomUUID(),
      name: item.name,
      quantity: item.quantity,
      category: item.category,
      checked: false
    }));
    setItems(prev => [...newItems, ...prev]);
  };

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearChecked = () => {
    setItems(prev => prev.filter(item => !item.checked));
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => filter === 'All' || item.category === filter);
  }, [items, filter]);

  const categories = Object.values(Category);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center text-white text-xl">
            🛒
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            FreshCart
          </h1>
        </div>
        <button 
          onClick={clearChecked}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          Clear Finished
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-6 mt-8">
        <AISuggestionBox onAddItems={handleAIAdd} />

        {/* Quick Add Form */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-8 border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Add</h3>
          <form onSubmit={addItem} className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <input 
                type="text" 
                placeholder="Item name (e.g. Avocado)"
                className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all"
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
              />
              <input 
                type="text" 
                placeholder="Qty"
                className="w-20 bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all text-center"
                value={newItemQty}
                onChange={e => setNewItemQty(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4">
              <select 
                className="bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all flex-1"
                value={newItemCategory}
                onChange={e => setNewItemCategory(e.target.value as Category)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button 
                type="submit"
                className="bg-indigo-600 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          <button 
            onClick={() => setFilter('All')}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-all ${filter === 'All' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-all flex items-center gap-1 ${filter === cat ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              {CATEGORY_ICONS[cat]} {cat}
            </button>
          ))}
        </div>

        {/* List Content */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">Your List</h2>
            <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded-lg font-bold">
              {filteredItems.length} items
            </span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
              <div className="text-4xl mb-4">🛒</div>
              <p className="text-slate-500 font-medium">Your shopping list is empty</p>
              <p className="text-slate-400 text-sm">Add something manually or use the AI generator!</p>
            </div>
          ) : (
            filteredItems.map(item => (
              <GroceryItemCard 
                key={item.id} 
                item={item} 
                onToggle={toggleItem} 
                onDelete={deleteItem}
              />
            ))
          )}
        </div>
      </main>

      {/* Floating Action Hint */}
      {items.length > 0 && items.every(i => !i.checked) && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
          <span className="text-indigo-600 font-bold">💡</span>
          <span className="text-sm text-slate-700 font-medium">Don't forget to check items as you shop!</span>
        </div>
      )}
    </div>
  );
};

export default App;
