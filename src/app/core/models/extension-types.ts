export type PagingModel = {
  pageNumber: number;
  pageSize: number;
};

export type ApiPagedResponse<T> = {
  readonly items: ReadonlyArray<T>;
  readonly totalCount: number;
  readonly hasNextPage: boolean;
  readonly hasPreviousPage: boolean;
} & Readonly<PagingModel>;

export type SearchFilters<T> = {
  [K in keyof T]: T[K];
} & PagingModel;
