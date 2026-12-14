import { Component, signal } from "@angular/core";
import { Search } from "./search";

@Component({
    selector: 'app-navbar',
    template: `
        <h1>Navbar</h1>
        <app-search [userName]="firstName()" (onSearch)="listenSearch($event)" />
    `,
    imports: [Search],
})
export class Navbar {
    protected readonly firstName = signal('ben')

    listenSearch(userName: string) {
        console.log(userName)
    }
}