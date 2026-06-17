import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface EvaluationBoard {
  Id?: number;
  Name: string;
  Description?: string;
  Type: 'Midterm' | 'Final' | 'Defense' | 'Review' | 'Other';
  Status: 'Active' | 'Completed' | 'Cancelled';
  FormedDate?: string;
  ExpiredDate?: string;
  CreatedAt?: string;
  UpdatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EvaluationBoardService {

  private api = `${environment.apiUrl}/evaluationboards`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<EvaluationBoard[]> {
    return this.http.get<EvaluationBoard[]>(this.api);
  }

  getActiveBoards(): Observable<EvaluationBoard[]> {
    return this.http.get<EvaluationBoard[]>(`${this.api}/active`);
  }

  getById(id: number): Observable<EvaluationBoard> {
    return this.http.get<EvaluationBoard>(`${this.api}/${id}`);
  }

  create(board: EvaluationBoard): Observable<EvaluationBoard> {
    return this.http.post<EvaluationBoard>(this.api, board);
  }

  update(id: number, board: EvaluationBoard): Observable<any> {
    return this.http.put(`${this.api}/${id}`, board);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
