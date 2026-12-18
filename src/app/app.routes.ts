import { Routes } from "@angular/router";
import { Login } from "./login/login";
import { Register } from "./register/register";
import { Users } from "./users/users";
import { UserEdit } from "./user-edit/user-edit";
import { authGuard } from "./core/guards/auth";

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./layouts/main/main').then((mod) => mod.Main),
        canActivateChild: [authGuard],
        children: [
            {
                path: '',
                component: Users,
            },
            {
                path: 'user/:id',
                component: UserEdit
            }
        ]
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'login',
        component: Login
    }
]