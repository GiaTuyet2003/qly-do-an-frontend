export interface Project {

  id: number;

  name: string;

  description: string;

  startDate: string | null;

  endDate: string | null;

  status: string;

  facultyId: number | null;

}