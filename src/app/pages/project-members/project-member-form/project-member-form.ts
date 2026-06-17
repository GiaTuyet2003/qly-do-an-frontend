import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  ProjectMember,
  ProjectMemberService
} from '../../../services/project-member.service';

@Component({
  selector: 'app-project-member-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './project-member-form.html',
  styleUrl: './project-member-form.css'
})
export class ProjectMemberForm implements OnInit {

  isEdit = false;

  member: ProjectMember = {
    ProjectId: 0,
    MaSinhVien: '',
    HoVaTen: '',
    Role: 'Member'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private memberService: ProjectMemberService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEdit = true;

      this.memberService
        .getById(Number(id))
        .subscribe({
          next: (res) => {

            this.member = res;

          },
          error: (err) => {

            console.error(err);

          }
        });

    }

  }

  save(): void {

    const payload: ProjectMember = {

      ProjectId:
        Number(this.member.ProjectId),

      MaSinhVien:
        this.member.MaSinhVien,

      HoVaTen:
        this.member.HoVaTen,

      Role:
        this.member.Role

    };

    console.log(
      'DATA GUI LEN API:',
      payload
    );

    if (this.isEdit) {

      this.memberService
        .update(
          this.member.Id!,
          payload
        )
        .subscribe({
          next: () => {

            alert(
              'Cập nhật thành công'
            );

            this.router.navigate([
              '/projectmembers'
            ]);

          },
          error: (err) => {

            console.log(
              'ERROR:',
              err.error
            );

            alert(
              JSON.stringify(
                err.error
              )
            );

          }
        });

    }
    else {

      this.memberService
        .create(payload)
        .subscribe({
          next: () => {

            alert(
              'Thêm thành công'
            );

            this.router.navigate([
              '/projectmembers'
            ]);

          },
          error: (err) => {

            console.log(
              'ERROR:',
              err.error
            );

            alert(
              JSON.stringify(
                err.error
              )
            );

          }
        });

    }

  }

  goBack(): void {

    this.router.navigate([
      '/projectmembers'
    ]);

  }

}