import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../core/validators/password-match';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
   protected readonly emailField = new FormControl('', {
    validators: [
      Validators.required
    ],
    nonNullable: true
  })
  protected readonly passwordField = new FormControl('')
  protected readonly confirmPasswordField = new FormControl('')
  protected readonly form = new FormGroup({
    email: this.emailField,
    password: this.passwordField,
    confirmPassword: this.confirmPasswordField
  }, {
    validators: [
      passwordMatchValidator
    ]
  })
  protected readonly submitting = signal(false)

  register() {
    this.submitting.set(true)
    if (this.form.invalid) return
    console.log(this.form.value)
  }

  constructor() {
      this.emailField.valueChanges.subscribe((val) => {
        console.log(val)
      })
  }
}
