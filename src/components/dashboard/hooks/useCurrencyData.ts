import { useState, useEffect } from 'react';
// Импортируем новый тип модели
import { CurrencyModel } from '../../../api/types';
import { api } from '../../../api';

export const useCurrencyData = () => {
  const [data, setData] = useState<CurrencyModel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Флаг монтирования полезен для предотвращения апдейта стейта после unmount
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        // Вызываем метод сервиса.
        // Он сам разберется с отменой предыдущих запросов благодаря cancellationKey
        const result = await api.currency.getAllRates();

        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err: any) {
        // Игнорируем ошибку отмены (это штатная ситуация)
        if (err.name === 'AbortError') return;

        if (isMounted) {
          console.error(err);
          setError('Не удалось загрузить данные');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      // В идеале мы могли бы вызвать метод .cancel() сервиса,
      // но наш BaseClient сам отменит запрос, если прилетит новый,
      // или запрос завершится сам.
    };
  }, []);

  return { data, loading, error };
};
