import { ApiError } from './api-errors';

type RequestConfig = RequestInit & {
  cancellationKey?: string;
};

export class BaseHttpClient {
  private readonly abortControllers = new Map<string, AbortController>();

  constructor(protected readonly baseUrl: string) {}

  protected async request<T>(
    endpoint: string,
    config: RequestConfig = {}
  ): Promise<T> {
    const { cancellationKey, ...fetchConfig } = config;

    if (cancellationKey) {
      this.abortControllers.get(cancellationKey)?.abort('Duplicate request');
      const controller = new AbortController();
      this.abortControllers.set(cancellationKey, controller);
      fetchConfig.signal = controller.signal;
    }

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: { 'Content-Type': 'application/json', ...fetchConfig.headers },
        ...fetchConfig,
      });

      if (!response.ok) {
        throw new ApiError(`HTTP Error: ${response.status}`, response.status);
      }

      return await response.json();
    } catch (error: any) {
      if (error.name === 'AbortError') throw error;
      throw new ApiError(error.message || 'Network Error');
    } finally {
      if (cancellationKey) this.abortControllers.delete(cancellationKey);
    }
  }
}
