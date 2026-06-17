import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Faculty {
  Id?: number;
  Name: string;
  Description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FacultyService {

  private api = `${environment.apiUrl}/faculties`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Faculty[]> {
    return this.http.get<Faculty[]>(this.api);
  }

  getById(id: number): Observable<Faculty> {
    return this.http.get<Faculty>(`${this.api}/${id}`);
  }

  create(data: Faculty): Observable<Faculty> {
    return this.http.post<Faculty>(this.api, data);
  }

  update(id: number, data: Faculty) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}