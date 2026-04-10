import { deleteJson, getJson, patchJson, postJson } from '../httpClient';
import type { Car, EntityId } from '../../types/entities';

export function getCars(): Promise<Car[]> {
  return getJson<Car[]>('/cars');
}

export function getCarById(id: EntityId): Promise<Car> {
  return getJson<Car>(`/cars/${id}`);
}

export function createCar(payload: Omit<Car, 'id'>): Promise<Car> {
  return postJson<Car, Omit<Car, 'id'>>('/cars', payload);
}

export function updateCar(id: EntityId, payload: Omit<Car, 'id'>): Promise<Car> {
  return patchJson<Car, Omit<Car, 'id'>>(`/cars/${id}`, payload);
}

export function removeCar(id: EntityId): Promise<void> {
  return deleteJson(`/cars/${id}`);
}
