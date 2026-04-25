import type { CarDetails } from '../../types/entities';

interface CarDetailsPanelProps {
  car: CarDetails | null;
}

export function CarDetailsPanel({ car }: CarDetailsPanelProps) {
  if (!car) {
    return (
      <div className="empty-state">
        <h3 className="h5">Нет выбранного автомобиля</h3>
        <p className="text-secondary mb-0">
          Выберите карточку из списка, чтобы посмотреть подробную информацию об объекте.
        </p>
      </div>
    );
  }

  return (
    <div className="row g-4 align-items-start">
      <div className="col-12 col-lg-5">
        <div className="details-image-wrap">
          <img src={car.imageUrl} alt={`${car.brand} ${car.model}`} className="details-image" />
        </div>
      </div>
      <div className="col-12 col-lg-7">
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge text-bg-primary-subtle text-primary-emphasis">
            {car.category.label}
          </span>
          <span className="badge text-bg-light">{car.condition}</span>
          <span className="badge text-bg-light">{car.drive} привод</span>
        </div>
        <h3 className="h2 mb-2">
          {car.brand} {car.model}
        </h3>
        <p className="text-secondary mb-4">{car.description}</p>

        <div className="row g-3 mb-4">
          <div className="col-6">
            <div className="detail-tile">
              <span className="detail-label">Цена</span>
              <strong>{car.price.toLocaleString('ru-RU')} ₽</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="detail-tile">
              <span className="detail-label">Пробег</span>
              <strong>{car.mileage.toLocaleString('ru-RU')} км</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="detail-tile">
              <span className="detail-label">Двигатель</span>
              <strong>{car.engine}</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="detail-tile">
              <span className="detail-label">КПП</span>
              <strong>{car.transmission}</strong>
            </div>
          </div>
        </div>

        <div className="seller-card">
          <h4 className="h5 mb-3">Продавец</h4>
          <div className="text-secondary">
            <div>{car.seller.name}</div>
            <div>{car.seller.phone}</div>
            <div>{car.seller.email}</div>
            <div>{car.seller.city}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
