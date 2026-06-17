import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface EvaluationCriterion {
  Id?: number;
  EvaluationId?: number;
  CriterionName: string;
  Score: number;
  Weight: number;
}

export interface Evaluation {
  Id?: number;
  ProjectId: number;
  BoardId: number;
  EvaluationDate?: string;
  Session: 'Midterm' | 'Final' | 'ReDefense' | 'Other';
  TotalScore?: number;
  Comments?: string;
  Status: 'Pending' | 'Approved' | 'Rejected';
  CriteriaScores?: EvaluationCriterion[];
  CreatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EvaluationService {

  private api = `${environment.apiUrl}/evaluations`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Evaluation[]> {
    return this.http.get<Evaluation[]>(this.api);
  }

  getById(id: number): Observable<Evaluation> {
    return this.http.get<Evaluation>(`${this.api}/${id}`);
  }

  create(data: any): Observable<any> {
    const formData = new FormData();

    formData.append('ProjectId', data.ProjectId.toString());
    formData.append('BoardId', data.BoardId.toString());

    if (data.EvaluationDate) {
      formData.append('EvaluationDate', data.EvaluationDate);
    }

    formData.append('Session', data.Session || 'Final');

    if (data.Comments) {
      formData.append('Comments', data.Comments);
    }

    if (data.Criteria && data.Criteria.length > 0) {
      formData.append('Criteria', JSON.stringify(data.Criteria));
    }

    return this.http.post(this.api, formData);
  }

  update(id: number, data: any): Observable<any> {
    return this.http.put(`${this.api}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  approve(id: number): Observable<any> {
    return this.http.post(`${this.api}/${id}/approve`, {});
  }
}
