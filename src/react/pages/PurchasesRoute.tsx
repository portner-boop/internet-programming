import { Link } from 'react-router-dom';
import type { CarDetails, EntityId } from '../../types/entities';
import { PurchasesList } from '../components/PurchasesList';
import { SectionCard } from '../components/SectionCard';

interface PurchaseItem {
    id: EntityId;
    carId: EntityId;
    customerName: string;
    customerPhone: string;
    paymentMethod: string;
    createdAt: string;
    car: CarDetails;
}

interface PurchasesRouteProps {
    isLoading: boolean;
    purchases: PurchaseItem[];
}

export function PurchasesRoute({ isLoading, purchases }: PurchasesRouteProps) {
    return (
        <SectionCard
            badge="Покупки"
            title="История оформленных покупок"
            subtitle="Все созданные заявки на покупку автомобилей."
            actions={
                <Link className="btn btn-outline-primary" to="/catalog">
                    В каталог
                </Link>
            }
        >
            {isLoading ? (
                <div className="empty-state">
                    <h3 className="h5">Загружаем список покупок</h3>
                    <p className="text-secondary mb-0">Ожидайте, данные подтягиваются с json-server.</p>
                </div>
            ) : (
                <PurchasesList purchases={purchases} />
            )}
        </SectionCard>
    );
}
