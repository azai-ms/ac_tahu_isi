import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const AuthGuard: CanActivateFn = () => {
  // SSR guard
  const platformId = inject(PLATFORM_ID);
  if (!isPlatformBrowser(platformId)) {
    return Promise.resolve(true);
  }

  return new Promise<boolean>((resolve) => {
    const RouterService = inject(Router);
    const AuthService = inject(Auth);

    AuthService.verifyIsAdmin()
      .then(() => resolve(true))
      .catch(() => {
        AuthService.logout();
        RouterService.navigate(['/login']);
        resolve(false);
      });
  });
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  public constructor(private http: HttpClient) { }

  static async sha256(message: string): Promise<string> {
    const data = new TextEncoder().encode(message);

    const hashBuffer = await crypto.subtle.digest('SHA-256', data);

    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  public verifyIsAdmin() {
    return new Promise<void>((resolve, reject) => {
      const Request = this.http.get("/api/v1/auth/is-admin", { withCredentials: true });
      Request.subscribe({
        next: (res: unknown) => {
          resolve();
        },
        error: (err: unknown) => {
          reject(err);
        }
      });
    });
  }

  public logout() {
    return new Promise<void>((resolve) => {
      const Request = this.http.post("/api/v1/auth/logout", {}, { withCredentials: true });
      Request.subscribe({
        complete: () => {
          resolve();
        }
      });
    });
  }

  public login(email: string, password: string) {
    return new Promise<void>(async (resolve, reject) => {
      const HashedPassword = await Auth.sha256(password);
      const Request = this.http.post("/api/v1/auth/login", {
        email,
        password: HashedPassword
      }, {
        withCredentials: true
      });

      Request.subscribe({
        next: (res: unknown) => {
          this.verifyIsAdmin()
            .then(resolve)
            .catch(e => { this.logout(); reject(e); })
        },
        error: (err: unknown) => {
          reject(err);
        }
      });
    })
  }
}