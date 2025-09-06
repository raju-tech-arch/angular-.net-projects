import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { routes } from '../../app.routes';
import { Router } from '@angular/router';


@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: 'sign-up.html',
  styleUrls: ['./sign-up.scss']
})
export class SignupComponent {
  signupForm: FormGroup;
  isAdmin: boolean = false;
  message: string = '';
  currentStep: number = 0;   // 👈 Added to track form step
 // router: any;

  constructor(private fb: FormBuilder, private authService: AuthService,private router: Router
) {
    this.signupForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      phone: [''],
      username: [''],
      email: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  goToLogin(){
    this.router.navigate(['/'])
  }

  toggleAdmin(event: any) {
    this.isAdmin = event.target.checked;
    if (this.isAdmin) {
      this.signupForm.get('email')?.setValidators([Validators.required, Validators.email]);
      this.signupForm.get('username')?.clearValidators();
    } else {
      this.signupForm.get('username')?.setValidators([Validators.required]);
      this.signupForm.get('email')?.clearValidators();
    }
    this.signupForm.get('email')?.updateValueAndValidity();
    this.signupForm.get('username')?.updateValueAndValidity();
  }

  // 👇 Step navigation methods
  goToNextStep() {
    if (this.currentStep < 1) this.currentStep++;
  }

  goToPreviousStep() {
    if (this.currentStep > 0) this.currentStep--;
  }

  onSubmit() {
    if (this.signupForm.invalid) {
      this.message = 'Please fill all required fields correctly.';
      return;
    }

    this.authService.register(this.signupForm.value).subscribe({
      next: (res) => this.message = 'Registration successful!',
      error: (err) => this.message = 'Error: ' + err.error
    });
  }
}
