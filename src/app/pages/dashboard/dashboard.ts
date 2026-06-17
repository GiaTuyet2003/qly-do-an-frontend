import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

import { UserService } from '../../services/user.service';
import { ProjectService } from '../../services/project.service';
import { FacultyService } from '../../services/faculty.service';
import { EvaluationBoardService } from '../../services/evaluation-board.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    Navbar,
    Sidebar
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  userCount = 0;
  projectCount = 0;
  facultyCount = 0;
  boardCount = 0;

  constructor(
    private userService: UserService,
    private projectService: ProjectService,
    private facultyService: FacultyService,
    private boardService: EvaluationBoardService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cdr.detectChanges();
    this.userService.getAll()
      .subscribe(x => this.userCount = x.length);

    this.projectService.getAll()
      .subscribe(x => this.projectCount = x.length);

    this.facultyService.getAll()
      .subscribe(x => this.facultyCount = x.length);

    this.boardService.getAll()
      .subscribe({
        next: (x) => {
          this.boardCount = x.length;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }

}

