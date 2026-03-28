import Handlebars from 'handlebars';

let isRegistered = false;

export function registerTemplateHelpers(): void {
  if (isRegistered) {
    return;
  }

  Handlebars.registerHelper('formatPrice', (value: number) => `${value.toLocaleString('ru-RU')} ₽`);
  Handlebars.registerHelper('formatMileage', (value: number) => `${value.toLocaleString('ru-RU')} км`);

  isRegistered = true;
}
