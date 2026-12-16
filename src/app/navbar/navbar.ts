import { Component, signal } from "@angular/core";
import { Search } from "./search";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-navbar',
    template: `
        <h1>Navbar</h1>
        <app-search [userName]="firstName()" (onSearch)="listenSearch($event)" />
        <button routerLink="/login">Se connecter</button>
        <button routerLink="/register">S'inscrire</button>
    `,
    imports: [Search, RouterLink],
})
export class Navbar {
    protected readonly firstName = signal('ben')

    listenSearch(userName: string) {
        console.log(userName)
    }
}