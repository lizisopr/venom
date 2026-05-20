import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = false;
  errorMessage = '';

  onLogin(formValues: any) {
    this.loading = true;
    this.errorMessage = '';

    const loginData = {
      email: formValues.email,
      password: formValues.password
    };

    this.authService.signIn(loginData).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.access_token);

        this.authService.getProfile(res.access_token).subscribe({
          next: (userProfile: any) => {
            localStorage.setItem('user', JSON.stringify(userProfile));
            this.loading = false;
            alert('Login Successful');
            this.router.navigate(['/']);
          },
          error: (profileErr: any) => {
            console.error('Failed to fetch profile:', profileErr);
            this.loading = false;
            alert('Login successful, but failed to load user profile.');
            this.router.navigate(['/']);
          }
        });
      },
      error: (err: any) => {
        console.error(err);
        this.loading = false;
        this.errorMessage = 'Invalid email or password';
      }
    });
  }
}
