import { CurrencyDTO, CurrencyModel } from '../models/currency';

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
  static toDomain(dto: CurrencyDTO): CurrencyModel {
    return {
      id: dto.id || crypto.randomUUID(),
      date: this.fixDate(dto.date, dto.month),
      label: dto.month || 'Неизв. дата',
      currencyName: dto.indicator || 'Неизвестная валюта',
      value: typeof dto.value === 'number' ? dto.value : 0,
    };
  }

  private static fixDate(rawDate?: string, monthStr?: string): string {
    if (!monthStr || !rawDate) return rawDate || new Date().toISOString();
    const [monthName, year] = monthStr.split(' ');
    const monthCode = MONTH_MAP[monthName?.toLowerCase()];

    if (monthCode && year) {
      const originalDay = rawDate.split('-')[2] || '01';
      return `${year}-${monthCode}-${originalDay}`;
    }
    return rawDate;
  }
}
