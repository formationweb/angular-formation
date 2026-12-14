import { Component, input } from "@angular/core";
import { User } from "../core/interfaces/user";

@Component({
    selector: 'app-user-card',
    template: `
        <article>
            <ng-content select="header" />
            <h2>{{ user().name }}</h2>
            <p>{{ user().email }}</p>
            <ng-content />
            <ng-content select="footer" />
        </article>
    `
})
export class UserCard {
    //readonly user = input<User>({} as User)
    readonly user = input.required<User>()
}