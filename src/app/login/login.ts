import { Component, effect, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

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

  protected readonly loginForm = form(this.loginModel)

  constructor() {
    effect(() => {
       console.log(this.loginModel())
    })
  }

  login(event: SubmitEvent) {
    event.preventDefault()
   
  }
}
