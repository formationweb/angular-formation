import { Injectable, signal } from "@angular/core";
import { from, Observable, tap } from "rxjs";

export type LoginPayload = {
    email: string
    password: string
}

function fakeLoginRequest(payload: LoginPayload): Promise<{ token: string }> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                token: 'faketoken'
            })
        }, 100)
    })
}

const KEY_STORAGE = 'angular'

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly _token = signal<null | string>(localStorage.getItem(KEY_STORAGE))
    readonly token = this._token.asReadonly()

    login(payload: LoginPayload): Observable<{ token: string }> {
        return from(fakeLoginRequest(payload)).pipe(
            tap((res) => {
                this._token.set(res.token)
                localStorage.setItem(KEY_STORAGE, res.token)
            })
        )
    }
}