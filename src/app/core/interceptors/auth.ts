import { HttpHandlerFn, HttpHeaders, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../services/auth";

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
    const auth = inject(AuthService)
    const token = auth.token()

    if (!token) {
        return next(req)
    }

    const headers = new HttpHeaders({
        Authorization: token
    })

    const newReq = req.clone({
        headers
    })

    return next(newReq)
}