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

export interface Document {

Id?: number;

FileName: string;

FilePath?: string;

PublicId?: string;

FileSize: number;

FileType: string;

ProjectId: number;

UploadedAt?: Date;
}


@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private api =
    `${environment.apiUrl}/documents`;

  constructor(
    private http: HttpClient
  ) {}

  getAll(): Observable<Document[]> {

    return this.http.get<Document[]>(
      this.api
    );

  }

  upload(
    file: File,
    projectId: number
  ): Observable<any> {

    const formData =
      new FormData();

    formData.append(
      'file',
      file
    );

    formData.append(
      'projectId',
      projectId.toString()
    );

    return this.http.post(
      `${this.api}/upload`,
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
