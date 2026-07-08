export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<TData> {
  data: TData;
  message?: string;
}

export interface PaginatedResponse<TData> {
  items: TData[];
  page: number;
  pageSize: number;
  total: number;
}

export type Nullable<TValue> = TValue | null;