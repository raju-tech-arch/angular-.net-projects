import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { TwoFaComponent } from '../two-factor-authentication/two-factor-authentication';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TwoFaComponent],
  templateUrl: './customer-login.html',
  styleUrls: ['./customer-login.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  twoFaForm: FormGroup;
  twoFaVisible = false;
  sessionId: string = '';
  message: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      identifier: ['', Validators.required],  // ✅ username or email
      password: ['', [Validators.required]]
    });

    this.twoFaForm = this.fb.group({
      code: ['', Validators.required]
    });
  }

  goToSignup() {
  this.router.navigate(['/sign-up']);
}

  onLogin() {
  if (this.loginForm.invalid) return;

  this.authService.login(this.loginForm.value).subscribe({
    next: (res) => {
      if (res.requires2FA) {
        // ✅ Admin login requires 2FA → open modal
        this.sessionId = res.sessionId;
        this.twoFaVisible = true;
      } else {
        // ✅ Customer login success → go to customer dashboard
        this.router.navigate(['/customer-dashboard']);
        this.loginForm.reset();
      }
    },
    error: (err) => alert(err.error.message)
  });
}

// ✅ called when TwoFaComponent emits "verified"
on2FAVerified() {
  this.twoFaVisible = false;
  this.message = 'Admin login successful!';
  this.router.navigate(['/admin-dashboard']);
  this.loginForm.reset();
}

  close2FA() {
    this.twoFaVisible = false;
  }
}
