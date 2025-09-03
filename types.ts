
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrls: string[];
  details: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  username: string;
}
