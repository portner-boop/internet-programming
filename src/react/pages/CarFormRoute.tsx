import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { CarEditorValues, Category, Seller } from '../../types/entities';
import { CarForm } from '../components/CarForm';
import { SectionCard } from '../components/SectionCard';

interface CarFormRouteProps {
  categories: Category[];
  formMode: 'create' | 'edit';
  formValues: CarEditorValues;
  isSaving: boolean;
  sellers: Seller[];
  onCancelEdit: () => void;
  onSelectById: (id: string | null) => void;
  onSubmit: (values: CarEditorValues) => Promise<void>;
  onStartCreate: () => void;
  onStartEdit: (id: string) => void;
}

export function CarFormRoute({
  categories,
  formMode,
  formValues,
  isSaving,
  sellers,
  onCancelEdit,
  onSelectById,
  onSubmit,
  onStartCreate,
  onStartEdit,
}: CarFormRouteProps) {
  const navigate = useNavigate();
  const params = useParams<{ carId?: string }>();

  useEffect(() => {
    if (params.carId) {
      onStartEdit(params.carId);
      onSelectById(params.carId);
      return;
    }

    onStartCreate();
  }, [params.carId]);

  return (
    <SectionCard
      badge={formMode === 'edit' ? 'Редактирование' : 'Новое объявление'}
      title={formMode === 'edit' ? 'Изменить объявление' : 'Разместить автомобиль'}
      subtitle="Заполните карточку автомобиля для публикации в каталоге."
    >
      <CarForm
        categories={categories}
        initialValues={formValues}
        isSaving={isSaving}
        mode={formMode}
        sellers={sellers}
        onCancelEdit={() => {
          onCancelEdit();
          navigate('/catalog');
        }}
        onSubmit={async (values) => {
          await onSubmit(values);
          navigate('/catalog');
        }}
      />
    </SectionCard>
  );
}
