import {
  Injectable,
  Inject,
  NgZone,
  PLATFORM_ID,
  signal,
  WritableSignal,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';
import { debounceTime, fromEvent } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Layout {
  public readonly mode: WritableSignal<string> = signal<'desktop' | 'mobile'>('desktop');
  public readonly overlay: WritableSignal<boolean> = signal<boolean>(false);
  public overlay_message: string = "Loading...";

  public constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object, private title: Title) {
    // SSR guard
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      fromEvent(window, 'resize')
        .pipe(debounceTime(100))
        .subscribe(() => this.onResize());
    });

    // run once at start
    this.onResize();
  }

  private onResize() {
    const width = window.innerWidth;

    if (width < 900 && this.mode() === 'desktop') {
      this.phoneMode();
    } else if (width >= 900 && this.mode() === 'mobile') {
      this.desktopMode();
    }
  }

  public toggleOverlay(toggle: boolean, message?: string) {
    this.overlay.set(toggle);
    if (message) this.overlay_message = message;
  }

  public phoneMode() {
    this.mode.set('mobile');
  }

  public desktopMode() {
    this.mode.set('desktop');
  }

  public setTitle(title: string) {
    this.title.setTitle(title);
  }
}
