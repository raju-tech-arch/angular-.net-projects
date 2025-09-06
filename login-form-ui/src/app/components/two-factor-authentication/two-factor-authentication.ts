// import { Component, Input, Output, EventEmitter } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { AuthService } from '../../services/auth.service';
// import { CommonModule } from '@angular/common'; // ✅ import CommonModule

// @Component({
//   selector: 'app-two-fa',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule], // ✅ add CommonModule here
//   templateUrl: './two-factor-authentication.html',
//   styleUrls: ['./two-factor-authentication.scss']
// })
// export class TwoFaComponent {
//   @Input() visible = false;
//   @Input() sessionId: string = '';
//   @Output() verified = new EventEmitter<void>();
//   @Output() closed = new EventEmitter<void>();

//   form: FormGroup;

//   constructor(private fb: FormBuilder, private authService: AuthService) {
// this.form = this.fb.group({
//   identifier: ['', Validators.required], // 👈 add this
//   code: ['', Validators.required]
// });

//   }

//   onSubmit() {
//     if (this.form.invalid) return;

//     this.authService.verify2FA({
//       sessionId: this.sessionId,
//       code: this.form.value.code
//     }).subscribe({
//       next: () => {
//         this.verified.emit();
//       },
//       error: (err) => alert(err.error.message)
//     });
//   }

//   close() {
//     this.closed.emit();
//   }
// }
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-two-fa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './two-factor-authentication.html',
  styleUrls: ['./two-factor-authentication.scss']
})
export class TwoFaComponent {
  @Input() visible = false;
  @Input() sessionId: string = '';
  @Output() verified = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.form = this.fb.group({
      code: ['', Validators.required]   // ✅ only code, no identifier
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.authService.verify2FA({
      sessionId: this.sessionId,
      code: this.form.value.code
    }).subscribe({
      next: () => {
        this.verified.emit();   // ✅ tell parent it's verified
      },
      error: (err) => alert(err.error.message)
    });
  }

  close() {
    this.closed.emit();
  }
}

