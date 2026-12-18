import { Component, computed, DestroyRef, ElementRef, inject, OnDestroy, resource, signal, viewChildren } from '@angular/core';
import { UserCard } from './user-card';
import { User } from '../core/interfaces/user';
import { FormsModule, NgForm } from '@angular/forms';
import { Loader } from '../atomics/loader';
import { PluralPipe } from '../core/pipes/plural';
import { Opacity } from '../atomics/opacity';
import { UserService } from '../core/services/user';
import { rxResource, takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { httpResource } from '@angular/common/http';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  imports: [UserCard, FormsModule, Loader, PluralPipe, Opacity],
})
export class Users  {
  private userService = inject(UserService)
  private destroyRef = inject(DestroyRef)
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
  //private subscription: Subscription

  // protected readonly usersList = rxResource({
  //    stream: () => {
  //      return this.userService.fetchAllUsers()
  //    }
  // })

  //protected readonly usersList = httpResource<User[]>(() => 'https://jsonplaceholder.typicode.com/users')

  constructor() {
    this.userService.fetchAllUsers()
    .pipe(
      takeUntilDestroyed()
    )
    .subscribe({
      next: () => {
        this.loading.set(false)
      },
      error: (err) => {
        console.log(err)
      }
    })
    // this.subscription = interval(1000).subscribe((nb) => {
    //   console.log(nb)
    // })
    
  }

  counter = toSignal(interval(1000))

  // counter() {
  //   interval(1000)
  //   .pipe(
  //     takeUntilDestroyed(this.destroyRef)
  //   )
  //   .subscribe((nb) => {

  //   })
  // }
  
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
      form.resetForm()
    })
  }

  // ngOnDestroy(): void {
  //   this.subscription.unsubscribe()
  // }
}
