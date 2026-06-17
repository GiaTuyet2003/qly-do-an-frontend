export interface Document {
  Id?: number;
  FileName: string;
  FilePath: string;
  PublicId?: string;
  FileSize: number;
  FileType: string;
  ProjectId: number;
  UploadedAt: Date;
}
