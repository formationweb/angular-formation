import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { domainValidator } from '../core/validators/domain';
import { groupValidator } from '../core/validators/group';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected readonly emailField = new FormControl('', {
    validators: [
      Validators.required,
      Validators.minLength(3),
      domainValidator('hotmail.com')
    ],
    nonNullable: true
  })
  protected readonly passwordField = new FormControl('')
  protected readonly form = new FormGroup({
    email: this.emailField,
    password: this.passwordField 
  }, {
    validators: [
      groupValidator
    ]
  })
  protected readonly submitting = signal(false)

  constructor() {
    setTimeout(() => {
      this.emailField.setValue('foefe')
    }, 1000)
  }

  login() {
    this.submitting.set(true)
    console.log(this.form.value.email)
  }
}
