import { deleteJson, getJson, patchJson, postJson } from '../httpClient';
import type { Car, EntityId } from '../../types/entities';

interface RepositoryOptions {
  signal?: AbortSignal;
}

export function getCars(options?: RepositoryOptions): Promise<Car[]> {
  return getJson<Car[]>('/cars', options);
}

export function getCarById(id: EntityId, options?: RepositoryOptions): Promise<Car> {
  return getJson<Car>(`/cars/${id}`, options);
}

export function createCar(payload: Omit<Car, 'id'>, options?: RepositoryOptions): Promise<Car> {
  return postJson<Car, Omit<Car, 'id'>>('/cars', payload, options);
}

export function updateCar(
  id: EntityId,
  payload: Omit<Car, 'id'>,
  options?: RepositoryOptions,
): Promise<Car> {
  return patchJson<Car, Omit<Car, 'id'>>(`/cars/${id}`, payload, options);
}

export function removeCar(id: EntityId, options?: RepositoryOptions): Promise<void> {
  return deleteJson(`/cars/${id}`, options);
}
