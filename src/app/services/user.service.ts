import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  Id?: number;
  Username: string;
  FullName: string;
  Email: string;
  Role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private api =
    `${environment.apiUrl}/users`;

  constructor(
    private http: HttpClient
  ) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.api);
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(
      `${this.api}/${id}`
    );
  }

  create(user: User): Observable<User> {
    return this.http.post<User>(
      this.api,
      user
    );
  }

  update(
    id: number,
    user: User
  ): Observable<any> {

    return this.http.put(
      `${this.api}/${id}`,
      user
    );

  }

  delete(id: number): Observable<any> {

    return this.http.delete(
      `${this.api}/${id}`
    );

  }

}