export interface Pizza {
  _id: string;
  id: string;
  type: 'veg' | 'nonveg';
  price: number;
  name: string;
  image: string;
  description: string;
  ingredients: string[];
  topping: string[];
}

export interface Ingredient {
  _id: string;
  id: number;
  tname: string;
  price: number;
  image: string;
}

export interface CartItem {
  id: string;
  kind: 'pizza' | 'custom';
  name: string;
  price: number;
  veg: boolean;
  image: string;
  qty: number;
}