import { CurrencyDTO, CurrencyModel } from './types';

// Словарь для парсинга месяцев
const MONTH_MAP: Record<string, string> = {
  янв: '01',
  фев: '02',
  мар: '03',
  апр: '04',
  май: '05',
  июн: '06',
  июл: '07',
  авг: '08',
  сент: '09',
  сен: '09',
  окт: '10',
  ноя: '11',
  дек: '12',
};

export class CurrencyMapper {
  /**
   * Превращает Грязный DTO в Чистую Модель.
   * Никогда не упадет, даже если данные битые.
   */
  static toDomain(dto: CurrencyDTO): CurrencyModel {
    return {
      id: dto.id || crypto.randomUUID(), // Если нет ID, генерим временный
      date: CurrencyMapper.fixDate(dto.date, dto.month),
      label: dto.month || 'Неизв. дата',
      currencyName: dto.indicator || 'Неизвестная валюта',
      value: typeof dto.value === 'number' ? dto.value : 0, // Защита от NaN
    };
  }
  /**
   * Приватная логика починки даты
   */
  private static fixDate(rawDate?: string, monthStr?: string): string {
    if (!monthStr || !rawDate) return rawDate || new Date().toISOString();

    const parts = monthStr.split(' ');
    const monthName = parts[0]?.toLowerCase();
    const year = parts[1];

    const monthCode = MONTH_MAP[monthName];

    if (monthCode && year) {
      // Берем день из исходной даты или ставим 01
      const originalDay = rawDate.split('-')[2] || '01';
      return `${year}-${monthCode}-${originalDay}`;
    }

    return rawDate;
  }
}
