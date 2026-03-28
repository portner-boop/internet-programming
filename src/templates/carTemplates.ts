import Handlebars from 'handlebars';
import type { CarDetails } from '../types/entities';

const detailTemplate = Handlebars.compile(`
  <section class="row g-4 align-items-center mb-4">
    <div class="col-12 col-lg-7">
      <div class="card soft-card border-0 overflow-hidden">
        <img class="card-img-top listing-image listing-image-detail" src="{{imageUrl}}" alt="{{brand}} {{model}} {{year}}" />
      </div>
    </div>
    <div class="col-12 col-lg-5">
      <p class="text-uppercase text-secondary small fw-semibold mb-1">Детали</p>
      <h1 class="display-6 fw-bold mb-3">{{brand}} {{model}} {{year}}</h1>
      <div class="d-flex flex-wrap gap-2 mb-3">
        <span class="badge text-bg-primary fs-6">{{formatPrice price}}</span>
        <span class="badge text-bg-light border text-dark"><i class="bi bi-calendar-event me-1"></i>{{year}}</span>
        <span class="badge text-bg-light border text-dark"><i class="bi bi-speedometer2 me-1"></i>{{formatMileage mileage}}</span>
        <span class="badge text-bg-light border text-dark"><i class="bi bi-fuel-pump me-1"></i>{{fuel}}</span>
      </div>
      <div class="card soft-card border-0">
        <div class="card-body">
          <h2 class="h5">Характеристики</h2>
          <ul class="list-group list-group-flush">
            <li class="list-group-item px-0">Категория: {{category.label}}</li>
            <li class="list-group-item px-0">Двигатель: {{engine}}</li>
            <li class="list-group-item px-0">Коробка: {{transmission}}</li>
            <li class="list-group-item px-0">Привод: {{drive}}</li>
            <li class="list-group-item px-0">Состояние: {{condition}}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="row g-4">
    <div class="col-12 col-lg-8">
      <div class="card soft-card border-0 h-100">
        <div class="card-body">
          <h2 class="h4">Описание</h2>
          <p class="text-secondary mb-0">{{description}}</p>
        </div>
      </div>
    </div>
    <div class="col-12 col-lg-4">
      <div class="card soft-card border-0 h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="h4">Продавец</h2>
          <p class="mb-2"><i class="bi bi-person-circle me-2 text-primary"></i>{{seller.name}}</p>
          <p class="mb-2"><i class="bi bi-envelope me-2 text-primary"></i>{{seller.email}}</p>
          <p class="mb-2"><i class="bi bi-telephone me-2 text-primary"></i>{{seller.phone}}</p>
          <p class="mb-4"><i class="bi bi-geo-alt me-2 text-primary"></i>{{seller.city}}</p>
          <div class="mt-auto d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="./add.html?id={{id}}">
              <i class="bi bi-pencil-square me-1"></i>Редактировать
            </a>
            <button class="btn btn-outline-danger" type="button" data-action="delete" data-id="{{id}}">
              <i class="bi bi-trash me-1"></i>Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
`);

const messageTemplate = Handlebars.compile(`
  <section class="card soft-card border-0">
    <div class="card-body py-5 text-center">
      <h1 class="h3 mb-2">{{title}}</h1>
      <p class="text-secondary mb-3">{{message}}</p>
      <a class="btn btn-primary" href="./catalog.html">Вернуться в каталог</a>
    </div>
  </section>
`);

export function renderCarDetails(car: CarDetails): string {
  return detailTemplate(car);
}

export function renderCarMessage(title: string, message: string): string {
  return messageTemplate({ title, message });
}
