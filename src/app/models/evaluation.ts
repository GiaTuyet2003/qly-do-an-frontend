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

export interface EvaluationCriterion {
  Id?: number;
  EvaluationId?: number;
  CriterionName: string;
  Score: number;
  Weight: number;
}

export interface EvaluationCreateRequest {
  ProjectId: number;
  BoardId: number;
  EvaluationDate?: string;
  Session?: string;
  Comments?: string;
  Criteria?: EvaluationCriterion[];
}
