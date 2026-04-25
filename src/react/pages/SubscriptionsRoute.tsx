import { Link } from 'react-router-dom';
import type { Category, EntityId } from '../../types/entities';
import { SectionCard } from '../components/SectionCard';
import { SubscriptionPanel } from '../components/SubscriptionPanel';

interface SubscriptionFormValues {
    email: string;
    categoryId: string;
}

interface SubscriptionItem {
    id: EntityId;
    email: string;
    categoryId: EntityId;
    createdAt: string;
    category: Category;
}

interface SubscriptionsRouteProps {
    categories: Category[];
    isLoading: boolean;
    isSaving: boolean;
    items: SubscriptionItem[];
    values: SubscriptionFormValues;
    onAdd: () => Promise<void>;
    onChange: (field: keyof SubscriptionFormValues, value: string) => void;
    onDelete: (id: EntityId) => Promise<void>;
}

export function SubscriptionsRoute({
    categories,
    isLoading,
    isSaving,
    items,
    values,
    onAdd,
    onChange,
    onDelete,
}: SubscriptionsRouteProps) {
    return (
        <SectionCard
            badge="Подписки"
            title="Подписка на новые объявления"
            subtitle="Настраивайте e-mail подписки на интересующие категории автомобилей."
            actions={
                <Link className="btn btn-outline-primary" to="/catalog">
                    В каталог
                </Link>
            }
        >
            {isLoading ? (
                <div className="empty-state">
                    <h3 className="h5">Загружаем подписки</h3>
                    <p className="text-secondary mb-0">Ожидайте, данные подтягиваются с json-server.</p>
                </div>
            ) : (
                <SubscriptionPanel
                    categories={categories}
                    isSaving={isSaving}
                    items={items}
                    values={values}
                    onAdd={onAdd}
                    onChange={onChange}
                    onDelete={onDelete}
                />
            )}
        </SectionCard>
    );
}
