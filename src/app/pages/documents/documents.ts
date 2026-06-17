import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

import {
Document,
DocumentService
} from '../../services/document.service';

@Component({
selector: 'app-documents',
standalone: true,
imports: [
CommonModule,
FormsModule,
Navbar,
Sidebar
],
templateUrl: './documents.html',
styleUrl: './documents.css'
})
export class Documents implements OnInit {

documents: Document[] = [];

selectedFile?: File;

projectId: number = 1;

showUploadModal = false;

constructor(
private documentService: DocumentService,
private cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
this.loadDocuments();
}

loadDocuments(): void {

this.documentService.getAll().subscribe({

  next: (res) => {

    console.log('Documents API:', res);

    this.documents = res;

    this.cdr.detectChanges();
  },

  error: (err) => {

    console.error(
      'Lỗi tải tài liệu:',
      err
    );
  }
});


}

openUploadModal(): void {


this.selectedFile = undefined;

this.projectId = 1;

this.showUploadModal = true;

}

closeUploadModal(): void {

this.showUploadModal = false;

this.selectedFile = undefined;


}

onFileSelected(event: any): void {


if (
  event.target.files &&
  event.target.files.length > 0
) {

  this.selectedFile =
    event.target.files[0];
}


}

upload(): void {


if (!this.selectedFile) {

  alert('Vui lòng chọn file');

  return;
}

if (
  !this.projectId ||
  this.projectId <= 0
) {

  alert('Project ID không hợp lệ');

  return;
}

this.documentService
  .upload(
    this.selectedFile,
    this.projectId
  )
  .subscribe({

    next: () => {

      alert(
        'Upload thành công'
      );

      this.closeUploadModal();

      this.loadDocuments();
    },

    error: (err) => {

      console.error(err);

      alert(
        err.error?.message ||
        'Upload thất bại'
      );
    }
  });

}

downloadDocument(
doc: Document
): void {


if (doc.PublicId) {

  const url =
    `https://drive.google.com/uc?export=download&id=${doc.PublicId}`;

  window.open(
    url,
    '_blank'
  );

  return;
}

if (doc.FilePath) {

  window.open(
    doc.FilePath,
    '_blank'
  );

  return;
}

alert(
  'Không tìm thấy file'
);


}

deleteDocument(
id: number
): void {


if (
  !confirm(
    'Bạn có chắc muốn xóa tài liệu này?'
  )
) {
  return;
}

this.documentService
  .delete(id)
  .subscribe({

    next: () => {

      this.documents =
        this.documents.filter(
          x => x.Id !== id
        );

      alert(
        'Xóa thành công'
      );
    },

    error: (err) => {

      console.error(err);

      alert(
        'Xóa thất bại'
      );
    }
  });


}
}
