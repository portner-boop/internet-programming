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

export interface CarEditorValues {
  brand: string;
  model: string;
  year: string;
  price: string;
  mileage: string;
  fuel: string;
  imageUrl: string;
  description: string;
  engine: string;
  transmission: string;
  drive: string;
  condition: string;
  sellerId: string;
  categoryId: string;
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

export interface Purchase {
  id: EntityId;
  carId: EntityId;
  customerName: string;
  customerPhone: string;
  paymentMethod: string;
  createdAt: string;
}

export interface PurchaseCreatePayload {
  carId: EntityId;
  customerName: string;
  customerPhone: string;
  paymentMethod: string;
  createdAt: string;
}

export interface Subscription {
  id: EntityId;
  email: string;
  categoryId: EntityId;
  createdAt: string;
}

export interface SubscriptionCreatePayload {
  email: string;
  categoryId: EntityId;
  createdAt: string;
}
