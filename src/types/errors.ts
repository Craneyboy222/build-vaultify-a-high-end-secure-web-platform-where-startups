/* Error types */

/**
 * General application error
 */
export interface AppError {
  message: string;
  code: number;
}

/**
 * Error codes enumeration
 */
export enum ErrorCode {
  INVALID_INPUT = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_ERROR = 500
}
