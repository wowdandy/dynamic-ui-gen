import { apiClient } from './api';
import { Screen, ScreenMetadata, ValidationResult } from '@/types/metadata';

export interface ScreenListResponse {
  screens: Screen[];
  total: number;
  page: number;
  page_size: number;
}

export interface CreateScreenRequest {
  tenant_id: number;
  screen_name: string;
  screen_id: string;
  layout_type: string;
  metadata: ScreenMetadata;
  description?: string;
}

export interface UpdateScreenRequest {
  screen_name?: string;
  layout_type?: string;
  metadata?: ScreenMetadata;
  description?: string;
}

/**
 * Screen Service
 * Handles all screen-related API calls
 */
export class ScreenService {
  /**
   * Get list of screens
   */
  static async getScreens(params?: {
    tenant_id?: number;
    skip?: number;
    limit?: number;
  }): Promise<ScreenListResponse> {
    const queryParams = new URLSearchParams();
    if (params?.tenant_id) queryParams.append('tenant_id', params.tenant_id.toString());
    if (params?.skip) queryParams.append('skip', params.skip.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    return apiClient.get<ScreenListResponse>(
      `/api/screens?${queryParams.toString()}`
    );
  }

  /**
   * Get a single screen by ID
   */
  static async getScreen(screenId: string): Promise<Screen> {
    return apiClient.get<Screen>(`/api/screens/${screenId}`);
  }

  /**
   * Create a new screen
   */
  static async createScreen(data: CreateScreenRequest): Promise<Screen> {
    return apiClient.post<Screen>('/api/screens', data);
  }

  /**
   * Update an existing screen
   */
  static async updateScreen(
    screenId: string,
    data: UpdateScreenRequest
  ): Promise<Screen> {
    return apiClient.put<Screen>(`/api/screens/${screenId}`, data);
  }

  /**
   * Delete a screen
   */
  static async deleteScreen(screenId: string): Promise<void> {
    return apiClient.delete<void>(`/api/screens/${screenId}`);
  }

  /**
   * Validate screen metadata
   */
  static async validateScreen(screenId: string): Promise<ValidationResult> {
    return apiClient.post<ValidationResult>(
      `/api/screens/${screenId}/validate`
    );
  }

  /**
   * Validate metadata without saving
   */
  static async validateMetadata(
    metadata: ScreenMetadata
  ): Promise<ValidationResult> {
    return apiClient.post<ValidationResult>(
      '/api/screens/validate-metadata',
      metadata
    );
  }
}