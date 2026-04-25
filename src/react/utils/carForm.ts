import type { Car, CarDetails, CarEditorValues, Category, Seller } from '../../types/entities';

export type CarFormErrors = Partial<Record<keyof CarEditorValues, string>>;

export function createEmptyCarFormValues(
  sellers: Seller[],
  categories: Category[],
): CarEditorValues {
  return {
    brand: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    fuel: 'Бензин',
    imageUrl: '/resources/bmw-1.jpg',
    description: '',
    engine: '',
    transmission: '',
    drive: '',
    condition: '',
    sellerId: sellers[0] ? String(sellers[0].id) : '',
    categoryId: categories[0] ? String(categories[0].id) : '',
  };
}

export function mapCarToEditorValues(car: CarDetails): CarEditorValues {
  return {
    brand: car.brand,
    model: car.model,
    year: String(car.year),
    price: String(car.price),
    mileage: String(car.mileage),
    fuel: car.fuel,
    imageUrl: car.imageUrl,
    description: car.description,
    engine: car.engine,
    transmission: car.transmission,
    drive: car.drive,
    condition: car.condition,
    sellerId: String(car.seller.id),
    categoryId: String(car.category.id),
  };
}

export function validateCarForm(values: CarEditorValues): CarFormErrors {
  const errors: CarFormErrors = {};
  const currentYear = new Date().getFullYear();
  const year = Number(values.year);
  const price = Number(values.price);
  const mileage = Number(values.mileage);

  if (values.brand.trim().length < 2) {
    errors.brand = 'Марка должна содержать минимум 2 символа.';
  }

  if (values.model.trim().length < 2) {
    errors.model = 'Модель должна содержать минимум 2 символа.';
  }

  if (!Number.isInteger(year) || year < 1990 || year > currentYear + 1) {
    errors.year = `Год должен быть в диапазоне 1990-${currentYear + 1}.`;
  }

  if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'Цена должна быть больше нуля.';
  }

  if (!Number.isFinite(mileage) || mileage < 0) {
    errors.mileage = 'Пробег не может быть отрицательным.';
  }

  if (values.description.trim().length < 20) {
    errors.description = 'Описание должно содержать минимум 20 символов.';
  }

  if (!values.imageUrl.trim()) {
    errors.imageUrl = 'Укажите изображение автомобиля.';
  }

  if (!values.engine.trim()) {
    errors.engine = 'Укажите двигатель.';
  }

  if (!values.transmission.trim()) {
    errors.transmission = 'Укажите коробку передач.';
  }

  if (!values.drive.trim()) {
    errors.drive = 'Укажите тип привода.';
  }

  if (!values.condition.trim()) {
    errors.condition = 'Укажите состояние автомобиля.';
  }

  if (!values.sellerId) {
    errors.sellerId = 'Выберите продавца.';
  }

  if (!values.categoryId) {
    errors.categoryId = 'Выберите категорию.';
  }

  return errors;
}

export function mapEditorValuesToCar(values: CarEditorValues): Omit<Car, 'id'> {
  return {
    brand: values.brand.trim(),
    model: values.model.trim(),
    year: Number(values.year),
    price: Number(values.price),
    mileage: Number(values.mileage),
    fuel: values.fuel.trim(),
    imageUrl: values.imageUrl.trim(),
    description: values.description.trim(),
    engine: values.engine.trim(),
    transmission: values.transmission.trim(),
    drive: values.drive.trim(),
    condition: values.condition.trim(),
    sellerId: values.sellerId,
    categoryId: values.categoryId,
  };
}
