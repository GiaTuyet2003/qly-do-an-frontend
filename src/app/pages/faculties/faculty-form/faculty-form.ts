import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  Faculty,
  FacultyService
} from '../../../services/faculty.service';

@Component({
  selector: 'app-faculty-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './faculty-form.html',
  styleUrl: './faculty-form.css'
})
export class FacultyForm implements OnInit {

  isEdit = false;

  faculty: Faculty = {
    Name: '',
    Description: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private facultyService: FacultyService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEdit = true;

      this.facultyService
        .getById(Number(id))
        .subscribe({
          next: (res) => {
            this.faculty = res;
          },
          error: (err) => {
            console.error(err);
            alert('Không tải được dữ liệu khoa');
          }
        });

    }

  }

  save(): void {

    if (!this.faculty.Name?.trim()) {
      alert('Vui lòng nhập tên khoa');
      return;
    }

    if (this.isEdit) {

      this.facultyService
        .update(
          this.faculty.Id!,
          this.faculty
        )
        .subscribe({
          next: () => {
            this.cdr.detectChanges();

            alert('Cập nhật khoa thành công');

            this.router.navigate([
              '/faculties'
            ]);

          },
          error: (err) => {

            console.error(err);

            alert('Cập nhật thất bại');

          }
        });

    } else {

      this.facultyService
        .create(this.faculty)
        .subscribe({
          next: () => {

            alert('Thêm khoa thành công');

            this.router.navigate([
              '/faculties'
            ]);

          },
          error: (err) => {

            console.error(err);

            alert('Thêm khoa thất bại');

          }
        });

    }

  }

  goBack(): void {

    this.router.navigate([
      '/faculties'
    ]);
    this.cdr.detectChanges();

  }

}
