import type { ChangeEvent, FormEvent } from 'react';
import type { Category, EntityId } from '../../types/entities';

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

interface SubscriptionPanelProps {
    categories: Category[];
    isSaving: boolean;
    items: SubscriptionItem[];
    values: SubscriptionFormValues;
    onAdd: () => Promise<void>;
    onChange: (field: keyof SubscriptionFormValues, value: string) => void;
    onDelete: (id: EntityId) => Promise<void>;
}

export function SubscriptionPanel({
    categories,
    isSaving,
    items,
    values,
    onAdd,
    onChange,
    onDelete,
}: SubscriptionPanelProps) {
    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        if (!values.email.trim() || !values.categoryId) {
            return;
        }

        await onAdd();
    }

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
        const { name, value } = event.target;
        onChange(name as keyof SubscriptionFormValues, value);
    }

    return (
        <div className="d-flex flex-column gap-4">
            <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
                <div>
                    <label className="form-label" htmlFor="email">
                        E-mail
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-control"
                        value={values.email}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="form-label" htmlFor="categoryId">
                        Интересующая категория
                    </label>
                    <select
                        id="categoryId"
                        name="categoryId"
                        className="form-select"
                        value={values.categoryId}
                        onChange={handleChange}
                    >
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.label}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                    {isSaving ? 'Сохраняем...' : 'Оформить подписку'}
                </button>
            </form>

            <div className="d-flex flex-column gap-2">
                {items.map((item) => (
                    <article className="card border-0 shadow-sm" key={item.id}>
                        <div className="card-body d-flex justify-content-between flex-wrap gap-3 align-items-center">
                            <div>
                                <h3 className="h6 mb-1">{item.email}</h3>
                                <p className="text-secondary mb-0">Категория: {item.category.label}</p>
                            </div>
                            <button
                                type="button"
                                className="btn btn-outline-danger btn-sm"
                                disabled={isSaving}
                                onClick={() => {
                                    void onDelete(item.id);
                                }}
                            >
                                Отписаться
                            </button>
                        </div>
                    </article>
                ))}
                {items.length === 0 ? (
                    <div className="empty-state">
                        <h3 className="h5">Подписок пока нет</h3>
                        <p className="text-secondary mb-0">
                            Оставьте e-mail и категорию, чтобы получать обновления по новым автомобилям.
                        </p>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
