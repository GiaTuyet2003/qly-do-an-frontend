import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {

    this.authService.login({
      username: this.username,
      password: this.password
    })
    .subscribe({

      next: (res: any) => {

        localStorage.setItem(
          'token',
          res.token
        );

        this.router.navigate([
          '/dashboard'
        ]);

      },

      error: () => {

        alert(
          'Sai tài khoản hoặc mật khẩu'
        );

      }

    });

  }

}