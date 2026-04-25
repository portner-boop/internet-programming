import { startTransition, useEffect, useMemo, useState } from 'react';
import { createCar, getCars, removeCar, updateCar } from '../../api/repositories/carRepository';
import { getCategories } from '../../api/repositories/categoryRepository';
import { getSellers } from '../../api/repositories/sellerRepository';
import { isAbortError } from '../../api/httpClient';
import type {
  Car,
  CarDetails,
  CarEditorValues,
  Category,
  EntityId,
  Seller,
} from '../../types/entities';
import {
  createEmptyCarFormValues,
  mapCarToEditorValues,
  mapEditorValuesToCar,
} from '../utils/carForm';

type FormMode = 'create' | 'edit';
type CatalogStatus = 'idle' | 'loading' | 'ready' | 'submitting' | 'error';

function normalizeId(id: EntityId): string {
  return String(id);
}

function joinCars(cars: Car[], sellers: Seller[], categories: Category[]): CarDetails[] {
  return cars
    .map((car) => {
      const seller = sellers.find((item) => normalizeId(item.id) === normalizeId(car.sellerId));
      const category = categories.find(
        (item) => normalizeId(item.id) === normalizeId(car.categoryId),
      );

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

function attachRelations(car: Car, sellers: Seller[], categories: Category[]): CarDetails {
  const seller = sellers.find((item) => normalizeId(item.id) === normalizeId(car.sellerId));
  const category = categories.find((item) => normalizeId(item.id) === normalizeId(car.categoryId));

  if (!seller || !category) {
    throw new Error('Не удалось сопоставить автомобиль со справочниками.');
  }

  return {
    ...car,
    seller,
    category,
  };
}

function sortCars(cars: CarDetails[]): CarDetails[] {
  return cars
    .slice()
    .sort((left, right) => right.year - left.year || left.brand.localeCompare(right.brand, 'ru'));
}

export function useCarCatalog() {
  const [cars, setCars] = useState<CarDetails[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCarId, setSelectedCarId] = useState<EntityId | null>(null);
  const [editingCarId, setEditingCarId] = useState<EntityId | null>(null);
  const [status, setStatus] = useState<CatalogStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('Загрузка каталога...');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog(): Promise<void> {
      setStatus('loading');
      setErrorMessage(null);

      try {
        const [carsData, sellersData, categoriesData] = await Promise.all([
          getCars({ signal: controller.signal }),
          getSellers({ signal: controller.signal }),
          getCategories({ signal: controller.signal }),
        ]);

        const joinedCars = sortCars(joinCars(carsData, sellersData, categoriesData));
        const firstCarId = joinedCars[0]?.id ?? null;

        startTransition(() => {
          setCars(joinedCars);
          setSellers(sellersData);
          setCategories(categoriesData);
          setSelectedCarId(firstCarId);
          setEditingCarId(null);
          setStatus('ready');
          setStatusMessage('Каталог загружен. Можно добавлять, редактировать и удалять записи.');
        });
      } catch (error) {
        if (isAbortError(error)) {
          return;
        }

        setStatus('error');
        setErrorMessage(error instanceof Error ? error.message : 'Не удалось загрузить каталог.');
      }
    }

    void loadCatalog();

    return () => {
      controller.abort();
    };
  }, []);

  const selectedCar = useMemo(
    () => cars.find((car) => normalizeId(car.id) === normalizeId(selectedCarId ?? '')) ?? null,
    [cars, selectedCarId],
  );

  const editingCar = useMemo(
    () => cars.find((car) => normalizeId(car.id) === normalizeId(editingCarId ?? '')) ?? null,
    [cars, editingCarId],
  );

  const formMode: FormMode = editingCar ? 'edit' : 'create';

  const formValues: CarEditorValues = useMemo(() => {
    if (editingCar) {
      return mapCarToEditorValues(editingCar);
    }

    return createEmptyCarFormValues(sellers, categories);
  }, [editingCar, sellers, categories]);

  async function handleSubmit(values: CarEditorValues): Promise<void> {
    setStatus('submitting');
    setErrorMessage(null);

    try {
      const payload = mapEditorValuesToCar(values);

      if (editingCar) {
        const updatedCar = await updateCar(editingCar.id, payload);
        const joinedUpdatedCar = attachRelations(updatedCar, sellers, categories);

        startTransition(() => {
          setCars((currentCars) =>
            sortCars(
              currentCars.map((car) =>
                normalizeId(car.id) === normalizeId(joinedUpdatedCar.id) ? joinedUpdatedCar : car,
              ),
            ),
          );
          setSelectedCarId(joinedUpdatedCar.id);
          setEditingCarId(null);
          setStatus('ready');
          setStatusMessage(
            `Объявление ${joinedUpdatedCar.brand} ${joinedUpdatedCar.model} обновлено.`,
          );
        });
      } else {
        const createdCar = await createCar(payload);
        const joinedCreatedCar = attachRelations(createdCar, sellers, categories);

        startTransition(() => {
          setCars((currentCars) => sortCars([joinedCreatedCar, ...currentCars]));
          setSelectedCarId(joinedCreatedCar.id);
          setStatus('ready');
          setStatusMessage(
            `Объявление ${joinedCreatedCar.brand} ${joinedCreatedCar.model} добавлено.`,
          );
        });
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Не удалось сохранить автомобиль.');
    }
  }

  async function handleDelete(carId: EntityId): Promise<void> {
    setStatus('submitting');
    setErrorMessage(null);

    try {
      await removeCar(carId);
      const nextCars = cars.filter((car) => normalizeId(car.id) !== normalizeId(carId));
      const nextSelectedCarId =
        normalizeId(selectedCarId ?? '') === normalizeId(carId)
          ? (nextCars[0]?.id ?? null)
          : selectedCarId;

      startTransition(() => {
        setCars(nextCars);
        setSelectedCarId(nextSelectedCarId);
        setEditingCarId((currentEditingCarId) =>
          normalizeId(currentEditingCarId ?? '') === normalizeId(carId)
            ? null
            : currentEditingCarId,
        );
        setStatus('ready');
        setStatusMessage('Объявление удалено из каталога.');
      });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Не удалось удалить автомобиль.');
    }
  }

  function handleSelect(carId: EntityId): void {
    setSelectedCarId(carId);
  }

  function handleStartCreate(): void {
    startTransition(() => {
      setEditingCarId(null);
      setStatusMessage('Форма переключена в режим добавления новой записи.');
    });
  }

  function handleStartEdit(carId: EntityId): void {
    startTransition(() => {
      setEditingCarId(carId);
      setSelectedCarId(carId);
      setStatusMessage('Форма переключена в режим редактирования выбранного автомобиля.');
    });
  }

  function handleCancelEdit(): void {
    startTransition(() => {
      setEditingCarId(null);
      setStatusMessage('Редактирование отменено. Форма снова готова к добавлению.');
    });
  }

  function handleSelectById(carId: EntityId | null): void {
    setSelectedCarId(carId);
  }

  const isLoading = status === 'loading';
  const isSaving = status === 'submitting';

  return {
    cars,
    categories,
    errorMessage,
    formMode,
    formValues,
    isLoading,
    isSaving,
    selectedCar,
    sellers,
    status,
    statusMessage,
    onCancelEdit: handleCancelEdit,
    onDelete: handleDelete,
    onSelect: handleSelect,
    onSelectById: handleSelectById,
    onStartCreate: handleStartCreate,
    onStartEdit: handleStartEdit,
    onSubmit: handleSubmit,
  };
}
