import { Component, computed, ElementRef, inject, resource, signal, viewChildren } from '@angular/core';
import { UserCard } from './user-card';
import { User } from '../core/interfaces/user';
import { FormsModule, NgForm } from '@angular/forms';
import { Loader } from '../atomics/loader';
import { PluralPipe } from '../core/pipes/plural';
import { Opacity } from '../atomics/opacity';
import { UserService } from '../core/services/user';
import { rxResource } from '@angular/core/rxjs-interop';
import { httpResource } from '@angular/common/http';

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  imports: [UserCard, FormsModule, Loader, PluralPipe, Opacity],
})
export class Users {
  private userService = inject(UserService)
  protected readonly users = this.userService.usersSearched

  protected readonly extSelected = signal('')
  protected readonly extensions  = signal(['tv', 'biz', 'io', 'me'])
  protected readonly usersFiltered = computed(() => {
    if (!this.extSelected()) {
      return this.users()
    }
    return this.users().filter(user => user.email.endsWith(this.extSelected()))
  })
  protected readonly cardEls = viewChildren<ElementRef<HTMLDivElement>>('cardRef')
  protected readonly indexSelected = signal(0)
  protected readonly el = computed<ElementRef<HTMLDivElement> | undefined>(() => this.cardEls()[this.indexSelected()])
  protected readonly indexError = computed(() => !this.el())
  protected readonly loadingCreate = signal(false)
  protected readonly loading = signal(true)

  // protected readonly usersList = rxResource({
  //    stream: () => {
  //      return this.userService.fetchAllUsers()
  //    }
  // })

  //protected readonly usersList = httpResource<User[]>(() => 'https://jsonplaceholder.typicode.com/users')

  constructor() {
    this.userService.fetchAllUsers().subscribe(() => {
      this.loading.set(false)
    })
  }
  
  listenOpacity(opacity: number) {
    console.log(opacity)
  }

  scrollToUser() {
     this.el()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  deleteUser(id: number) {
     this.userService.delete(id).subscribe()
  }

  createUser(form: NgForm) {
    this.loadingCreate.set(true)
    this.userService.create(form.value).subscribe(() => {
      this.loadingCreate.set(false)
    })
  }
}
