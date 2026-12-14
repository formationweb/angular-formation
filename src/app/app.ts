import { Component, signal } from "@angular/core";
import { Navbar } from "./navbar/navbar";
import { Users } from "./users/users";

@Component({
    selector: 'app-root',
    template: `
        <h1>{{ title() }}</h1>
        <app-navbar />
        <app-users />
    `,
    imports: [Navbar, Users]
})
export class App {
    protected readonly title = signal('Mon App')
}