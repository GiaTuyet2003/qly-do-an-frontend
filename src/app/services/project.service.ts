import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Project {
  Id?: number;
  Name: string;
  Description?: string;
  StartDate?: string;
  EndDate?: string;
  FacultyId?: number;
  Status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private api = `${environment.apiUrl}/projects`;

  constructor(
    private http: HttpClient
  ) {}

  getAll(): Observable<Project[]> {
    return this.http.get<Project[]>(this.api);
  }

  getById(id: number): Observable<Project> {
    return this.http.get<Project>(
      `${this.api}/${id}`
    );
  }

  create(project: Project): Observable<Project> {
    return this.http.post<Project>(
      this.api,
      project
    );
  }

  update(
    id: number,
    project: Project
  ): Observable<any> {

    return this.http.put(
      `${this.api}/${id}`,
      project
    );

  }

  delete(id: number): Observable<any> {
    return this.http.delete(
      `${this.api}/${id}`
    );
  }

}