import { getCarDetails, getCatalogData, getCategoryList, createCarFromForm, updateCarFromForm } from '../services/carService';
import { renderCatalogCards, renderCategoryOptions } from '../templates/catalogTemplates';
import type { CarFormValues } from '../types/entities';
import { clearAlert, getElement, setAlert } from '../ui/dom';

function getFormMode(): { carId: number | null; isEdit: boolean } {
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get('id');
  const carId = rawId ? Number(rawId) : null;

  return {
    carId: carId && Number.isFinite(carId) ? carId : null,
    isEdit: carId !== null && Number.isFinite(carId),
  };
}

function validateForm(values: CarFormValues): string | null {
  if (values.brand.length < 2 || values.model.length < 2) {
    return 'Укажите марку и модель автомобиля.';
  }

  if (values.description.length < 20) {
    return 'Описание должно содержать не менее 20 символов.';
  }

  if (!values.imageUrl.trim()) {
    return 'Добавьте ссылку на изображение автомобиля.';
  }

  if (!values.email.includes('@')) {
    return 'Укажите корректный email продавца.';
  }

  return null;
}

function readFormValues(form: HTMLFormElement): CarFormValues {
  const formData = new FormData(form);

  return {
    brand: String(formData.get('brand') ?? '').trim(),
    model: String(formData.get('model') ?? '').trim(),
    year: Number(formData.get('year')),
    price: Number(formData.get('price')),
    mileage: Number(formData.get('mileage')),
    fuel: String(formData.get('fuel') ?? ''),
    categoryId: Number(formData.get('categoryId')),
    imageUrl: String(formData.get('imageUrl') ?? '').trim(),
    description: String(formData.get('description') ?? '').trim(),
    sellerName: String(formData.get('sellerName') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    city: String(formData.get('city') ?? '').trim(),
    engine: String(formData.get('engine') ?? '').trim(),
    transmission: String(formData.get('transmission') ?? '').trim(),
    drive: String(formData.get('drive') ?? '').trim(),
    condition: String(formData.get('condition') ?? '').trim(),
  };
}

function fillForm(form: HTMLFormElement, values: CarFormValues): void {
  const elements = form.elements as typeof form.elements & Record<string, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;

  elements.brand.value = values.brand;
  elements.model.value = values.model;
  elements.year.value = String(values.year);
  elements.price.value = String(values.price);
  elements.mileage.value = String(values.mileage);
  elements.fuel.value = values.fuel;
  elements.categoryId.value = String(values.categoryId);
  elements.imageUrl.value = values.imageUrl;
  elements.description.value = values.description;
  elements.sellerName.value = values.sellerName;
  elements.phone.value = values.phone;
  elements.email.value = values.email;
  elements.city.value = values.city;
  elements.engine.value = values.engine;
  elements.transmission.value = values.transmission;
  elements.drive.value = values.drive;
  elements.condition.value = values.condition;
}

export async function initAddEditPage(): Promise<void> {
  const form = getElement<HTMLFormElement>('[data-listing-form]');
  const feedback = getElement<HTMLElement>('[data-form-feedback]');
  const grid = getElement<HTMLElement>('[data-listings-grid]');
  const pageTitle = getElement<HTMLElement>('[data-form-title]');
  const pageDescription = getElement<HTMLElement>('[data-form-description]');
  const infoAlert = getElement<HTMLElement>('[data-form-info]');
  const submitButtonText = getElement<HTMLElement>('[data-submit-label]');
  const categorySelect = getElement<HTMLSelectElement>('#categoryId');
  const { carId, isEdit } = getFormMode();
  let currentSellerId: number | null = null;

  if (!form || !grid || !categorySelect) {
    return;
  }

  try {
    const [catalogData, categories] = await Promise.all([getCatalogData(), getCategoryList()]);
    categorySelect.innerHTML = renderCategoryOptions(categories);
    grid.innerHTML = renderCatalogCards(catalogData.cars.slice().sort((left, right) => right.id - left.id));
  } catch (error) {
    setAlert(feedback, error instanceof Error ? error.message : 'Не удалось загрузить данные формы.', 'danger');
  }

  if (isEdit && carId !== null) {
    try {
      const car = await getCarDetails(carId);
      currentSellerId = car.seller.id;

      fillForm(form, {
        brand: car.brand,
        model: car.model,
        year: car.year,
        price: car.price,
        mileage: car.mileage,
        fuel: car.fuel,
        categoryId: car.categoryId,
        imageUrl: car.imageUrl,
        description: car.description,
        sellerName: car.seller.name,
        phone: car.seller.phone,
        email: car.seller.email,
        city: car.seller.city,
        engine: car.engine,
        transmission: car.transmission,
        drive: car.drive,
        condition: car.condition,
      });

      if (pageTitle) {
        pageTitle.textContent = 'Редактировать объявление';
      }

      if (pageDescription) {
        pageDescription.textContent = 'Измените данные автомобиля и сохраните обновлённую карточку.';
      }

      if (infoAlert) {
        infoAlert.textContent = 'Форма открыта в режиме редактирования существующего объявления.';
      }

      if (submitButtonText) {
        submitButtonText.textContent = 'Сохранить изменения';
      }

      document.title = 'AutoMarket | Редактировать объявление';
    } catch (error) {
      setAlert(feedback, error instanceof Error ? error.message : 'Не удалось загрузить объявление.', 'danger');
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearAlert(feedback);

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      setAlert(feedback, 'Проверьте обязательные поля формы.', 'danger');
      return;
    }

    const values = readFormValues(form);
    const validationError = validateForm(values);

    if (validationError) {
      form.classList.add('was-validated');
      setAlert(feedback, validationError, 'danger');
      return;
    }

    const submitButton = form.querySelector<HTMLButtonElement>('[type="submit"]');

    if (submitButton) {
      submitButton.disabled = true;
    }

    try {
      if (isEdit && carId !== null && currentSellerId !== null) {
        await updateCarFromForm(carId, currentSellerId, values);
        setAlert(feedback, 'Объявление успешно обновлено.', 'success');
      } else {
        await createCarFromForm(values);
        form.reset();
        form.classList.remove('was-validated');
        setAlert(feedback, 'Объявление успешно добавлено в каталог.', 'success');
      }

      const catalogData = await getCatalogData();
      grid.innerHTML = renderCatalogCards(catalogData.cars.slice().sort((left, right) => right.id - left.id));
    } catch (error) {
      setAlert(feedback, error instanceof Error ? error.message : 'Не удалось сохранить объявление.', 'danger');
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
      }
    }
  });
}
