
import React from 'react';
import { GroceryItem } from '../types';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../constants';

interface GroceryItemCardProps {
  item: GroceryItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const GroceryItemCard: React.FC<GroceryItemCardProps> = ({ item, onToggle, onDelete }) => {
  return (
    <div className={`flex items-center justify-between p-4 mb-3 transition-all duration-300 rounded-2xl ${item.checked ? 'bg-gray-50 opacity-60' : 'bg-white shadow-sm hover:shadow-md'}`}>
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={() => onToggle(item.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${item.checked ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'}`}
        >
          {item.checked && (
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        
        <div className="flex flex-col">
          <span className={`font-medium ${item.checked ? 'line-through text-gray-400' : 'text-slate-800'}`}>
            {item.name}
          </span>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-slate-500 font-medium">{item.quantity}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${CATEGORY_COLORS[item.category]}`}>
              {CATEGORY_ICONS[item.category]} {item.category}
            </span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onDelete(item.id)}
        className="text-gray-400 hover:text-red-500 p-2 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default GroceryItemCard;
