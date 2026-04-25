import { useMemo } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

interface PurchaseFormValues {
    customerName: string;
    customerPhone: string;
    paymentMethod: string;
}

interface PurchaseFormProps {
    isSaving: boolean;
    values: PurchaseFormValues;
    onChange: (field: keyof PurchaseFormValues, value: string) => void;
    onSubmit: () => Promise<void>;
}

const paymentMethods = ['Банковская карта', 'Наличными', 'Лизинг'];

export function PurchaseForm({ isSaving, values, onChange, onSubmit }: PurchaseFormProps) {
    const isFormValid = useMemo(
        () =>
            values.customerName.trim().length >= 2 &&
            values.customerPhone.trim().length >= 6 &&
            values.paymentMethod.trim().length > 0,
        [values.customerName, values.customerPhone, values.paymentMethod],
    );

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        if (!isFormValid) {
            return;
        }

        await onSubmit();
    }

    function handleInputChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
        const { name, value } = event.target;
        onChange(name as keyof PurchaseFormValues, value);
    }

    return (
        <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
            <div>
                <label className="form-label" htmlFor="customerName">
                    Имя покупателя
                </label>
                <input
                    id="customerName"
                    name="customerName"
                    className="form-control"
                    value={values.customerName}
                    onChange={handleInputChange}
                />
            </div>

            <div>
                <label className="form-label" htmlFor="customerPhone">
                    Телефон
                </label>
                <input
                    id="customerPhone"
                    name="customerPhone"
                    className="form-control"
                    value={values.customerPhone}
                    onChange={handleInputChange}
                />
            </div>

            <div>
                <label className="form-label" htmlFor="paymentMethod">
                    Способ оплаты
                </label>
                <select
                    id="paymentMethod"
                    name="paymentMethod"
                    className="form-select"
                    value={values.paymentMethod}
                    onChange={handleInputChange}
                >
                    {paymentMethods.map((paymentMethod) => (
                        <option key={paymentMethod} value={paymentMethod}>
                            {paymentMethod}
                        </option>
                    ))}
                </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={!isFormValid || isSaving}>
                {isSaving ? 'Оформляем...' : 'Оформить покупку'}
            </button>
        </form>
    );
}
