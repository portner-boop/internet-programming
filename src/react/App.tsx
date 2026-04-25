import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { StatusBanner } from './components/StatusBanner';
import { useCarCatalog } from './hooks/useCarCatalog';
import { usePurchases } from './hooks/usePurchases';
import { useSubscriptions } from './hooks/useSubscriptions';
import { CarDetailsRoute } from './pages/CarDetailsRoute';
import { CarFormRoute } from './pages/CarFormRoute';
import { CatalogRoute } from './pages/CatalogRoute';
import { PurchasesRoute } from './pages/PurchasesRoute';
import { SubscriptionsRoute } from './pages/SubscriptionsRoute';

export function App() {
  const {
    cars,
    categories,
    errorMessage,
    formMode,
    formValues,
    isLoading,
    isSaving,
    selectedCar,
    sellers,
    statusMessage,
    onCancelEdit,
    onDelete,
    onSelectById,
    onStartCreate,
    onStartEdit,
    onSubmit,
  } = useCarCatalog();

  const {
    error: purchaseError,
    formValues: purchaseFormValues,
    isLoading: isPurchaseLoading,
    isSaving: isPurchaseSaving,
    purchases,
    statusMessage: purchaseStatusMessage,
    submitPurchase,
    updateField: updatePurchaseField,
  } = usePurchases(cars);

  const {
    addSubscription,
    deleteSubscription,
    error: subscriptionError,
    formValues: subscriptionFormValues,
    isLoading: isSubscriptionLoading,
    isSaving: isSubscriptionSaving,
    statusMessage: subscriptionStatusMessage,
    subscriptions,
    updateField: updateSubscriptionField,
  } = useSubscriptions(categories);

  async function handleDelete(id: string | number): Promise<void> {
    const shouldDelete = window.confirm('Удалить выбранное объявление из каталога?');

    if (!shouldDelete) {
      return;
    }

    await onDelete(id);
  }

  return (
    <AppLayout>
      <section className="hero-panel text-white rounded-4 p-4 p-lg-5 mb-4 shadow-sm">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-7">
            <span className="badge text-bg-light text-primary mb-3">Новые поступления</span>
            <h2 className="display-5 fw-bold mb-3">Каталог, покупки и подписки в одном SPA</h2>
            <p className="lead mb-4">
              Управляйте карточками автомобилей, оформляйте покупки и подписки без перезагрузки страниц.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <div className="hero-stat">
                <span className="hero-stat-value">{cars.length}</span>
                <span className="hero-stat-label">объявлений</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">{sellers.length}</span>
                <span className="hero-stat-label">продавцов</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">{categories.length}</span>
                <span className="hero-stat-label">категории</span>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="soft-card bg-white rounded-4 p-4 h-100">
              <p className="text-uppercase text-secondary small fw-semibold mb-2">Сервис</p>
              <h3 className="h4 mb-3">Что реализовано в приложении</h3>
              <div className="d-flex flex-column gap-3 text-secondary">
                <div>Создание, редактирование и удаление карточек автомобилей.</div>
                <div>Оформление покупки автомобиля из страницы деталей.</div>
                <div>Подписки на новые объявления по категориям.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {errorMessage ? <StatusBanner message={errorMessage} tone="danger" /> : null}
      {purchaseError ? <StatusBanner message={purchaseError} tone="danger" /> : null}
      {subscriptionError ? <StatusBanner message={subscriptionError} tone="danger" /> : null}

      {statusMessage ? <StatusBanner message={statusMessage} /> : null}
      {purchaseStatusMessage ? <StatusBanner message={purchaseStatusMessage} /> : null}
      {subscriptionStatusMessage ? <StatusBanner message={subscriptionStatusMessage} /> : null}

      <Routes>
        <Route
          path="/catalog"
          element={
            <CatalogRoute
              cars={cars}
              isLoading={isLoading}
              onDelete={handleDelete}
              onEdit={onStartEdit}
            />
          }
        />
        <Route
          path="/cars/new"
          element={
            <CarFormRoute
              categories={categories}
              formMode={formMode}
              formValues={formValues}
              isSaving={isSaving}
              sellers={sellers}
              onCancelEdit={onCancelEdit}
              onSelectById={onSelectById}
              onSubmit={onSubmit}
              onStartCreate={onStartCreate}
              onStartEdit={(carId) => {
                onStartEdit(carId);
              }}
            />
          }
        />
        <Route
          path="/cars/:carId/edit"
          element={
            <CarFormRoute
              categories={categories}
              formMode={formMode}
              formValues={formValues}
              isSaving={isSaving}
              sellers={sellers}
              onCancelEdit={onCancelEdit}
              onSelectById={onSelectById}
              onSubmit={onSubmit}
              onStartCreate={onStartCreate}
              onStartEdit={(carId) => {
                onStartEdit(carId);
              }}
            />
          }
        />
        <Route
          path="/cars/:carId"
          element={
            <CarDetailsRoute
              cars={cars}
              isSavingPurchase={isPurchaseSaving}
              purchaseFormValues={purchaseFormValues}
              onPurchaseFieldChange={updatePurchaseField}
              onSubmitPurchase={submitPurchase}
            />
          }
        />
        <Route
          path="/purchases"
          element={<PurchasesRoute isLoading={isPurchaseLoading} purchases={purchases} />}
        />
        <Route
          path="/subscriptions"
          element={
            <SubscriptionsRoute
              categories={categories}
              isLoading={isSubscriptionLoading}
              isSaving={isSubscriptionSaving}
              items={subscriptions}
              values={subscriptionFormValues}
              onAdd={addSubscription}
              onChange={updateSubscriptionField}
              onDelete={deleteSubscription}
            />
          }
        />
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="*" element={<Navigate to="/catalog" replace />} />
      </Routes>
    </AppLayout>
  );
}
