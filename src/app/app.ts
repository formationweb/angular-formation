import { Draw } from './draw';
import { Component, signal } from "@angular/core";
import { Navbar } from "./navbar/navbar";
import { Users } from "./users/users";
import { DatePipe, UpperCasePipe } from "@angular/common";

@Component({
    selector: 'app-root',
    template: `
        <h1>{{ title() | uppercase }}</h1>
        {{ now() | date:'short':'GMT+2' }}
        <app-navbar />
        <app-users />
        <!-- <app-draw /> -->
    `,
    imports: [Navbar, Users, UpperCasePipe, DatePipe, Draw]
})
export class App {
    protected readonly title = signal('Mon App')
    protected readonly now = signal(Date.now())
}