export interface Category {
  id: number;
  slug: string;
  label: string;
}

export interface Seller {
  id: number;
  name: string;
  phone: string;
  email: string;
  city: string;
}

export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  imageUrl: string;
  description: string;
  engine: string;
  transmission: string;
  drive: string;
  condition: string;
  sellerId: number;
  categoryId: number;
}

export interface CarDetails extends Car {
  seller: Seller;
  category: Category;
}

export interface CarFormValues {
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  categoryId: number;
  imageUrl: string;
  description: string;
  sellerName: string;
  phone: string;
  email: string;
  city: string;
  engine: string;
  transmission: string;
  drive: string;
  condition: string;
}
