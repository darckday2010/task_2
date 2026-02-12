export type ICurrencyData = {
  date: string; // "2016-02-01"
  month: string; // "фев 2016"
  indicator: string; // "Курс доллара"
  value: number; // 72
  id?: string; // mockApi добавляет id
};

export type CurrencyType = 'Курс доллара' | 'Курс евро' | 'Курс юаня';

export const ALL_CURRENCIES: CurrencyType[] = [
  'Курс доллара',
  'Курс евро',
  'Курс юаня',
];
