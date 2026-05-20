import { Component, ViewChild, ElementRef, AfterViewInit, Renderer2 } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-racing',
  standalone: true,
  imports: [RouterLink, RouterModule],
  templateUrl: './gaming.html',
  styleUrls: ['./gaming.css']
})
export class Gaming implements AfterViewInit {
 @ViewChild('bgVideo') videoRef!: ElementRef<HTMLVideoElement>;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit() {
    const video = this.videoRef.nativeElement;

    this.renderer.setProperty(video, 'muted', true);
    this.renderer.setAttribute(video, 'muted', 'muted');
    video.muted = true;
    video.volume = 0;

    video.onloadedmetadata = () => {
      video.currentTime = 10;
    };

    video.oncanplay = () => {
      video.muted = true;
      video.volume = 0;
      if (video.currentTime < 10) {
        video.currentTime = 10;
      }
    };

    const playVideo = () => {
      video.muted = true;
      video.play().catch(() => {
        window.addEventListener('click', () => {
          video.muted = true;
          video.play();
        }, { once: true });
      });
    };

    playVideo();
  }
}
