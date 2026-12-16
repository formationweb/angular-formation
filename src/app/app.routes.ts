import { Routes } from "@angular/router";
import { Login } from "./login/login";
import { Main } from "./layouts/main/main";
import { Register } from "./register/register";

export const routes: Routes = [
    {
        path: '',
        component: Main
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