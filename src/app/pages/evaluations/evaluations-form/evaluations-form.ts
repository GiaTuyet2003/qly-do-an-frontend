import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { Evaluation, EvaluationCriterion } from '../../../models/evaluation';
import { EvaluationService } from '../../../services/evaluation.service';
import { Project, ProjectService } from '../../../services/project.service';
import { EvaluationBoard, EvaluationBoardService } from '../../../services/evaluation-board.service';

@Component({
  selector: 'app-evaluations-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './evaluations-form.html',
  styleUrl: './evaluations-form.css'
})
export class EvaluationsForm implements OnInit {

  isEdit = false;
  isLocked = false;
  evaluationId?: number;
  evaluation: Evaluation = {
    ProjectId: 0,
    BoardId: 0,
    Session: 'Final',
    Status: 'Pending',
    Comments: ''
  };

  projects: Project[] = [];
  boards: EvaluationBoard[] = [];
  criteria: EvaluationCriterion[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private evaluationService: EvaluationService,
    private projectService: ProjectService,
    private boardService: EvaluationBoardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProjects();
    this.loadBoards();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.evaluationId = Number(id);
      this.loadEvaluationForEdit(this.evaluationId);
    }
  }

  loadProjects(): void {
    this.projectService.getAll().subscribe(res => {
      this.projects = res;
      this.cdr.detectChanges();
    });
  }

  loadBoards(): void {
    this.boardService.getAll().subscribe(res => {
      this.boards = res;
      this.cdr.detectChanges();
    });
  }

  loadEvaluationForEdit(id: number): void {
    this.evaluationService.getById(id).subscribe({
      next: (res: Evaluation) => {
        this.evaluation = {
          ...res,
          ProjectId: res.ProjectId || 0,
          BoardId: res.BoardId || 0,
          Session: res.Session || 'Final',
          Status: res.Status || 'Pending',
          Comments: res.Comments || ''
        };

        if (res.CriteriaScores && res.CriteriaScores.length > 0) {
          this.criteria = [...res.CriteriaScores];
        } else {
          this.criteria = [];
        }
        this.isLocked = res.Status === 'Approved';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Không tìm thấy đánh giá hoặc lỗi khi tải dữ liệu');
        this.router.navigate(['/evaluations']);
      }
    });
  }

  addCriterion(): void {
    this.criteria.push({
      CriterionName: '',
      Score: 0,
      Weight: 10
    });
    this.cdr.detectChanges();
    if (this.isLocked) return;
  }

  removeCriterion(index: number): void {
    this.criteria.splice(index, 1);
    this.cdr.detectChanges();
    if (this.isLocked) return;
  }

  save(): void {
    if (!this.evaluation.ProjectId || !this.evaluation.BoardId) {
      alert('Vui lòng chọn Đề tài và Hội đồng');
      return;
    }

    const payload = {
      ...this.evaluation,
      Criteria: this.criteria
    };

    if (this.isEdit && this.evaluationId) {
      // UPDATE
      this.evaluationService.update(this.evaluationId, payload).subscribe({
        next: () => {
          alert('Cập nhật đánh giá thành công');
          this.router.navigate(['/evaluations']);
        },
        error: (err) => {
          console.error(err);
          alert('Cập nhật thất bại: ' + (err.error?.message || 'Lỗi không xác định'));
        }
      });
    } else {
      // CREATE
      this.evaluationService.create(payload).subscribe({
        next: () => {
          alert('Tạo đánh giá thành công');
          this.router.navigate(['/evaluations']);
        },
        error: (err) => {
          console.error(err);
          alert('Tạo thất bại: ' + (err.error?.message || 'Lỗi không xác định'));
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/evaluations']);
    this.cdr.detectChanges();
  }
}
