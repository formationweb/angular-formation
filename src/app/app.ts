import { Component, signal } from "@angular/core";
import { Navbar } from "./navbar/navbar";

@Component({
    selector: 'app-root',
    template: `
        <h1>{{ title() }}</h1>
        <app-navbar />
    `,
    imports: [Navbar]
})
export class App {
    protected readonly title = signal('Mon App')
}