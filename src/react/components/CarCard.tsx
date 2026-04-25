import type { CarDetails } from '../../types/entities';

interface CarCardProps {
  car: CarDetails;
  isActive: boolean;
  onDelete: (id: CarDetails['id']) => void;
  onEdit: (id: CarDetails['id']) => void;
  onSelect: (id: CarDetails['id']) => void;
}

export function CarCard({ car, isActive, onDelete, onEdit, onSelect }: CarCardProps) {
  return (
    <article
      className={`card border-0 shadow-sm listing-card h-100 ${isActive ? 'listing-card-active' : ''}`}
    >
      <div className="listing-media">
        <img src={car.imageUrl} alt={`${car.brand} ${car.model}`} className="listing-image" />
      </div>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
          <div>
            <span className="badge text-bg-primary-subtle text-primary-emphasis mb-2">
              {car.category.label}
            </span>
            <h3 className="card-title fw-semibold mb-1">
              {car.brand} {car.model}
            </h3>
            <p className="text-secondary small mb-0">
              {car.year} год, {car.fuel}
            </p>
          </div>
          <strong className="text-primary fs-5">{car.price.toLocaleString('ru-RU')} ₽</strong>
        </div>

        <div className="small text-secondary mb-3">
          <div>Пробег: {car.mileage.toLocaleString('ru-RU')} км</div>
          <div>Продавец: {car.seller.name}</div>
          <div>Город: {car.seller.city}</div>
        </div>

        <p className="card-text flex-grow-1">{car.description}</p>

        <div className="d-flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => onSelect(car.id)}
          >
            Подробнее
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onEdit(car.id)}>
            Редактировать
          </button>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(car.id)}
          >
            Удалить
          </button>
        </div>
      </div>
    </article>
  );
}
