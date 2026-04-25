import type { CarDetails } from '../../types/entities';
import { CarCard } from './CarCard';

interface CarListProps {
  cars: CarDetails[];
  selectedCarId: CarDetails['id'] | null;
  onDelete: (id: CarDetails['id']) => void;
  onEdit: (id: CarDetails['id']) => void;
  onSelect: (id: CarDetails['id']) => void;
}

export function CarList({ cars, selectedCarId, onDelete, onEdit, onSelect }: CarListProps) {
  if (cars.length === 0) {
    return (
      <div className="empty-state">
        <h3 className="h5">Каталог пока пуст</h3>
        <p className="text-secondary mb-0">
          Добавьте первый автомобиль через форму справа, и React сразу создаст новую карточку в DOM.
        </p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {cars.map((car) => (
        <div className="col-12 col-md-6" key={car.id}>
          <CarCard
            car={car}
            isActive={selectedCarId !== null && String(selectedCarId) === String(car.id)}
            onDelete={onDelete}
            onEdit={onEdit}
            onSelect={onSelect}
          />
        </div>
      ))}
    </div>
  );
}
