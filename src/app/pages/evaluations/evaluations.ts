import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { Evaluation } from '../../models/evaluation';
import { ProjectService } from '../../services/project.service';
import { EvaluationService } from '../../services/evaluation.service';

@Component({
  selector: 'app-evaluations',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidebar
  ],
  templateUrl: './evaluations.html',
  styleUrl: './evaluations.css'
})
export class Evaluations implements OnInit {

  evaluations: Evaluation[] = [];
  projectsMap: { [key: number]: string } = {};

  constructor(
    private evaluationService: EvaluationService,
    private projectService: ProjectService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEvaluations();
    this.loadProjects();
  }

  loadEvaluations(): void {
    this.evaluationService.getAll().subscribe({
      next: (res) => {
        this.evaluations = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Không tải được danh sách đánh giá');
      }
    });
  }

  loadProjects(): void {
    this.projectService.getAll().subscribe(res => {
      res.forEach(p => {
        this.projectsMap[p.Id!] = p.Name;
      });
      this.cdr.detectChanges();
    });
  }

  addEvaluation(): void {
    this.router.navigate(['/evaluations/add']);
    this.cdr.detectChanges();
  }

  editEvaluation(id: number): void {
    this.router.navigate(['/evaluations/edit', id]);
    this.cdr.detectChanges();
  }

  deleteEvaluation(id: number): void {
    if (!confirm('Xóa đánh giá này?')) return;
    this.evaluationService.delete(id).subscribe({
      next: () => {
        this.evaluations = this.evaluations.filter(e => e.Id !== id);
        alert('Xóa thành công');
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Xóa thất bại');
      }
    });
  }

  approveEvaluation(id: number): void {
    if (!confirm('Duyệt đánh giá này?')) return;
    this.evaluationService.approve(id).subscribe({
      next: () => {
        alert('Đã duyệt');
        this.loadEvaluations();
        this.cdr.detectChanges();
      },
      error: (err) => alert('Lỗi khi duyệt')
    });
  }

  // rejectEvaluation(id: number): void {
  //   if (!confirm('Từ chối đánh giá này?')) return;
  //   this.evaluationService.reject(id).subscribe({
  //     next: () => {
  //       alert('Đã từ chối');
  //       this.loadEvaluations();
  //     },
  //     error: (err) => alert('Lỗi khi từ chối')
  //   });
  }
// }
