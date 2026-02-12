// src/components/dashboard/constants.ts

import { CurrencyType } from '../../types';
import { BRAND_COLORS } from '../../constants'; // <--- Импорт

export type CurrencySymbol = '$' | '€' | '¥';

export type CurrencyOption = {
  label: CurrencySymbol;
  id: CurrencyType;
};

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { label: '$', id: 'Курс доллара' },
  { label: '€', id: 'Курс евро' },
  { label: '¥', id: 'Курс юаня' },
];

// цвета ссылаются на единый источник правды
export const COLORS = {
  primary: BRAND_COLORS.primary,
  secondaryText: BRAND_COLORS.secondary,
};
