import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../service/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
private authService = inject(AuthService);

  isEcosystemOpen = false;

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  toggleEcosystem(event: Event) {
    if (window.innerWidth <= 768) {
      event.preventDefault();
      this.isEcosystemOpen = !this.isEcosystemOpen;
    }
  }

  closeAll() {
    this.isEcosystemOpen = false;
  }
}
