
import React, { useState } from 'react';
import { generateGroceryList } from '../services/geminiService';
import { AIResponse, GroceryItem } from '../types';

interface AISuggestionBoxProps {
  onAddItems: (items: AIResponse['items']) => void;
}

const AISuggestionBox: React.FC<AISuggestionBoxProps> = ({ onAddItems }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastSuggestion, setLastSuggestion] = useState<string | null>(null);

  const handleAskAI = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const response = await generateGroceryList(prompt);
      onAddItems(response.items);
      setLastSuggestion(response.suggestion);
      setPrompt('');
    } catch (err) {
      alert("Failed to get AI suggestions. Check your console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl mb-8 relative overflow-hidden">
      <div className="relative z-10">
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
          <span>✨</span> AI Shopping Assistant
        </h2>
        <p className="text-indigo-100 text-sm mb-4">
          Try: "Ingredients for Spaghetti Carbonara" or "Healthy Keto snacks for a week"
        </p>
        
        <div className="flex gap-2 bg-white/20 p-2 rounded-2xl backdrop-blur-md">
          <input 
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
            placeholder="Ask Gemini to help..."
            className="flex-1 bg-transparent border-none focus:ring-0 placeholder-indigo-200 text-white px-2"
          />
          <button 
            onClick={handleAskAI}
            disabled={loading}
            className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-semibold hover:bg-indigo-50 transition-colors disabled:opacity-50"
          >
            {loading ? 'Thinking...' : 'Generate'}
          </button>
        </div>

        {lastSuggestion && (
          <div className="mt-4 p-3 bg-white/10 rounded-xl border border-white/20 animate-fade-in">
            <p className="text-xs italic leading-relaxed">" {lastSuggestion} "</p>
          </div>
        )}
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl"></div>
    </div>
  );
};

export default AISuggestionBox;
