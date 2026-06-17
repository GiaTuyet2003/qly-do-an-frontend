import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  environment
} from '../../environments/environment';

export interface Report {

  Id?: number;

  ReportType?: string;

  Description?: string;

  GeneratedAt?: string;

  FilePath?: string;

}

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private api =
    `${environment.apiUrl}/reports`;

  constructor(
    private http: HttpClient
  ) {}

  getAll(): Observable<Report[]> {

    return this.http.get<Report[]>(
      this.api
    );

  }

  generate(
    formData: FormData
  ): Observable<any> {

    return this.http.post(
      `${this.api}/generate`,
      formData
    );

  }

  delete(
    id: number
  ): Observable<any> {

    return this.http.delete(
      `${this.api}/${id}`
    );

  }

}
