import {ChangeDetectorRef, Component,  OnInit} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

import {EvaluationBoard,  EvaluationBoardService} from '../../services/evaluation-board.service';

@Component({
  selector: 'app-boards',
  standalone: true,
  imports: [CommonModule, Navbar, Sidebar],
  templateUrl: './boards.html',
  styleUrl: './boards.css'
})
export class Boards implements OnInit {

  boards: EvaluationBoard[] = [];

  constructor(
    private boardService: EvaluationBoardService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBoards();
  }

  loadBoards(): void {
    this.boardService.getAll().subscribe({
      next: (res) => {
        this.boards = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Không tải được danh sách hội đồng');
      }
    });
  }

  addBoard(): void {
    this.router.navigate(['/boards/add']);
    this.cdr.detectChanges();
  }

  editBoard(id: number): void {
    this.router.navigate(['/boards/edit', id]);
    this.cdr.detectChanges();
  }

  deleteBoard(id: number): void {
    if (!confirm('Xóa hội đồng này?')) return;
    this.boardService.delete(id).subscribe({
      next: () => {
        this.boards = this.boards.filter(b => b.Id !== id);
        alert('Xóa thành công');
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('Xóa thất bại');
      }
    });
  }
}
