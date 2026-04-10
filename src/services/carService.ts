import { createCar, getCarById, getCars, removeCar, updateCar } from '../api/repositories/carRepository';
import { getCategories } from '../api/repositories/categoryRepository';
import { createSeller, getSellers, updateSeller } from '../api/repositories/sellerRepository';
import type { Car, CarDetails, CarFormValues, Category, EntityId, Seller } from '../types/entities';

function normalizeValue(value: string): string {
  return value.trim().toLowerCase();
}

function normalizeId(id: EntityId): string {
  return String(id);
}

function isSameId(left: EntityId, right: EntityId): boolean {
  return normalizeId(left) === normalizeId(right);
}

function toSellerPayload(formValues: CarFormValues): Omit<Seller, 'id'> {
  return {
    name: formValues.sellerName.trim(),
    phone: formValues.phone.trim(),
    email: formValues.email.trim(),
    city: formValues.city.trim(),
  };
}

function toCarPayload(formValues: CarFormValues, sellerId: EntityId): Omit<Car, 'id'> {
  return {
    brand: formValues.brand.trim(),
    model: formValues.model.trim(),
    year: formValues.year,
    price: formValues.price,
    mileage: formValues.mileage,
    fuel: formValues.fuel,
    categoryId: formValues.categoryId,
    imageUrl: formValues.imageUrl.trim(),
    description: formValues.description.trim(),
    engine: formValues.engine.trim(),
    transmission: formValues.transmission.trim(),
    drive: formValues.drive.trim(),
    condition: formValues.condition.trim(),
    sellerId,
  };
}

function joinCars(cars: Car[], sellers: Seller[], categories: Category[]): CarDetails[] {
  return cars
    .map((car) => {
      const seller = sellers.find((item) => isSameId(item.id, car.sellerId));
      const category = categories.find((item) => isSameId(item.id, car.categoryId));

      if (!seller || !category) {
        return null;
      }

      return {
        ...car,
        seller,
        category,
      };
    })
    .filter((item): item is CarDetails => item !== null);
}

async function resolveSellerForCreate(formValues: CarFormValues): Promise<Seller> {
  const sellerPayload = toSellerPayload(formValues);
  const sellers = await getSellers();

  const existingSeller = sellers.find(
    (seller) =>
      normalizeValue(seller.email) === normalizeValue(sellerPayload.email) &&
      normalizeValue(seller.phone) === normalizeValue(sellerPayload.phone),
  );

  if (existingSeller) {
    if (
      existingSeller.name !== sellerPayload.name ||
      existingSeller.city !== sellerPayload.city
    ) {
      return updateSeller(existingSeller.id, sellerPayload);
    }

    return existingSeller;
  }

  return createSeller(sellerPayload);
}

async function resolveSellerForUpdate(carId: EntityId, currentSellerId: EntityId, formValues: CarFormValues): Promise<Seller> {
  const sellerPayload = toSellerPayload(formValues);
  const [cars, sellers] = await Promise.all([getCars(), getSellers()]);
  const sellerUsageCount = cars.filter(
    (car) => isSameId(car.sellerId, currentSellerId) && !isSameId(car.id, carId),
  ).length;
  const existingDuplicate = sellers.find(
    (seller) =>
      normalizeValue(seller.email) === normalizeValue(sellerPayload.email) &&
      normalizeValue(seller.phone) === normalizeValue(sellerPayload.phone),
  );

  if (existingDuplicate) {
    if (
      existingDuplicate.name !== sellerPayload.name ||
      existingDuplicate.city !== sellerPayload.city
    ) {
      return updateSeller(existingDuplicate.id, sellerPayload);
    }

    return existingDuplicate;
  }

  if (sellerUsageCount === 0) {
    return updateSeller(currentSellerId, sellerPayload);
  }

  return createSeller(sellerPayload);
}

export async function getCatalogData(): Promise<{ cars: CarDetails[]; categories: Category[] }> {
  const [cars, sellers, categories] = await Promise.all([getCars(), getSellers(), getCategories()]);

  return {
    cars: joinCars(cars, sellers, categories),
    categories,
  };
}

export async function getCarDetails(id: EntityId): Promise<CarDetails> {
  const [car, sellers, categories] = await Promise.all([getCarById(id), getSellers(), getCategories()]);
  const seller = sellers.find((item) => isSameId(item.id, car.sellerId));
  const category = categories.find((item) => isSameId(item.id, car.categoryId));

  if (!seller || !category) {
    throw new Error('Не удалось собрать полные данные по автомобилю.');
  }

  return {
    ...car,
    seller,
    category,
  };
}

export async function createCarFromForm(formValues: CarFormValues): Promise<Car> {
  const seller = await resolveSellerForCreate(formValues);
  return createCar(toCarPayload(formValues, seller.id));
}

export async function updateCarFromForm(carId: EntityId, currentSellerId: EntityId, formValues: CarFormValues): Promise<Car> {
  const seller = await resolveSellerForUpdate(carId, currentSellerId, formValues);
  return updateCar(carId, toCarPayload(formValues, seller.id));
}

export function deleteCarById(id: EntityId): Promise<void> {
  return removeCar(id);
}

export function getCategoryList(): Promise<Category[]> {
  return getCategories();
}
