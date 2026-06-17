import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  FacultyService,
  Faculty
} from '../../services/faculty.service';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

@Component({
  selector: 'app-faculties',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidebar
  ],
  templateUrl: './faculties.html',
  styleUrl: './faculties.css'
})
export class Faculties implements OnInit {

  faculties: Faculty[] = [];

  constructor(
    private router: Router,
    private facultyService: FacultyService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFaculties();
  }

  loadFaculties(): void {
    this.facultyService.getAll().subscribe({
      next: (data) => {
        this.faculties = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Lỗi tải danh sách khoa:', err);
        this.cdr.detectChanges();
      }
    });
  }

  addFaculty(): void {
    this.router.navigate(['/faculties/add']);
    this.cdr.detectChanges();
  }

  editFaculty(id: number): void {
    this.router.navigate(['/faculties/edit', id]);
    this.cdr.detectChanges();
  }

  deleteFaculty(id: number): void {

    if (!confirm('Bạn có chắc muốn xóa khoa này?')) {
      return;
    }

    this.facultyService.delete(id).subscribe({
      next: () => {

        this.faculties =
          this.faculties.filter(
            faculty => faculty.Id !== id
          );
        this.cdr.detectChanges();

      },
      error: (err) => {
        console.error('Xóa thất bại:', err);
        alert('Không thể xóa khoa');
      }
    });
  }
}
