import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Navbar } from '../../shared/navbar/navbar';
import { Sidebar } from '../../shared/sidebar/sidebar';

import {
  User,
  UserService
} from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Sidebar
  ],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {

  users: User[] = [];

  constructor(
    private userService: UserService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll()
      .subscribe(res => {
        this.users = res;
        this.cdr.detectChanges();
      });
  }

  addUser() {
    this.router.navigate(['/users/add']);
    this.cdr.detectChanges();
  }

  editUser(id: number) {
    this.router.navigate(['/users/edit', id]);
    this.cdr.detectChanges();
  }

  deleteUser(id: number) {

    if (!confirm('Bạn có chắc muốn xóa?')) {
      return;
    }

    this.userService.delete(id)
      .subscribe(() => {

        this.users =
          this.users.filter(
            x => x.Id !== id
          );
        this.cdr.detectChanges();
      });

  }

}
