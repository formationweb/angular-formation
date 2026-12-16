import { Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../core/services/user';
import { User } from '../core/interfaces/user';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [],
  selector: 'app-user-edit',
  styleUrl: './user-edit.css',
  templateUrl: './user-edit.html',
})
export class UserEdit {
  private userService = inject(UserService)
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

  user = rxResource({
    params: () => this.id(),
    stream: ({ params }) => {
      return this.userService.getUser(params)
    },
    defaultValue: {} as  User
  })
}
