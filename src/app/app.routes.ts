import { Routes } from "@angular/router";
import { Login } from "./login/login";
import { Main } from "./layouts/main/main";
import { Register } from "./register/register";
import { Users } from "./users/users";
import { UserEdit } from "./user-edit/user-edit";

export const routes: Routes = [
    {
        path: '',
        component: Main,
        children: [
            {
                path: '',
                component: Users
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