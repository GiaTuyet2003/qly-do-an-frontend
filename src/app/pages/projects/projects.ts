import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  Project,
  ProjectService
} from '../../services/project.service';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidebar
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {

  projects: Project[] = [];

  constructor(
    private router: Router,
    private projectService: ProjectService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {

    this.projectService
      .getAll()
      .subscribe({
        next: (res: Project[]) => {

          console.log('Projects API:', res);

          this.projects = res;
          this.cdr.detectChanges();

        },
        error: (err) => {

          console.error(
            'Lỗi tải đồ án',
            err
          );

        }
      });

  }

  addProject(): void {

    this.router.navigate([
      '/projects/add'
    ]);
    this.cdr.detectChanges();
  }

  editProject(id: number): void {

    this.router.navigate([
      '/projects/edit',
      id
    ]);
    this.cdr.detectChanges();

  }

  deleteProject(id: number): void {

    if (!confirm(
      'Bạn có chắc muốn xóa đồ án này?'
    )) {
      return;
    }

    this.projectService
      .delete(id)
      .subscribe({
        next: () => {

          this.projects =
            this.projects.filter(
              x => x.Id !== id
            );
          this.cdr.detectChanges();
          alert(
            'Xóa thành công'
          );

        },
        error: (err) => {

          console.error(err);
          this.cdr.detectChanges();
          alert(
            'Xóa thất bại'
          );

        }
      });

  }

}
