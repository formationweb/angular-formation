import { Component, input, output } from "@angular/core";
import { User } from "../core/interfaces/user";
import { RouterLink } from "@angular/router";
import { ConfirmDirective } from "../core/directives/confirm";

@Component({
    selector: 'app-user-card',
    template: `
        <article>
            <ng-content select="header" />
            <h2>{{ user().name }}</h2>
            <p>{{ user().email }}</p>
            <ng-content />
            <ng-content select="footer" />
            <button 
                test-delete
                (onConfirm)="onDelete.emit(user().id)" 
                confirm="Etes vous sur ..."
                [confirmUsername]="user().name"
                >
                Supprimer
            </button>
            <button [routerLink]="['user', user().id]">Modifier</button>
        </article>
    `,
    imports: [RouterLink, ConfirmDirective]
})
export class UserCard {
    //readonly user = input<User>({} as User)
    readonly user = input.required<User>()
    readonly onDelete = output<number>()
}