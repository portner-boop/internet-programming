import { useEffect, useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import type { CarEditorValues, Category, Seller } from '../../types/entities';
import { validateCarForm } from '../utils/carForm';

interface CarFormProps {
  categories: Category[];
  initialValues: CarEditorValues;
  isSaving: boolean;
  mode: 'create' | 'edit';
  sellers: Seller[];
  onCancelEdit: () => void;
  onSubmit: (values: CarEditorValues) => Promise<void>;
}

type TouchedFields = Partial<Record<keyof CarEditorValues, boolean>>;

const fuelOptions = ['Бензин', 'Дизель', 'Гибрид', 'Электро'];

export function CarForm({
  categories,
  initialValues,
  isSaving,
  mode,
  sellers,
  onCancelEdit,
  onSubmit,
}: CarFormProps) {
  const [values, setValues] = useState<CarEditorValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  useEffect(() => {
    setValues(initialValues);
    setTouched({});
    setIsSubmitted(false);
  }, [initialValues]);

  const errors = validateCarForm(values);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void {
    const { name, value } = event.target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void {
    const { name } = event.target;

    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitted(true);

    if (Object.keys(errors).length > 0) {
      return;
    }

    await onSubmit(values);
  }

  function isInvalid(field: keyof CarEditorValues): boolean {
    return Boolean(errors[field] && (isSubmitted || touched[field]));
  }

  function getFieldClassName(field: keyof CarEditorValues): string {
    return isInvalid(field) ? 'form-control is-invalid' : 'form-control';
  }

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="brand">
            Марка
          </label>
          <input
            id="brand"
            name="brand"
            className={getFieldClassName('brand')}
            value={values.brand}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('brand') ? <div className="invalid-feedback">{errors.brand}</div> : null}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="model">
            Модель
          </label>
          <input
            id="model"
            name="model"
            className={getFieldClassName('model')}
            value={values.model}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('model') ? <div className="invalid-feedback">{errors.model}</div> : null}
        </div>

        <div className="col-6 col-md-4">
          <label className="form-label" htmlFor="year">
            Год
          </label>
          <input
            id="year"
            name="year"
            type="number"
            className={getFieldClassName('year')}
            value={values.year}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('year') ? <div className="invalid-feedback">{errors.year}</div> : null}
        </div>

        <div className="col-6 col-md-4">
          <label className="form-label" htmlFor="price">
            Цена
          </label>
          <input
            id="price"
            name="price"
            type="number"
            className={getFieldClassName('price')}
            value={values.price}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('price') ? <div className="invalid-feedback">{errors.price}</div> : null}
        </div>

        <div className="col-12 col-md-4">
          <label className="form-label" htmlFor="mileage">
            Пробег
          </label>
          <input
            id="mileage"
            name="mileage"
            type="number"
            className={getFieldClassName('mileage')}
            value={values.mileage}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('mileage') ? <div className="invalid-feedback">{errors.mileage}</div> : null}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="fuel">
            Тип топлива
          </label>
          <select
            id="fuel"
            name="fuel"
            className="form-select"
            value={values.fuel}
            onBlur={handleBlur}
            onChange={handleChange}
          >
            {fuelOptions.map((fuelOption) => (
              <option key={fuelOption} value={fuelOption}>
                {fuelOption}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="categoryId">
            Категория
          </label>
          <select
            id="categoryId"
            name="categoryId"
            className={isInvalid('categoryId') ? 'form-select is-invalid' : 'form-select'}
            value={values.categoryId}
            onBlur={handleBlur}
            onChange={handleChange}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
          {isInvalid('categoryId') ? (
            <div className="invalid-feedback">{errors.categoryId}</div>
          ) : null}
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="imageUrl">
            Изображение
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            className={getFieldClassName('imageUrl')}
            value={values.imageUrl}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('imageUrl') ? <div className="invalid-feedback">{errors.imageUrl}</div> : null}
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="description">
            Описание
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            className={isInvalid('description') ? 'form-control is-invalid' : 'form-control'}
            value={values.description}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('description') ? (
            <div className="invalid-feedback">{errors.description}</div>
          ) : null}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="engine">
            Двигатель
          </label>
          <input
            id="engine"
            name="engine"
            className={getFieldClassName('engine')}
            value={values.engine}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('engine') ? <div className="invalid-feedback">{errors.engine}</div> : null}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="transmission">
            Коробка передач
          </label>
          <input
            id="transmission"
            name="transmission"
            className={getFieldClassName('transmission')}
            value={values.transmission}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('transmission') ? (
            <div className="invalid-feedback">{errors.transmission}</div>
          ) : null}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="drive">
            Привод
          </label>
          <input
            id="drive"
            name="drive"
            className={getFieldClassName('drive')}
            value={values.drive}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('drive') ? <div className="invalid-feedback">{errors.drive}</div> : null}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="condition">
            Состояние
          </label>
          <input
            id="condition"
            name="condition"
            className={getFieldClassName('condition')}
            value={values.condition}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {isInvalid('condition') ? (
            <div className="invalid-feedback">{errors.condition}</div>
          ) : null}
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="sellerId">
            Продавец
          </label>
          <select
            id="sellerId"
            name="sellerId"
            className={isInvalid('sellerId') ? 'form-select is-invalid' : 'form-select'}
            value={values.sellerId}
            onBlur={handleBlur}
            onChange={handleChange}
          >
            {sellers.map((seller) => (
              <option key={seller.id} value={seller.id}>
                {seller.name} · {seller.city}
              </option>
            ))}
          </select>
          {isInvalid('sellerId') ? <div className="invalid-feedback">{errors.sellerId}</div> : null}
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2">
        <button type="submit" className="btn btn-primary" disabled={isSaving}>
          {isSaving
            ? 'Сохраняем...'
            : mode === 'edit'
              ? 'Сохранить изменения'
              : 'Добавить автомобиль'}
        </button>
        {mode === 'edit' ? (
          <button type="button" className="btn btn-outline-secondary" onClick={onCancelEdit}>
            Отменить редактирование
          </button>
        ) : null}
      </div>
    </form>
  );
}
