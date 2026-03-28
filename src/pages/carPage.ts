import { deleteCarById, getCarDetails } from '../services/carService';
import { renderCarDetails, renderCarMessage } from '../templates/carTemplates';
import { getElement } from '../ui/dom';

function getCarId(): number | null {
  const rawId = new URLSearchParams(window.location.search).get('id');
  const parsedId = rawId ? Number(rawId) : null;

  if (!parsedId || !Number.isFinite(parsedId)) {
    return null;
  }

  return parsedId;
}

export async function initCarPage(): Promise<void> {
  const container = getElement<HTMLElement>('[data-car-page]');

  if (!container) {
    return;
  }

  const carId = getCarId();

  if (carId === null) {
    container.innerHTML = renderCarMessage('Объявление не найдено', 'Не передан идентификатор автомобиля.');
    return;
  }

  try {
    const car = await getCarDetails(carId);
    container.innerHTML = renderCarDetails(car);
    document.title = `AutoMarket | ${car.brand} ${car.model}`;
  } catch (error) {
    container.innerHTML = renderCarMessage(
      'Не удалось открыть карточку',
      error instanceof Error ? error.message : 'Произошла ошибка при загрузке объявления.',
    );
    return;
  }

  container.addEventListener('click', async (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest<HTMLButtonElement>('[data-action="delete"]');

    if (!button) {
      return;
    }

    const isConfirmed = window.confirm('Удалить текущее объявление?');

    if (!isConfirmed) {
      return;
    }

    button.disabled = true;

    try {
      await deleteCarById(carId);
      window.location.href = './catalog.html';
    } catch (error) {
      button.disabled = false;
      container.innerHTML = renderCarMessage(
        'Не удалось удалить объявление',
        error instanceof Error ? error.message : 'Повторите попытку позже.',
      );
    }
  });
}
