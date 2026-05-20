import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/auth';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);

  avatarOptions: string[] = [
    'https://i2c.seadn.io/base/0x7e72abdf47bd21bf0ed6ea8cb8dad60579f3fb50/cd30e813e2ffe7ae71b3afb34b2479/a7cd30e813e2ffe7ae71b3afb34b2479.png?w=350',
    'https://i2c.seadn.io/base/0x7e72abdf47bd21bf0ed6ea8cb8dad60579f3fb50/a80ad0f0a4dd719cca6dee9c1ca0bb/20a80ad0f0a4dd719cca6dee9c1ca0bb.png?w=350',
    'https://i2c.seadn.io/base/0x7e72abdf47bd21bf0ed6ea8cb8dad60579f3fb50/921f18ff0402860373d4e2aa904342/56921f18ff0402860373d4e2aa904342.png?w=350',
    'https://i2c.seadn.io/base/0x7e72abdf47bd21bf0ed6ea8cb8dad60579f3fb50/10866443d430d77016e2a6a6befe8d/e410866443d430d77016e2a6a6befe8d.png?w=350',
    'https://i2c.seadn.io/base/0x7e72abdf47bd21bf0ed6ea8cb8dad60579f3fb50/86692ab0d408d9310ffe1dc8e48023/9e86692ab0d408d9310ffe1dc8e48023.png?w=350'
  ];

  selectedAvatar: string = this.avatarOptions[0];

  selectAvatar(avatarUrl: string): void {
    this.selectedAvatar = avatarUrl;
  }

  onRegister(formValues: any) {
    const fullUserData = {
      ...formValues,
      avatar: this.selectedAvatar
    };

    this.authService.signUp(fullUserData).subscribe({
      next: (res) => {
        
        this.authService.verifyEmail({ email: fullUserData.email }).subscribe({
          next: () => {
            alert('Registration successful! Please check your email to verify your account.');
            this.router.navigate(['/login']);
          },
          error: (verifErr) => {
            console.error('Verification email error:', verifErr);
            alert('Registered successfully, but failed to send verification email.');
            this.router.navigate(['/login']);
          }
        });

      },
      error: (err) => {
        console.error('Registration Error:', err);
        alert('Failed to register. Please try again.');
      }
    });
  }
}
