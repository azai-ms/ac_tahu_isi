import { Component, OnInit } from '@angular/core';
import { Auth } from '../../services/auth/auth';
import { FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatRippleModule } from '@angular/material/core';
import { Layout } from '../../services/layout/layout';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, MatTooltipModule, MatRippleModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  public email = new FormControl('', [Validators.required, Validators.email]);
  public password = new FormControl('', [Validators.required]);
  public isError: boolean = false;

  public readonly requirement_login = {
    email: "Your account's email",
    password: "Your account's password"
  }

  public constructor(public auth: Auth, public layout: Layout, public router: Router) { }

  public async ngOnInit() {
    this.auth.verifyIsAdmin()
    .then(()=>this.router.navigate(['/']))
    .catch(()=>{});
  }

  public login() {
    this.layout.toggleOverlay(true, "Logging in...");

    this.auth.login(this.email.value!, this.password.value!)
      .then(() => {
        this.isError = false;
        this.layout.toggleOverlay(false);
        this.router.navigate(['/']);
      })
      .catch(err => {
        console.log(err);
        this.isError = true;
        this.layout.toggleOverlay(false);
      })
  }

  public errPasswordMsg() {
    return this.password.hasError('required') ? "Password cannot be blank!" : "";
  }

  public errEmailMsg() {
    return this.email.hasError('required') ? 'Wait, who are you?!' : "";
  }
}
