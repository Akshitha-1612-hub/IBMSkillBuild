
import React from 'react';
import { Category } from './types';

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.Produce]: 'bg-green-100 text-green-700',
  [Category.Dairy]: 'bg-blue-100 text-blue-700',
  [Category.Meat]: 'bg-red-100 text-red-700',
  [Category.Bakery]: 'bg-yellow-100 text-yellow-700',
  [Category.Pantry]: 'bg-amber-100 text-amber-700',
  [Category.Frozen]: 'bg-indigo-100 text-indigo-700',
  [Category.Beverages]: 'bg-cyan-100 text-cyan-700',
  [Category.Household]: 'bg-purple-100 text-purple-700',
  [Category.Other]: 'bg-slate-100 text-slate-700',
};

export const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  [Category.Produce]: <span>🍎</span>,
  [Category.Dairy]: <span>🥛</span>,
  [Category.Meat]: <span>🥩</span>,
  [Category.Bakery]: <span>🥐</span>,
  [Category.Pantry]: <span>🥫</span>,
  [Category.Frozen]: <span>🧊</span>,
  [Category.Beverages]: <span>🥤</span>,
  [Category.Household]: <span>🧹</span>,
  [Category.Other]: <span>📦</span>,
};
