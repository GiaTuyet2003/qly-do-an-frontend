import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

import {
  Report,
  ReportService
} from '../../services/report.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidebar
  ],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {

  reports: Report[] = [];

  constructor(
    private reportService: ReportService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.reportService.getAll()
  .subscribe((res: Report[]) => {
    this.reports = res;
    this.cdr.detectChanges();
  });
  }

  addReport(): void {

    this.router.navigate([
      '/reports/add'
    ]);
    this.cdr.detectChanges();
  }

  deleteReport(id: number): void {

    if (!confirm('Xóa báo cáo?')) {
      return;
    }

    this.reportService
      .delete(id)
      .subscribe(() => {

        this.reports =
          this.reports.filter(
            x => x.Id !== id
          );
        this.cdr.detectChanges();

      });

  }

}
