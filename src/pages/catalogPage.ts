import { deleteCarById, getCatalogData } from '../services/carService';
import { renderCatalogCards } from '../templates/catalogTemplates';
import type { CarDetails, EntityId } from '../types/entities';
import { getElement, setAlert } from '../ui/dom';

interface Filters {
  brand: string;
  minYear: number | null;
  maxPrice: number | null;
}

function applyFilters(cars: CarDetails[], filters: Filters): CarDetails[] {
  return cars.filter((car) => {
    const matchesBrand = filters.brand
      ? `${car.brand} ${car.model}`.toLowerCase().includes(filters.brand.toLowerCase())
      : true;
    const matchesYear = filters.minYear ? car.year >= filters.minYear : true;
    const matchesPrice = filters.maxPrice ? car.price <= filters.maxPrice : true;

    return matchesBrand && matchesYear && matchesPrice;
  });
}

function isSameId(left: EntityId, right: EntityId): boolean {
  return String(left) === String(right);
}

function sortCars(cars: CarDetails[]): CarDetails[] {
  return cars.slice().sort((left, right) => String(right.id).localeCompare(String(left.id), 'ru'));
}

export async function initCatalogPage(): Promise<void> {
  const grid = getElement<HTMLElement>('[data-catalog-grid]');
  const feedback = getElement<HTMLElement>('[data-catalog-feedback]');
  const brandInput = getElement<HTMLInputElement>('#filterBrand');
  const yearInput = getElement<HTMLInputElement>('#filterYear');
  const priceInput = getElement<HTMLInputElement>('#filterPrice');
  const searchButton = getElement<HTMLButtonElement>('[data-catalog-search]');

  if (!grid) {
    return;
  }

  let cars: CarDetails[] = [];

  const render = (): void => {
    const filters: Filters = {
      brand: brandInput?.value.trim() ?? '',
      minYear: yearInput?.value ? Number(yearInput.value) : null,
      maxPrice: priceInput?.value ? Number(priceInput.value) : null,
    };

    grid.innerHTML = renderCatalogCards(applyFilters(cars, filters));
  };

  try {
    const data = await getCatalogData();
    cars = sortCars(data.cars);
    render();
  } catch (error) {
    setAlert(feedback, error instanceof Error ? error.message : 'Не удалось загрузить каталог.', 'danger');
    grid.innerHTML = '';
  }

  searchButton?.addEventListener('click', render);
  brandInput?.addEventListener('input', render);
  yearInput?.addEventListener('input', render);
  priceInput?.addEventListener('input', render);

  grid.addEventListener('click', async (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest<HTMLButtonElement>('[data-action="delete"]');

    if (!button) {
      return;
    }

    const carId = button.dataset.id;

    if (!carId) {
      return;
    }

    const isConfirmed = window.confirm('Удалить объявление из каталога?');

    if (!isConfirmed) {
      return;
    }

    button.disabled = true;

    try {
      await deleteCarById(carId);
      cars = cars.filter((car) => !isSameId(car.id, carId));
      render();
      setAlert(feedback, 'Объявление удалено.', 'success');
    } catch (error) {
      setAlert(feedback, error instanceof Error ? error.message : 'Не удалось удалить объявление.', 'danger');
      button.disabled = false;
    }
  });
}
