// --- DTO (Data Transfer Objects) - То, что приходит с сервера ---
// Мы не управляем этими типами, они зависят от бэкенда.
export interface CurrencyDTO {
  id?: string;
  date?: string; // Может прийти null или кривая строка
  month?: string;
  indicator?: string;
  value?: number;
}

// --- Domain Models - То, что мы используем в UI ---
// Мы гарантируем, что здесь данные чистые и удобные.
export interface CurrencyModel {
  id: string;
  date: string; // Всегда валидная ISO строка YYYY-MM-DD
  label: string; // Например, "фев 2016"
  currencyName: string;
  value: number;
}

// Кастомная ошибка API для удобной обработки
export class ApiError extends Error {
  constructor(
    public message: string,
    public status?: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
