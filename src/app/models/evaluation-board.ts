export interface EvaluationBoard {
  Id?: number;
  Name: string;
  Description?: string;
  Type: 'Defense' | 'Midterm' | 'Final' | 'Review' | 'Other';
  Status: 'Active' | 'Completed' | 'Cancelled';
  FormedDate?: string;
  ExpiredDate?: string;
  CreatedAt?: string;
}
