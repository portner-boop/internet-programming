import { Link, useParams } from 'react-router-dom';
import type { CarDetails } from '../../types/entities';
import { CarDetailsPanel } from '../components/CarDetailsPanel';
import { PurchaseForm } from '../components/PurchaseForm';
import { SectionCard } from '../components/SectionCard';

interface PurchaseFormValues {
    customerName: string;
    customerPhone: string;
    paymentMethod: string;
}

interface CarDetailsRouteProps {
    cars: CarDetails[];
    isSavingPurchase: boolean;
    purchaseFormValues: PurchaseFormValues;
    onPurchaseFieldChange: (field: keyof PurchaseFormValues, value: string) => void;
    onSubmitPurchase: (carId: string) => Promise<void>;
}

export function CarDetailsRoute({
    cars,
    isSavingPurchase,
    purchaseFormValues,
    onPurchaseFieldChange,
    onSubmitPurchase,
}: CarDetailsRouteProps) {
    const params = useParams<{ carId: string }>();
    const car = cars.find((item) => String(item.id) === String(params.carId)) ?? null;

    return (
        <div className="row g-4">
            <div className="col-12 col-xl-8">
                <SectionCard
                    badge="Детали"
                    title="Карточка автомобиля"
                    subtitle="Подробная информация о выбранном автомобиле."
                    actions={
                        car ? (
                            <Link className="btn btn-outline-primary" to={`/cars/${car.id}/edit`}>
                                Редактировать
                            </Link>
                        ) : null
                    }
                >
                    <CarDetailsPanel car={car} />
                </SectionCard>
            </div>
            <div className="col-12 col-xl-4">
                <SectionCard
                    badge="Покупка"
                    title="Оформление покупки"
                    subtitle="Введите данные покупателя и завершите оформление."
                >
                    {car ? (
                        <PurchaseForm
                            isSaving={isSavingPurchase}
                            values={purchaseFormValues}
                            onChange={onPurchaseFieldChange}
                            onSubmit={async () => {
                                await onSubmitPurchase(String(car.id));
                            }}
                        />
                    ) : (
                        <div className="empty-state">
                            <h3 className="h5">Автомобиль не найден</h3>
                            <p className="text-secondary mb-0">Вернитесь в каталог и выберите карточку заново.</p>
                        </div>
                    )}
                </SectionCard>
            </div>
        </div>
    );
}
