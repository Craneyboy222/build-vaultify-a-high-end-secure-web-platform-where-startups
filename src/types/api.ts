/* API types */

/**
 * API response structure
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

/**
 * Pagination parameters
 */
export interface Pagination {
  page: number;
  pageSize: number;
}
