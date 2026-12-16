import { Component, effect, inject, input, numberAttribute } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-user-edit',
  styleUrl: './user-edit.css',
  templateUrl: './user-edit.html',
})
export class UserEdit {
  // private route = inject(ActivatedRoute)

  // constructor() {
  //   const id = this.route.snapshot.params['id']
  //   console.log(id)
  // }

  id = input.required({
    transform: numberAttribute
  })

  constructor() {
    effect(() => {
      console.log(this.id())
    })
  }
}
