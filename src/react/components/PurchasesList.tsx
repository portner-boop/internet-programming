import type { CarDetails, EntityId } from '../../types/entities';

interface PurchaseItem {
    id: EntityId;
    carId: EntityId;
    customerName: string;
    customerPhone: string;
    paymentMethod: string;
    createdAt: string;
    car: CarDetails;
}

interface PurchasesListProps {
    purchases: PurchaseItem[];
}

export function PurchasesList({ purchases }: PurchasesListProps) {
    if (purchases.length === 0) {
        return (
            <div className="empty-state">
                <h3 className="h5">Покупок пока нет</h3>
                <p className="text-secondary mb-0">
                    Откройте карточку автомобиля и оформите покупку, чтобы она появилась в списке.
                </p>
            </div>
        );
    }

    return (
        <div className="row g-3">
            {purchases.map((purchase) => (
                <div className="col-12" key={purchase.id}>
                    <article className="card border-0 shadow-sm">
                        <div className="card-body">
                            <div className="d-flex justify-content-between flex-wrap gap-2 mb-2">
                                <h3 className="h5 mb-0">
                                    {purchase.car.brand} {purchase.car.model}
                                </h3>
                                <span className="badge text-bg-light">
                                    {new Date(purchase.createdAt).toLocaleDateString('ru-RU')}
                                </span>
                            </div>
                            <div className="text-secondary">
                                <div>Покупатель: {purchase.customerName}</div>
                                <div>Телефон: {purchase.customerPhone}</div>
                                <div>Оплата: {purchase.paymentMethod}</div>
                                <div>Стоимость: {purchase.car.price.toLocaleString('ru-RU')} ₽</div>
                            </div>
                        </div>
                    </article>
                </div>
            ))}
        </div>
    );
}
