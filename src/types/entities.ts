export type EntityId = string | number;

export interface Category {
  id: EntityId;
  slug: string;
  label: string;
}

export interface Seller {
  id: EntityId;
  name: string;
  phone: string;
  email: string;
  city: string;
}

export interface Car {
  id: EntityId;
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
  sellerId: EntityId;
  categoryId: EntityId;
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
