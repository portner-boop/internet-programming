import Handlebars from 'handlebars';
import type { CarDetails, Category } from '../types/entities';

const cardTemplate = Handlebars.compile(`
  {{#each cars}}
    <div class="col-12 col-md-6 col-xl-4">
      <article class="card h-100 soft-card border-0 overflow-hidden listing-card">
        <div class="listing-media">
          <img class="card-img-top listing-image" src="{{imageUrl}}" alt="{{brand}} {{model}}" />
        </div>
        <div class="card-body d-flex flex-column gap-3">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div>
              <h3 class="h5 card-title mb-1">{{brand}} {{model}}</h3>
              <p class="text-secondary mb-0">{{year}} год · {{category.label}}</p>
            </div>
            <span class="badge text-bg-primary fs-6">{{formatPrice price}}</span>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <span class="badge text-bg-light border text-dark"><i class="bi bi-calendar-event me-1"></i>{{year}}</span>
            <span class="badge text-bg-light border text-dark"><i class="bi bi-speedometer2 me-1"></i>{{formatMileage mileage}}</span>
            <span class="badge text-bg-light border text-dark"><i class="bi bi-fuel-pump me-1"></i>{{fuel}}</span>
          </div>
          <p class="card-text text-secondary mb-0">{{description}}</p>
          <div class="small text-secondary d-flex align-items-center gap-2">
            <i class="bi bi-person-circle"></i>
            <span>{{seller.name}} · {{seller.phone}}</span>
          </div>
          <div class="mt-auto d-flex flex-wrap gap-2">
            <a class="btn btn-primary btn-sm" href="./car.html?id={{id}}">
              <i class="bi bi-eye me-1"></i>Открыть
            </a>
            <a class="btn btn-outline-secondary btn-sm" href="./add.html?id={{id}}">
              <i class="bi bi-pencil-square me-1"></i>Изменить
            </a>
            <button class="btn btn-outline-danger btn-sm" type="button" data-action="delete" data-id="{{id}}">
              <i class="bi bi-trash me-1"></i>Удалить
            </button>
          </div>
        </div>
      </article>
    </div>
  {{/each}}
`);

const emptyTemplate = Handlebars.compile(`
  <div class="col-12">
    <div class="card soft-card border-0">
      <div class="card-body py-4 text-center">
        <h3 class="h5 mb-2">Объявления не найдены</h3>
        <p class="text-secondary mb-0">Попробуйте изменить фильтры или добавьте новый автомобиль.</p>
      </div>
    </div>
  </div>
`);

const categoryOptionsTemplate = Handlebars.compile(`
  {{#each categories}}
    <option value="{{id}}">{{label}}</option>
  {{/each}}
`);

export function renderCatalogCards(cars: CarDetails[]): string {
  if (cars.length === 0) {
    return emptyTemplate({});
  }

  return cardTemplate({ cars });
}

export function renderCategoryOptions(categories: Category[]): string {
  return categoryOptionsTemplate({ categories });
}
