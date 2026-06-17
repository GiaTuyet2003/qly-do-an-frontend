import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api =
    `${environment.apiUrl}/users/login`;

  constructor(
    private http: HttpClient
  ) {}

  login(data: any) {
    return this.http.post(
      this.api,
      data
    );
  }

}