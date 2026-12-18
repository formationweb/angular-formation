import { Component, computed, effect, inject, input, linkedSignal, numberAttribute, signal } from '@angular/core';
import { UserService, UserUpdatePayload } from '../core/services/user';
import { User } from '../core/interfaces/user';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-user-edit',
  styleUrl: './user-edit.css',
  templateUrl: './user-edit.html',
})
export class UserEdit {
  private userService = inject(UserService)

  id = input.required({
    transform: numberAttribute
  })

  protected readonly user = rxResource({
    params: () => this.id(),
    stream: ({ params }) => {
      return this.userService.getUser(params)
    },
    defaultValue: {
      name: '',
      username: '',
      email: ''
    } as User
  })

  protected readonly userModel = linkedSignal(() => this.user.value())
  protected readonly editForm = form(this.userModel)

  editUser(event: SubmitEvent) {
    event.preventDefault()
    console.log(this.userModel())
     this.userService.update(this.id(),this.userModel()).subscribe((user) => {
        this.user.value.set(user)
       //this.user.reload()
     })
  }
}
