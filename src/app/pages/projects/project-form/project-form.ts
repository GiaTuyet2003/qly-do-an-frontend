import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  Project,
  ProjectService
} from '../../../services/project.service';

import {
  Faculty,
  FacultyService
} from '../../../services/faculty.service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css'
})
export class ProjectForm implements OnInit {

  isEdit = false;

  faculties: Faculty[] = [];

  project: Project = {
    Name: '',
    Description: '',
    StartDate: '',
    EndDate: '',
    Status: 'Pending',
    FacultyId: undefined
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService,
    private facultyService: FacultyService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadFaculties();

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEdit = true;

      this.projectService
        .getById(Number(id))
        .subscribe({
          next: (res) => {

            this.project = res;
            this.cdr.detectChanges();
          },
          error: (err) => {

            console.error(err);

          }
        });

    }

  }

  loadFaculties(): void {

    this.facultyService
      .getAll()
      .subscribe({
        next: (res) => {

          this.faculties = res;
          this.cdr.detectChanges();

        },
        error: (err) => {

          console.error(err);

        }
      });

  }

  save(): void {

    if (this.isEdit) {

      this.projectService
        .update(
          this.project.Id!,
          this.project
        )
        .subscribe({
          next: () => {

            alert(
              'Cập nhật thành công'
            );

            this.router.navigate([
              '/projects'
            ]);
            this.cdr.detectChanges();
          },
          error: (err) => {

            console.error(err);
            this.cdr.detectChanges();
            alert(
              'Cập nhật thất bại'
            );
            this.cdr.detectChanges();
          }
        });

    } else {

      this.projectService
        .create(this.project)
        .subscribe({
          next: () => {

            alert(
              'Thêm đồ án thành công'
            );

            this.router.navigate([
              '/projects'
            ]);

          },
          error: (err) => {

            console.error(err);
            this.cdr.detectChanges();
            alert(
              'Thêm đồ án thất bại'
            );

          }
        });

    }

  }

  goBack(): void {

    this.router.navigate([
      '/projects'
    ]);
    this.cdr.detectChanges();
  }

}
