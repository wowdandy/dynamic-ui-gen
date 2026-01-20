import { apiClient } from './api';
import { DataSource } from '@/types/metadata';

/**
 * Data Service
 * Handles dynamic data fetching based on component dataSource
 */
export class DataService {
  /**
   * Fetch data from a data source
   */
  static async fetchData(dataSource: string | DataSource): Promise<any> {
    if (typeof dataSource === 'string') {
      // Simple string endpoint
      return apiClient.get(dataSource);
    }

    // DataSource object with method, params, etc.
    const { endpoint, method = 'GET', params, headers } = dataSource;

    switch (method.toUpperCase()) {
      case 'GET':
        return apiClient.get(endpoint, { params, headers });
      case 'POST':
        return apiClient.post(endpoint, params, { headers });
      case 'PUT':
        return apiClient.put(endpoint, params, { headers });
      case 'DELETE':
        return apiClient.delete(endpoint, { headers });
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
  }

  /**
   * Fetch data with caching
   */
  private static cache: Map<string, { data: any; timestamp: number }> =
    new Map();
  private static CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  static async fetchDataCached(
    dataSource: string | DataSource
  ): Promise<any> {
    const cacheKey =
      typeof dataSource === 'string'
        ? dataSource
        : `${dataSource.method}:${dataSource.endpoint}`;

    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    const data = await this.fetchData(dataSource);
    this.cache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  }

  /**
   * Clear cache
   */
  static clearCache() {
    this.cache.clear();
  }
}