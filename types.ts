
export enum Category {
  Produce = 'Produce',
  Dairy = 'Dairy',
  Meat = 'Meat',
  Bakery = 'Bakery',
  Pantry = 'Pantry',
  Frozen = 'Frozen',
  Beverages = 'Beverages',
  Household = 'Household',
  Other = 'Other'
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  category: Category;
  checked: boolean;
}

export interface AIResponse {
  items: {
    name: string;
    quantity: string;
    category: Category;
  }[];
  suggestion: string;
}
