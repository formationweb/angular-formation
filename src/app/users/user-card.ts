import { Component, input } from "@angular/core";
import { User } from "../core/interfaces/user";

@Component({
    selector: 'app-user-card',
    template: `
        <article>
            <h2>{{ user().name }}</h2>
            <p>{{ user().email }}</p>
        </article>
    `
})
export class UserCard {
    //readonly user = input<User>({} as User)
    readonly user = input.required<User>()
}