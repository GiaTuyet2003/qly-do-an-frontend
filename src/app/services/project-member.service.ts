import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ProjectMember {
  Id?: number;
  ProjectId: number;
  MaSinhVien?: string;
  HoVaTen?: string;
  Role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectMemberService {

  private api =
    `${environment.apiUrl}/projectmembers`;

  constructor(
    private http: HttpClient
  ) {}

  getAll(): Observable<ProjectMember[]> {
    return this.http.get<ProjectMember[]>(this.api);
  }

  getById(id: number): Observable<ProjectMember> {
    return this.http.get<ProjectMember>(
      `${this.api}/${id}`
    );
  }

  create(member: ProjectMember) {
    return this.http.post(
      this.api,
      member
    );
  }

  update(
    id: number,
    member: ProjectMember
  ) {
    return this.http.put(
      `${this.api}/${id}`,
      member
    );
  }

  delete(id: number) {
    return this.http.delete(
      `${this.api}/${id}`
    );
  }

  getByProjectId(projectId: number) {
    return this.http.get<ProjectMember[]>(
      `${this.api}/project/${projectId}`
    );
  }

}