import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth';
import { inject } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {
  private authService = inject(AuthService);

  profileForm!: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  userData = {
    firstName: '',
    lastName: '',
    age: null as number | null,
    role: 'Community Member',
    email: '',
    phone: '',
    address: '',
    zipcode: '',
    avatar: '',
    gender: ''
  };

  private baseUrl = 'https://api.everrest.educata.dev/auth';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadLocalProfile();
  }

  initForm(): void {
    this.profileForm = this.fb.group({
      firstName: [this.userData.firstName, [Validators.required]],
      lastName: [this.userData.lastName, [Validators.required]],
      age: [this.userData.age, [Validators.required, Validators.min(1)]],
      address: [this.userData.address],
      phone: [this.userData.phone],
      zipcode: [this.userData.zipcode],
      avatar: [this.userData.avatar],
      gender: [this.userData.gender]
    });
  }

  getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  loadLocalProfile(): void {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        this.userData = { ...this.userData, ...parsedUser };
        this.profileForm.patchValue(parsedUser);
      } catch (e) {
        this.errorMessage = 'Failed to parse profile data.';
      }
    } else {
      this.errorMessage = 'No profile data found locally.';
    }
  }

onUpdateProfile(): void {
  const token = localStorage.getItem('token');
  
  if (!token) {
    alert('Session expired. Please log in again.');
    return;
  }

  this.authService.updateProfile(token, this.profileForm.value).subscribe({
    next: (res: any) => {
      localStorage.setItem('user', JSON.stringify(res));
      alert('Profile updated successfully!');
    },
    error: (err: any) => {
      console.error('Failed to update profile:', err);
      alert('Could not update profile on the server.');
    }
  });
}

  onLogOut(): void {
    this.http.post(`${this.baseUrl}/sign_out`, {}, { headers: this.getAuthHeaders() })
      .subscribe({
        next: () => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          this.router.navigate(['/login']);
        },
        error: () => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          this.router.navigate(['/login']);
        }
      });
  }
}