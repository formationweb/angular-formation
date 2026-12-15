import { Draw } from './draw';
import { Component, signal } from "@angular/core";
import { Navbar } from "./navbar/navbar";
import { Users } from "./users/users";
import { DatePipe, UpperCasePipe } from "@angular/common";
import { RouterOutlet } from '@angular/router';
import { Mouse } from './mouse';

@Component({
    selector: 'app-root',
    template: `
        <!-- <h1>{{ title() | uppercase }}</h1>
        {{ now() | date:'short':'GMT+2' }} -->
        <!-- <router-outlet /> -->
        <!-- <app-draw /> -->
         <app-mouse />
    `,
    imports: [Navbar, Users, UpperCasePipe, DatePipe, Draw, RouterOutlet, Mouse]
})
export class App {
    protected readonly title = signal('Mon App')
    protected readonly now = signal(Date.now())
}