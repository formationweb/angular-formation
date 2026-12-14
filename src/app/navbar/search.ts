import { Component, input, model, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
    selector: 'app-search',
    template: `
        <input type="text" [(ngModel)]="userName">
        @if (userName() != '') {
            <button (click)="search()">Rechercher</button>
        }
        @else {
            <p>Vide</p>
        }
        <ul>
            @for (name of names() ; track name) {
                <li>
                    {{ $index }} - {{ name }}
                </li>
            }
            @empty {
                <p>Vide</p>
            }
        </ul>
    `,
    imports: [FormsModule]
})
export class Search {
    //readonly userName = input.required<string>() // valeur en entrée, lecture seule
    readonly userName = model.required<string>() // valeur en entrée, lecture/écriture
    readonly onSearch = output<string>()
    protected readonly names = signal(['ana', 'ben', 'jim'])


    search() {
        this.onSearch.emit(this.userName())
    }
}