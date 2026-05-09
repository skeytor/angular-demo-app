import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

export type HttpOptions = {
  headers?:
    | HttpHeaders
    | {
        [header: string]: string | string[];
      };
  context?: HttpContext;
  observe?: 'body';
  params?:
    | HttpParams
    | {
        [param: string]: string | number | boolean | ReadonlyArray<string | number | boolean>;
      };
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
  transferCache?:
    | {
        includeHeaders?: string[];
      }
    | boolean;
};

export abstract class BaseApiClient {
  private readonly _baseUrl = '';
  protected readonly httpClient = inject(HttpClient);

  public get<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.httpClient.get<T>(`${this._baseUrl}${endpoint}`, options);
  }

  public post<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.httpClient.post<T>(`${this._baseUrl}${endpoint}`, body, options);
  }

  public put<T>(endpoint: string, body: any, options?: HttpOptions): Observable<T> {
    return this.httpClient.put<T>(`${this._baseUrl}${endpoint}`, body, options);
  }

  public delete<T>(endpoint: string, options?: HttpOptions): Observable<T> {
    return this.httpClient.delete<T>(`${this._baseUrl}${endpoint}`, options);
  }
}
