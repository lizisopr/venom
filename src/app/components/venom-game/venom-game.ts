import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-venom-game',
  imports: [CommonModule],
  templateUrl: './venom-game.html',
  styleUrl: './venom-game.css',
})
export class VenomGame {
 isMobileView: boolean = false;

  toggleDeviceView(): void {
    this.isMobileView = !this.isMobileView;
  }
}
