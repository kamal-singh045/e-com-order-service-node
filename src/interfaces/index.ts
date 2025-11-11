export interface IApiResponse<T = void> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: IPaginatedResponse;
}

export interface IPaginatedInput {
  page: number;
  limit: number;
}

export interface IPaginatedResponse {
  page: number;
  limit: number;
  total: number;
  maxPages: number;
}
