import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

import { ProjectMember, ProjectMemberService } from '../../services/project-member.service';

@Component({
  selector: 'app-project-members',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidebar
  ],
  templateUrl: './project-members.html',
  styleUrl: './project-members.css'
})
export class ProjectMembers implements OnInit {

  members: ProjectMember[] = [];

  constructor(
    private router: Router,
    private memberService: ProjectMemberService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.cdr.detectChanges();
    this.memberService
      .getAll()
      .subscribe({
        next: (res) => {

          this.members = res;
          this.cdr.detectChanges();
        },
        error: (err) => {

          console.error(err);

        }
      });

  }

  addMember(): void {
    this.cdr.detectChanges();
    this.router.navigate([
      '/project-members/add'
    ]);

  }

  editMember(id: number): void {
    this.cdr.detectChanges();
    this.router.navigate([
      '/project-members/edit',
      id
    ]);

  }

  deleteMember(id: number): void {
    this.cdr.detectChanges();
    if (!confirm('Xóa thành viên?')) {
      return;
    }

    this.memberService
      .delete(id)
      .subscribe({
        next: () => {

          this.members =
            this.members.filter(
              x => x.Id !== id
            );

          alert('Xóa thành công');

        },
        error: (err) => {

          console.error(err);

          alert('Xóa thất bại');

        }
      });

  }

}