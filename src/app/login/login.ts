import { Component, computed, effect, signal } from '@angular/core';
import { email, form, FormField, minLength, required, validate } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected readonly loginModel = signal({
    email: '',
    password: ''
  })

  protected readonly loginForm = form(this.loginModel, (path) => {
    required(path.email, {
      message: 'Email obligatoire'
    })
    required(path.password)
    email(path.email, {
      message: 'Email Invalide'
    })
    minLength(path.email, 2)
    validate(path.email, (field) => {
       return field
        .value()
        .endsWith('gmail.com') ? { kind: 'domain', message: 'gmail est interdit'} : undefined
    })
  })

  protected readonly invalid = computed(() => this.loginForm().invalid())

  constructor() {
    effect(() => {
       console.log()
    })
  }

  login(event: SubmitEvent) {
    event.preventDefault()
   
  }
}
