import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { EvaluationBoard, EvaluationBoardService } from '../../../services/evaluation-board.service';

@Component({
  selector: 'app-board-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './board-form.html',
  styleUrl: './board-form.css'
})
export class BoardForm implements OnInit {

  isEdit = false;
  board: EvaluationBoard = {
    Name: '',
    Description: '',
    Type: 'Final',
    Status: 'Active'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private boardService: EvaluationBoardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.boardService.getById(Number(id)).subscribe({
        next: (res) => {
          this.board = res;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          alert('Không tải được dữ liệu hội đồng');
        }
      });
    }
  }

  save(): void {
    if (!this.board.Name?.trim()) {
      alert('Vui lòng nhập tên hội đồng');
      return;
    }

    if (this.isEdit) {
      this.boardService.update(this.board.Id!, this.board).subscribe({
        next: () => {
          alert('Cập nhật thành công');
          this.router.navigate(['/boards']);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          alert('Cập nhật thất bại');
        }
      });
    } else {
      this.boardService.create(this.board).subscribe({
        next: () => {
          alert('Thêm hội đồng thành công');
          this.router.navigate(['/boards']);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          alert('Thêm thất bại');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/boards']);
    this.cdr.detectChanges();
  }
}
