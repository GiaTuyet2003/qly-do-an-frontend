import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  User,
  UserService
} from '../../../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserForm implements OnInit {

  isEdit = false;
  loading = false;

  user:any = {

    Username: '',
    FullName: '',
    Email: '',
    Password: '',
    Role: 'Lecturer'

  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEdit = true;

      this.userService
        .getById(Number(id))
        .subscribe(res => {

          this.user = res;
          this.cdr.detectChanges();
        });

    }

  }
 loadUserForEdit(id: number): void {
    this.loading = true;
    this.userService.getById(id).subscribe({
      next: (res: any) => {
        console.log('User data loaded for edit:', res);

        this.user.Id = res.Id ?? res.id;
        this.user.Username = res.Username ?? res.username;
        this.user.FullName = res.FullName ?? res.fullName;
        this.user.Email = res.Email ?? res.email;
        this.user.Role = res.Role ?? res.role;

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error(err);
        alert('Không tìm thấy người dùng');
        this.router.navigate(['/users']);
        this.cdr.detectChanges();
      }
    });
  }

  save(): void {
    if (!this.user.Username || !this.user.FullName || !this.user.Email) {
      alert('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    if (!this.isEdit && !this.user.Password) {
      alert('Vui lòng nhập mật khẩu!');
      return;
    }

    this.loading = true;

    const payload = { ...this.user };

    if (!this.isEdit) {
      payload.PasswordHash = payload.Password;
      delete payload.Password;
    }

    const operation = this.isEdit
      ? this.userService.update(this.user.id!, payload)
      : this.userService.create(payload);

    operation.subscribe({
      next: () => {
        alert(this.isEdit ? 'Cập nhật thành công!' : 'Thêm người dùng thành công!');
        this.router.navigate(['/users']);
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.message || 'Thao tác thất bại');
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }



  goBack(): void {

    this.router.navigate([
      '/users'
    ]);

  }

}
