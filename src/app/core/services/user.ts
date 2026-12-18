import { computed, inject, Injectable, Service, signal } from '@angular/core';
import { User } from '../interfaces/user';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export type UserPayload = {
    email: string
    name: string
}

export type UserUpdatePayload = UserPayload & { username: string }

@Injectable({
  providedIn: 'root',
})
export class UserService {
    private http = inject(HttpClient)
    private _users = signal<User[]>([])
    private _nameSearch = signal('')
    readonly url = environment.baseUrl + '/users'
    usersSearched = computed(() => {
        return this._users().filter(user => user.name.includes(this._nameSearch()))
    })
    users = this._users.asReadonly()

    fetchAllUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.url).pipe(
            tap((users) => {
                this._users.set(users)
            })
        )
    }

    getUser(id: number): Observable<User> {
        return this.http.get<User>(this.url + '/' + id)
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(this.url + '/' + id).pipe(
            tap(() => {
                this._users.set(
                    this._users().filter(user => user.id != id)
                )
            })
        )
    }

    create(payload: UserPayload): Observable<User> {
        return this.http.post<User>(this.url, payload).pipe(
            tap((user) => {
                this._users.set([ ...this._users(), user ])
            })
        )
    }

    update(id: number, payload: UserUpdatePayload): Observable<User> {
         return this.http.put<User>(this.url + '/' + id, payload)
    }

    setNameSearch(name: string) {
         this._nameSearch.set(name)
    }
}
