import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  //protected readonly form = viewChild<NgForm>('formRef')

  login(form: NgForm) {
    if (form.invalid) return
    console.log(form.value)
  }
}
