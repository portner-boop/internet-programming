import { Link, useNavigate } from 'react-router-dom';
import type { CarDetails } from '../../types/entities';
import { CarList } from '../components/CarList';
import { SectionCard } from '../components/SectionCard';

interface CatalogRouteProps {
    cars: CarDetails[];
    isLoading: boolean;
    onDelete: (id: CarDetails['id']) => Promise<void>;
    onEdit: (id: CarDetails['id']) => void;
}

export function CatalogRoute({ cars, isLoading, onDelete, onEdit }: CatalogRouteProps) {
    const navigate = useNavigate();

    return (
        <SectionCard
            badge="Каталог"
            title="Каталог автомобилей"
            subtitle="Просматривайте карточки, переходите в детали и управляйте объявлениями."
            actions={
                <Link className="btn btn-outline-primary" to="/cars/new">
                    Добавить объявление
                </Link>
            }
        >
            {isLoading ? (
                <div className="empty-state">
                    <h3 className="h5">Загружаем каталог</h3>
                    <p className="text-secondary mb-0">Подтягиваем автомобили и справочники...</p>
                </div>
            ) : (
                <CarList
                    cars={cars}
                    selectedCarId={null}
                    onDelete={onDelete}
                    onEdit={(carId) => {
                        onEdit(carId);
                        navigate(`/cars/${carId}/edit`);
                    }}
                    onSelect={(carId) => {
                        navigate(`/cars/${carId}`);
                    }}
                />
            )}
        </SectionCard>
    );
}
