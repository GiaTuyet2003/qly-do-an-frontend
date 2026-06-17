import {ChangeDetectorRef, Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {ReportService} from '../../../services/report.service';

@Component({
  selector: 'app-report-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './report-form.html',
  styleUrl: './report-form.css'
})
export class ReportForm {

  reportType = '';

  description = '';

  selectedFile?: File;

  constructor(
    private reportService: ReportService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  onFileChange(event: any): void {

    this.selectedFile =
      event.target.files[0];
    this.cdr.detectChanges();

  }

  save(): void {

    const formData = new FormData();

    formData.append(
      'reportType',
      this.reportType
    );

    formData.append(
      'description',
      this.description
    );

    if (this.selectedFile) {

      formData.append(
        'file',
        this.selectedFile
      );

    }

    this.reportService
      .generate(formData)
      .subscribe(() => {

        alert('Tạo báo cáo thành công');

        this.router.navigate([
          '/reports'
        ]);
        this.cdr.detectChanges();

      });

  }

}
