import { BaseHttpClient } from '../core/base-client';
import { CurrencyMapper } from '../mappers/currency-mapper';
import { CurrencyDTO, CurrencyModel } from '../models/currency';
import { mockData } from '../../data/data';

export class CurrencyService extends BaseHttpClient {
  private readonly RESOURCE = '/currency';

  async getAllRates(): Promise<CurrencyModel[]> {
    try {
      const dtos = await this.request<CurrencyDTO[]>(this.RESOURCE, {
        cancellationKey: 'fetch-rates',
      });
      return dtos.map((dto) => CurrencyMapper.toDomain(dto));
    } catch (error: any) {
      if (error.name === 'AbortError') throw error;
      // Фоллбэк на локальные данные
      return (mockData as CurrencyDTO[]).map((dto) =>
        CurrencyMapper.toDomain(dto)
      );
    }
  }
}
