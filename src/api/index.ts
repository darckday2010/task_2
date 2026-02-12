import { CurrencyService } from './services/currency.service';

// Создаем инстансы. В будущем тут добавятся userService, analyticsService и т.д.
const API_BASE_URL = 'https://698de249b79d1c928ed6e457.mockapi.io';

export const api = {
  currency: new CurrencyService(API_BASE_URL),
  // user: new UserService(API_BASE_URL),
};

// Экспортируем типы для удобства компонентов
export * from './models/currency';
export * from './core/api-errors';
