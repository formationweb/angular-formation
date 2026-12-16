import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { domainValidator } from '../core/validators/domain';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected readonly emailField = new FormControl('', [
    Validators.required,
    Validators.minLength(3),
    domainValidator('hotmail.com')
  ])
  protected readonly passwordField = new FormControl('')
  protected readonly form = new FormGroup({
    email: this.emailField,
    password: this.passwordField 
  })
  protected readonly submitting = signal(false)

  login() {
    this.submitting.set(true)
    console.log(this.form.value.email)
  }
}
