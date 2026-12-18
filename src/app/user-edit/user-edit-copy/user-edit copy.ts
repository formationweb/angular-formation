import { Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService, UserUpdatePayload } from '../../core/services/user';
import { User } from '../../core/interfaces/user';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { tap } from 'rxjs';
import { FormField } from '@angular/forms/signals';

@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-user-edit',
  styleUrl: '../user-edit.css',
  templateUrl: './user-edit copy.html',
})
export class UserEdit {
  private userService = inject(UserService)
  private builder = inject(FormBuilder)
  // private route = inject(ActivatedRoute)

  // constructor() {
  //   const id = this.route.snapshot.params['id']
  //   console.log(id)
  // }

  id = input.required({
    transform: numberAttribute
  })
  //user = signal<User>({} as User)

  // constructor() {
  //   effect(() => {
  //      this.userService.getUser(this.id()).subscribe((user) => {
  //       this.user.set(user)
  //      })
  //   })
  // }

  protected readonly user = rxResource({
    params: () => this.id(),
    stream: ({ params }) => {
      return this.userService.getUser(params)
    },
    defaultValue: {} as  User
  })

  protected readonly emailField = new FormControl('', {
    nonNullable: true
  })
  protected readonly form = this.builder.group({
    email: this.emailField,
    name: '',
    username: ''
  })

  constructor() {
    effect(() => {
       //this.emailField.setValue(this.user.value().email)
       this.form.patchValue(this.user.value())
    })
  }

  editUser() {
     this.userService.update(this.id(), this.form.value as UserUpdatePayload).subscribe((user) => {
        this.user.value.set(user)
       //this.user.reload()
     })
  }
}
