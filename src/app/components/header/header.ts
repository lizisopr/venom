import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  closeMenu(toggle: HTMLInputElement) {
    if (toggle.checked) {
      toggle.checked = false;
    }
  }

  isEcosystemOpen = false;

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
